import type { TextStreamPart, ToolSet } from 'ai'

/**
 * 等到 AI 真的產生第一段文字，才把串流交給前端。
 *
 * toTextStreamResponse() 會忽略串流裡的錯誤：金鑰失效或額度用完時仍回 200 空內容，
 * 前端因此無從得知失敗。這裡在第一段文字之前出錯就直接丟出例外，
 * 讓路由回傳錯誤狀態；中途出錯則中斷串流。
 */
export async function toCheckedTextStream(
  source: AsyncIterable<TextStreamPart<ToolSet>>
): Promise<ReadableStream<Uint8Array>> {
  const iterator = source[Symbol.asyncIterator]()
  const encoder = new TextEncoder()

  async function nextText(): Promise<string | null> {
    while (true) {
      const { done, value: part } = await iterator.next()
      if (done) return null
      if (part.type === 'error') throw part.error
      if (part.type === 'text-delta' && part.text) return part.text
    }
  }

  const firstText = await nextText()
  if (firstText === null) throw new Error('AI returned an empty response')

  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(firstText))
    },
    async pull(controller) {
      try {
        const text = await nextText()
        if (text === null) controller.close()
        else controller.enqueue(encoder.encode(text))
      } catch (error) {
        console.error('Chat stream interrupted:', error)
        controller.error(error)
      }
    },
    async cancel() {
      await iterator.return?.()
    },
  })
}
