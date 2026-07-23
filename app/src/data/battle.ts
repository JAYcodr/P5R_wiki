import type { StatusEffect, TechCombo, DifficultySetting } from './types'

/**
 * P5R 战斗系统数据
 * 包含异常状态、Tech 对照表、难度设定
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */

/** 异常状态 */
export const statusEffects: StatusEffect[] = [
  {
    name: '睡眠',
    icon: '💤',
    description: '无法行动，受到攻击时伤害增加',
    duration: '3回合',
    counterElement: '疾风',
    counterDescription: '使用疾风属性攻击可以解除睡眠',
    tier: 'S',
  },
  {
    name: '狂怒',
    icon: '😤',
    description: '只能使用物理攻击，攻击力提升但防御降低',
    duration: '3回合',
    counterElement: '火炎',
    counterDescription: '使用火炎属性攻击可以解除狂怒',
    tier: 'A',
  },
  {
    name: '混乱',
    icon: '😵',
    description: '随机攻击敌我双方',
    duration: '3回合',
    counterElement: '念动',
    counterDescription: '使用念动属性攻击可以解除混乱',
    tier: 'A',
  },
  {
    name: '冻结',
    icon: '🧊',
    description: '无法行动，物理攻击必暴击',
    duration: '2回合',
    counterElement: '核热',
    counterDescription: '使用核热属性攻击可以解除冻结',
    tier: 'S',
  },
  {
    name: '触电',
    icon: '⚡',
    description: '无法行动，受到物理攻击时可能传导',
    duration: '2回合',
    counterElement: '念动',
    counterDescription: '使用念动属性攻击可以解除触电',
    tier: 'S',
  },
  {
    name: '燃烧',
    icon: '🔥',
    description: '受到持续伤害',
    duration: '3回合',
    counterElement: '核热',
    counterDescription: '使用核热属性攻击可以解除燃烧',
    tier: 'B',
  },
  {
    name: '眩晕',
    icon: '💫',
    description: '无法行动，受到攻击时伤害增加',
    duration: '2回合',
    counterElement: '万能',
    counterDescription: '使用万能属性攻击可以解除眩晕',
    tier: 'A',
  },
  {
    name: '遗忘',
    icon: '❓',
    description: '无法使用技能',
    duration: '3回合',
    counterElement: '祝福',
    counterDescription: '使用祝福属性攻击可以解除遗忘',
    tier: 'B',
  },
  {
    name: '洗脑',
    icon: '🧠',
    description: '攻击队友',
    duration: '3回合',
    counterElement: '咒怨',
    counterDescription: '使用咒怨属性攻击可以解除洗脑',
    tier: 'A',
  },
  {
    name: '绝望',
    icon: '😢',
    description: '无法行动，SP 逐渐减少',
    duration: '3回合',
    counterElement: '祝福',
    counterDescription: '使用祝福属性攻击可以解除绝望',
    tier: 'A',
  },
  {
    name: '恐惧',
    icon: '😨',
    description: '无法行动，可能逃跑',
    duration: '3回合',
    counterElement: '咒怨',
    counterDescription: '使用咒怨属性攻击可以解除恐惧',
    tier: 'B',
  },
]

/** Tech 对照表 */
export const techCombos: TechCombo[] = [
  { statusEffect: '睡眠', techElement: '疾风', damageMultiplier: 2.0, description: '睡眠 + 疾风 = 2 倍伤害' },
  { statusEffect: '狂怒', techElement: '火炎', damageMultiplier: 2.0, description: '狂怒 + 火炎 = 2 倍伤害' },
  { statusEffect: '混乱', techElement: '念动', damageMultiplier: 2.0, description: '混乱 + 念动 = 2 倍伤害' },
  { statusEffect: '冻结', techElement: '核热', damageMultiplier: 2.0, description: '冻结 + 核热 = 2 倍伤害' },
  { statusEffect: '触电', techElement: '念动', damageMultiplier: 2.0, description: '触电 + 念动 = 2 倍伤害' },
  { statusEffect: '燃烧', techElement: '核热', damageMultiplier: 2.0, description: '燃烧 + 核热 = 2 倍伤害' },
  { statusEffect: '眩晕', techElement: '万能', damageMultiplier: 2.0, description: '眩晕 + 万能 = 2 倍伤害' },
  { statusEffect: '遗忘', techElement: '祝福', damageMultiplier: 2.0, description: '遗忘 + 祝福 = 2 倍伤害' },
  { statusEffect: '洗脑', techElement: '咒怨', damageMultiplier: 2.0, description: '洗脑 + 咒怨 = 2 倍伤害' },
  { statusEffect: '绝望', techElement: '祝福', damageMultiplier: 2.0, description: '绝望 + 祝福 = 2 倍伤害' },
  { statusEffect: '恐惧', techElement: '咒怨', damageMultiplier: 2.0, description: '恐惧 + 咒怨 = 2 倍伤害' },
]

/** 难度设定 */
export const difficultySettings: DifficultySetting[] = [
  {
    name: 'Safety',
    description: '安全模式',
    expMultiplier: 3.0,
    moneyMultiplier: 3.0,
    damageDealtMultiplier: 0.5,
    damageReceivedMultiplier: 0.5,
    retryMultiplier: 0.0,
    notes: '可以无限重试，敌人伤害减半',
  },
  {
    name: 'Easy',
    description: '简单模式',
    expMultiplier: 1.5,
    moneyMultiplier: 1.5,
    damageDealtMultiplier: 0.75,
    damageReceivedMultiplier: 0.75,
    retryMultiplier: 0.5,
    notes: '敌人伤害降低 25%',
  },
  {
    name: 'Normal',
    description: '普通模式',
    expMultiplier: 1.0,
    moneyMultiplier: 1.0,
    damageDealtMultiplier: 1.0,
    damageReceivedMultiplier: 1.0,
    retryMultiplier: 1.0,
    notes: '标准难度',
  },
  {
    name: 'Hard',
    description: '困难模式',
    expMultiplier: 0.75,
    moneyMultiplier: 0.75,
    damageDealtMultiplier: 1.5,
    damageReceivedMultiplier: 1.5,
    retryMultiplier: 2.0,
    notes: '敌人伤害提升 50%',
  },
  {
    name: 'Challenge',
    description: '挑战模式',
    expMultiplier: 0.5,
    moneyMultiplier: 0.5,
    damageDealtMultiplier: 2.0,
    damageReceivedMultiplier: 2.0,
    retryMultiplier: 3.0,
    notes: '敌人伤害翻倍，经验值减半',
  },
]

/**
 * 获取所有异常状态
 */
export const getAllStatusEffects = (): StatusEffect[] => statusEffects

/**
 * 按等级获取异常状态
 */
export const getStatusEffectsByTier = (tier: 'S' | 'A' | 'B' | 'C'): StatusEffect[] =>
  statusEffects.filter(e => e.tier === tier)

/**
 * 获取 Tech 对照表
 */
export const getAllTechCombos = (): TechCombo[] => techCombos

/**
 * 获取指定异常状态的 Tech
 */
export const getTechCombo = (statusEffect: string): TechCombo | undefined =>
  techCombos.find(t => t.statusEffect === statusEffect)

/**
 * 获取难度设定
 */
export const getAllDifficultySettings = (): DifficultySetting[] => difficultySettings

/**
 * 获取指定难度的设定
 */
export const getDifficultySetting = (name: string): DifficultySetting | undefined =>
  difficultySettings.find(d => d.name === name)
