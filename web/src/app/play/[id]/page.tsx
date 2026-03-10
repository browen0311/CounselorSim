import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PlayContainer } from '@/components/play/play-container'
import { getScenario } from '@/data/scenarios'
import { getModule } from '@/data/modules'

interface PlayPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PlayPageProps): Promise<Metadata> {
  const { id } = await params
  const scenario = await getScenario(id)
  if (!scenario) return { title: '情境不存在' }

  const mod = getModule(scenario.moduleId)
  return {
    title: `${scenario.title} — ${mod?.name ?? '演練'}｜輔你同行`,
    description: scenario.briefing.objective,
  }
}

export default async function PlayPage({ params }: PlayPageProps) {
  const { id } = await params
  const scenario = await getScenario(id)

  if (!scenario) {
    notFound()
  }

  return <PlayContainer scenario={scenario} />
}
