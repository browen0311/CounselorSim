import type { Scenario, ScenarioSummary, ModuleId } from '@/types/scenario'

// These will be populated by the extraction agents
// Importing lazily to keep bundle small
let _allScenarios: Scenario[] | null = null

async function loadAllScenarios(): Promise<Scenario[]> {
  if (_allScenarios) return _allScenarios

  const [
    { SCENARIOS_A },
    { SCENARIOS_B },
    { SCENARIOS_C },
    { SCENARIOS_D },
    { SCENARIOS_E },
    { SCENARIOS_F },
    { SCENARIOS_G },
  ] = await Promise.all([
    import('./scenarios-a'),
    import('./scenarios-b'),
    import('./scenarios-c'),
    import('./scenarios-d'),
    import('./scenarios-e'),
    import('./scenarios-f'),
    import('./scenarios-g'),
  ])

  _allScenarios = [
    ...SCENARIOS_A,
    ...SCENARIOS_B,
    ...SCENARIOS_C,
    ...SCENARIOS_D,
    ...SCENARIOS_E,
    ...SCENARIOS_F,
    ...SCENARIOS_G,
  ]
  return _allScenarios
}

export async function getAllScenarios(): Promise<Scenario[]> {
  return loadAllScenarios()
}

export async function getScenario(id: string): Promise<Scenario | undefined> {
  const all = await loadAllScenarios()
  return all.find((s) => s.id === id)
}

export async function getScenariosByModule(moduleId: ModuleId): Promise<Scenario[]> {
  const all = await loadAllScenarios()
  return all.filter((s) => s.moduleId === moduleId)
}

export async function getBaseScenarios(): Promise<Scenario[]> {
  const all = await loadAllScenarios()
  return all.filter((s) => !s.isExtended)
}

export async function getExtendedScenarios(parentId: string): Promise<Scenario[]> {
  const all = await loadAllScenarios()
  return all.filter((s) => s.parentScenarioId === parentId)
}

export async function getScenarioSummaries(): Promise<ScenarioSummary[]> {
  const all = await loadAllScenarios()
  return all.map((s) => ({
    id: s.id,
    moduleId: s.moduleId,
    title: s.title,
    difficulty: s.difficulty,
    isExtended: s.isExtended,
    parentScenarioId: s.parentScenarioId,
    briefing: {
      objective: s.briefing.objective,
    },
  }))
}
