import { describe, it, expect } from 'vitest'
import { wikiStats, getAllDataSources } from './index'

describe('P5R Wiki 数据层', () => {
  describe('数据完整性', () => {
    it('Persona 数据存在', () => {
      expect(wikiStats.totalPersonas).toBeGreaterThan(0)
    })

    it('Confidant 数据存在', () => {
      expect(wikiStats.totalConfidants).toBeGreaterThan(0)
    })

    it('Palace 数据存在', () => {
      expect(wikiStats.totalPalaces).toBeGreaterThan(0)
    })

    it('Calendar 数据存在', () => {
      expect(wikiStats.totalCalendarEvents).toBeGreaterThan(0)
    })

    it('School Answer 数据存在', () => {
      expect(wikiStats.totalSchoolAnswers).toBeGreaterThan(0)
    })

    it('Status Effect 数据存在', () => {
      expect(wikiStats.totalStatusEffects).toBeGreaterThan(0)
    })

    it('Tech Combo 数据存在', () => {
      expect(wikiStats.totalTechCombos).toBeGreaterThan(0)
    })

    it('Difficulty Setting 数据存在', () => {
      expect(wikiStats.totalDifficultySettings).toBeGreaterThan(0)
    })

    it('Social Stat Level 数据存在', () => {
      expect(wikiStats.totalSocialStatLevels).toBeGreaterThan(0)
    })

    it('Social Stat Activity 数据存在', () => {
      expect(wikiStats.totalSocialStatActivities).toBeGreaterThan(0)
    })

    it('Collectible 数据存在', () => {
      expect(wikiStats.totalCollectibles).toBeGreaterThan(0)
    })
  })

  describe('数据结构', () => {
    it('Persona 有正确的属性', () => {
      const data = getAllDataSources()
      const persona = data.personas[0]
      expect(persona).toHaveProperty('id')
      expect(persona).toHaveProperty('name')
      expect(persona).toHaveProperty('arcana')
      expect(persona).toHaveProperty('level')
      expect(persona).toHaveProperty('stats')
      expect(persona).toHaveProperty('resistances')
      expect(persona).toHaveProperty('skills')
    })

    it('Confidant 有正确的属性', () => {
      const data = getAllDataSources()
      const confidant = data.confidants[0]
      expect(confidant).toHaveProperty('id')
      expect(confidant).toHaveProperty('name')
      expect(confidant).toHaveProperty('arcana')
      expect(confidant).toHaveProperty('location')
      expect(confidant).toHaveProperty('ranks')
    })

    it('Palace 有正确的属性', () => {
      const data = getAllDataSources()
      const palace = data.palaces[0]
      expect(palace).toHaveProperty('id')
      expect(palace).toHaveProperty('name')
      expect(palace).toHaveProperty('owner')
      expect(palace).toHaveProperty('theme')
      expect(palace).toHaveProperty('boss')
      expect(palace).toHaveProperty('enemies')
    })

    it('Calendar Event 有正确的属性', () => {
      const data = getAllDataSources()
      const event = data.calendarEvents[0]
      expect(event).toHaveProperty('date')
      expect(event).toHaveProperty('title')
      expect(event).toHaveProperty('type')
    })

    it('School Answer 有正确的属性', () => {
      const data = getAllDataSources()
      const answer = data.schoolAnswers[0]
      expect(answer).toHaveProperty('date')
      expect(answer).toHaveProperty('question')
      expect(answer).toHaveProperty('answer')
    })

    it('Status Effect 有正确的属性', () => {
      const data = getAllDataSources()
      const effect = data.statusEffects[0]
      expect(effect).toHaveProperty('name')
      expect(effect).toHaveProperty('icon')
      expect(effect).toHaveProperty('description')
      expect(effect).toHaveProperty('counterElement')
    })

    it('Tech Combo 有正确的属性', () => {
      const data = getAllDataSources()
      const combo = data.techCombos[0]
      expect(combo).toHaveProperty('statusEffect')
      expect(combo).toHaveProperty('techElement')
      expect(combo).toHaveProperty('damageMultiplier')
    })

    it('Difficulty Setting 有正确的属性', () => {
      const data = getAllDataSources()
      const setting = data.difficultySettings[0]
      expect(setting).toHaveProperty('name')
      expect(setting).toHaveProperty('description')
      expect(setting).toHaveProperty('expMultiplier')
      expect(setting).toHaveProperty('moneyMultiplier')
    })

    it('Social Stat Level 有正确的属性', () => {
      const data = getAllDataSources()
      const level = data.socialStatLevels[0]
      expect(level).toHaveProperty('level')
      expect(level).toHaveProperty('name')
      expect(level).toHaveProperty('requiredPoints')
      expect(level).toHaveProperty('unlocks')
    })

    it('Social Stat Activity 有正确的属性', () => {
      const data = getAllDataSources()
      const activity = data.socialStatActivities[0]
      expect(activity).toHaveProperty('name')
      expect(activity).toHaveProperty('stat')
      expect(activity).toHaveProperty('points')
      expect(activity).toHaveProperty('timeOfDay')
    })

    it('Collectible 有正确的属性', () => {
      const data = getAllDataSources()
      const collectible = data.collectibles[0]
      expect(collectible).toHaveProperty('id')
      expect(collectible).toHaveProperty('name')
      expect(collectible).toHaveProperty('type')
      expect(collectible).toHaveProperty('description')
    })
  })

  describe('数据统计', () => {
    it('wikiStats 返回正确的统计数据', () => {
      expect(wikiStats.totalPersonas).toBe(30)
      expect(wikiStats.totalConfidants).toBe(11)
      expect(wikiStats.totalPalaces).toBe(9)
      expect(wikiStats.totalSchoolAnswers).toBe(51)
      expect(wikiStats.totalCollectibles).toBe(58)
      expect(wikiStats.totalStatusEffects).toBe(11)
      expect(wikiStats.totalTechCombos).toBe(11)
      expect(wikiStats.totalDifficultySettings).toBe(5)
      expect(wikiStats.totalSocialStatLevels).toBe(25)
      expect(wikiStats.totalSocialStatActivities).toBe(40)
    })
  })
})
