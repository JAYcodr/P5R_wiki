// P5R Wiki - 数据层统一导出

export * from './types'
export * from './persona'
export * from './confidants'
export * from './palaces'
export * from './calendar'
export * from './battle'
export * from './socialStats'
export * from './collectibles'

import { personas } from './persona'
import { confidants } from './confidants'
import { palaces } from './palaces'
import { calendarEvents, schoolAnswers } from './calendar'
import { statusEffects, techCombos, difficultySettings } from './battle'
import { socialStatLevels, socialStatActivities } from './socialStats'
import { collectibles } from './collectibles'

/**
 * Wiki 统计数据
 */
export const wikiStats = {
  totalPersonas: personas.length,
  totalConfidants: confidants.length,
  totalPalaces: palaces.length,
  totalSchoolAnswers: schoolAnswers.length,
  totalCollectibles: collectibles.length,
  totalStatusEffects: statusEffects.length,
  totalTechCombos: techCombos.length,
  totalDifficultySettings: difficultySettings.length,
  totalCalendarEvents: calendarEvents.length,
  totalSocialStatLevels: socialStatLevels.length,
  totalSocialStatActivities: socialStatActivities.length,
}

/**
 * 获取所有数据源
 */
export const getAllDataSources = () => ({
  personas,
  confidants,
  palaces,
  calendarEvents,
  schoolAnswers,
  statusEffects,
  techCombos,
  difficultySettings,
  socialStatLevels,
  socialStatActivities,
  collectibles,
})
