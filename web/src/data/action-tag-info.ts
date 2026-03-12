import type { ActionTag } from '@/types/chat'

export interface ActionTagInfo {
  label: string
  description: string
  theory: string
  example: string
  isPositive: boolean
}

export const ACTION_TAG_INFO: Record<ActionTag, ActionTagInfo> = {
  empathy: {
    label: '同理反映',
    description:
      '精準反映個案的情緒感受，讓對方感到被理解與接納。這是建立輔導關係最重要的基石。',
    theory: 'Rogers 個人中心取向、Carkhuff 同理層次',
    example: '「聽起來你覺得很失望，因為你已經那麼努力了……」',
    isPositive: true,
  },
  open_question: {
    label: '開放式提問',
    description:
      '使用「什麼」「怎麼」「如何」等引導個案自由表達的問句，幫助探索內在經驗與想法。',
    theory: 'Hill 探索階段',
    example: '「你可以多說一點那時候的感覺嗎？」',
    isPositive: true,
  },
  closed_question: {
    label: '封閉式提問',
    description:
      '需要用「是/否」或簡短答案回答的問句。適合確認事實，但過多會限制個案表達。',
    theory: 'Hill 探索階段',
    example: '「這件事是今天發生的嗎？」',
    isPositive: false,
  },
  reflection: {
    label: '摘要反映',
    description:
      '將個案說過的重點整理、摘述回去，讓對方知道你有在聽，也幫助釐清脈絡。',
    theory: 'Rogers 個人中心取向',
    example: '「所以你剛才提到了三件事——同學的態度、老師的反應、還有你自己的感受……」',
    isPositive: true,
  },
  normalization: {
    label: '正常化',
    description:
      '讓個案知道他的感受或反應是正常的、可以被理解的，降低羞恥感與孤獨感。',
    theory: 'Rogers 無條件正向關懷',
    example: '「在這樣的情況下，會覺得難過是很自然的。」',
    isPositive: true,
  },
  silence_respect: {
    label: '尊重沉默',
    description:
      '在個案沉默時不急著填滿空白，給予思考與感受的空間，傳達接納與耐心。',
    theory: 'Rogers 真誠一致',
    example: '（安靜等待，不急著打破沉默）',
    isPositive: true,
  },
  encouragement: {
    label: '鼓勵賦能',
    description:
      '肯定個案的努力、勇氣或正向改變，幫助建立自我效能感與改變動機。',
    theory: 'SFBT 讚美技術',
    example: '「你願意來談這件事，我覺得很不容易。」',
    isPositive: true,
  },
  psychoeducation: {
    label: '心理教育',
    description:
      '提供與個案議題相關的心理知識或資源，幫助理解自身經驗。使用時機需謹慎。',
    theory: 'CBT 心理教育',
    example: '「壓力大的時候，身體會出現一些反應，像是頭痛或肚子痛……」',
    isPositive: false,
  },
  lecturing: {
    label: '說教',
    description:
      '以權威姿態給予道德教訓或應該怎麼做的指示，容易讓個案感到不被理解而關閉。',
    theory: '（應避免的行為）',
    example: '「你不應該這樣想，要正面一點。」',
    isPositive: false,
  },
  labeling: {
    label: '貼標籤',
    description:
      '對個案進行評價性的歸類或定性，會嚴重破壞信任關係並阻礙個案開放。',
    theory: '（應避免的行為）',
    example: '「你這樣就是在逃避問題。」',
    isPositive: false,
  },
  premature_advice: {
    label: '過早建議',
    description:
      '在還沒充分了解個案之前就急著提供解決方案，可能讓個案覺得你不夠理解他的處境。',
    theory: '（應避免的行為）',
    example: '「你直接去跟他說清楚就好了。」',
    isPositive: false,
  },
  topic_shift: {
    label: '轉移話題',
    description:
      '將對話從個案正在談的重要議題帶開，可能是輔導者自身的焦慮或不舒服所驅動。',
    theory: '（應避免的行為）',
    example: '「我們不談這個了，你最近功課還好嗎？」',
    isPositive: false,
  },
  self_disclosure: {
    label: '自我揭露',
    description:
      '輔導者適度分享自身的經驗或感受，以促進連結。但過多會將焦點從個案身上移開。',
    theory: 'Hill 洞察階段',
    example: '「我以前也遇過類似的情況，我記得那時候……」',
    isPositive: false,
  },
  boundary_setting: {
    label: '界線設定',
    description:
      '說明保密原則、通報義務、晤談時間等專業界線，讓個案了解輔導的架構。',
    theory: '專業倫理',
    example: '「我們談的事情我會保密，但如果你有受傷的危險，我需要通知能幫忙的人。」',
    isPositive: false,
  },
  other: {
    label: '其他',
    description:
      '不屬於上述分類的回應方式，可能包含閒聊、確認行政事項等。',
    theory: '—',
    example: '—',
    isPositive: false,
  },
}
