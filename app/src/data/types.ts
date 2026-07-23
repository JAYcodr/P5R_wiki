// P5R Wiki - 共享类型定义

/** 塔罗牌弧 */
export type Arcana =
  | '愚者' | '魔术师' | '女教皇' | '女帝' | '皇帝'
  | '教皇' | '恋人' | '战车' | '正义' | '隐者'
  | '命运' | '刚毅' | '刑死者' | '死神' | '节制'
  | '恶魔' | '塔' | '星' | '月' | '太阳'
  | '审判' | '信念' | '顾问官'

/** 属性类型 */
export type Element =
  | '物理' | '枪击' | '火炎' | '冰冻' | '电击'
  | '疾风' | '念动' | '核热' | '祝福' | '咒怨' | '万能'

/** 抗性类型 */
export type Resistance = '弱点' | '-' | '耐性' | '无效' | '反射' | '吸收'

/** 五维属性 */
export interface PersonaStats {
  st: number  // 力量
  ma: number  // 魔力
  en: number  // 耐力
  ag: number  // 速度
  lu: number  // 幸运
}

/** 抗性表 */
export interface ResistanceTable {
  物理: Resistance
  枪击: Resistance
  火炎: Resistance
  冰冻: Resistance
  电击: Resistance
  疾风: Resistance
  念动: Resistance
  核热: Resistance
  祝福: Resistance
  咒怨: Resistance
}

/** 技能 */
export interface Skill {
  name: string
  element: Element
  cost: number | string  // SP 或 HP
  power?: number
  accuracy?: number
  description: string
  learnedLevel?: number
}

/** 合成配方 */
export interface FusionRecipe {
  materials: string[]  // 材料 Persona 名称
  result: string       // 结果 Persona 名称
}

/** Persona 数据 */
export interface Persona {
  id: number
  name: string
  arcana: Arcana
  level: number
  stats: PersonaStats
  resistances: ResistanceTable
  skills: Skill[]
  fusionRecipes?: FusionRecipe[]
  description?: string
  isDlc?: boolean
}

/** Co-op 对话选项 */
export interface DialogueOption {
  text: string
  points: number        // 好感度点数
  isCorrect: boolean    // 最佳选项
  requiresStat?: string // 需要的人格指数
  statLevel?: number    // 需要的等级
}

/** Co-op Rank 奖励 */
export interface RankReward {
  rank: number
  ability: string
  description: string
  unlockPersona?: string  // 解锁的 Persona 进化
}

/** Co-op Rank */
export interface ConfidantRank {
  rank: number
  dialogueOptions: DialogueOption[]
  rewards: RankReward[]
  availableDate?: string
  notes?: string
}

/** Co-op 角色 */
export interface Confidant {
  id: number
  name: string
  arcana: Arcana
  location: string
  unlockDate: string
  unlockCondition?: string
  availableDays: string[]
  availableTime: string
  ranks: ConfidantRank[]
  description: string
  tips?: string
}

/** 殿堂敌人 */
export interface PalaceEnemy {
  name: string
  level: number
  weaknesses: Element[]
  resistances: Element[]
  nullifies?: Element[]
  absorbs?: Element[]
  drops?: string[]
}

/** 殿堂 Boss */
export interface PalaceBoss {
  name: string
  level: number
  hp: number
  phases: number
  weaknesses: Element[]
  resistances: Element[]
  strategy: string
  recommendedPersona?: string[]
}

/** 殿堂 */
export interface Palace {
  id: number
  name: string
  owner: string
  theme: string
  deadline: string
  recommendedLevel: number
  floors: number
  enemies: PalaceEnemy[]
  boss: PalaceBoss
  treasures: string[]
  tips: string[]
  mapDescription?: string
}

/** 日历事件类型 */
export type EventType = 'coop' | 'main' | 'side' | 'holiday' | 'exam' | 'weather' | 'free'

/** 日历事件 */
export interface CalendarEvent {
  date: string        // MM-DD 格式
  title: string
  type: EventType
  description?: string
  confidantId?: number
  timeOfDay?: 'day' | 'evening' | 'both'
}

/** 课堂答案 */
export interface SchoolAnswer {
  date: string
  question: string
  answer: string
  isExam?: boolean
  points?: number  // 知识 +1 或 +3
}

/** 日历日 */
export interface CalendarDay {
  month: number
  day: number
  dayOfWeek: string
  events: CalendarEvent[]
  schoolAnswer?: SchoolAnswer
  isHoliday?: boolean
  weather?: string
}

/** 异常状态 */
export interface StatusEffect {
  name: string
  icon: string
  description: string
  duration: number | string
  counterElement: Element  // Tech 元素
  counterDescription: string
  tier: 'S' | 'A' | 'B' | 'C'
}

/** Tech 对照表 */
export interface TechCombo {
  statusEffect: string
  techElement: Element
  damageMultiplier: number
  description: string
}

/** 难度设定 */
export interface DifficultySetting {
  name: string
  description: string
  expMultiplier: number
  moneyMultiplier: number
  damageDealtMultiplier: number
  damageReceivedMultiplier: number
  retryMultiplier: number
  notes?: string
}

/** 人格指数类型 */
export type SocialStatType = '知识' | '勇气' | '魅力' | '灵巧' | '体贴'

/** 人格指数提升方式 */
export interface SocialStatActivity {
  name: string
  stat: SocialStatType
  points: number
  timeOfDay: 'day' | 'evening' | 'both'
  location?: string
  cost?: number
  availableDate?: string
  notes?: string
}

/** 人格指数等级 */
export interface SocialStatLevel {
  level: number
  name: string
  requiredPoints: number
  unlocks: string[]
}

/** 收集品类型 */
export type CollectibleType = '钓鱼' | '填字游戏' | '棒球' | '电影' | '书籍' | '护符' | '服装' | '面具'

/** 收集品 */
export interface Collectible {
  id: number
  name: string
  type: CollectibleType
  description: string
  location?: string
  effect?: string
  cost?: number
  requirements?: string
}

/** 武器类型 */
export type WeaponType = '近战' | '远程'

/** 装备 */
export interface Equipment {
  id: number
  name: string
  type: '武器' | '防具' | '饰品'
  character?: string  // 专属角色
  stats: Partial<PersonaStats>
  effect?: string
  price?: number
  location?: string
  requirements?: string
}

/** Boss */
export interface Boss {
  id: number
  name: string
  palace: string
  level: number
  hp: number
  phases: BossPhase[]
  weaknesses: Element[]
  resistances: Element[]
  nullifies?: Element[]
  absorbs?: Element[]
  strategy: string
  recommendedPersona?: string[]
  rewards?: string[]
}

/** Boss 阶段 */
export interface BossPhase {
  phase: number
  hpThreshold?: number
  description: string
  weaknesses?: Element[]
  specialMechanic?: string
  tips?: string
}

/** Wiki 统计数据 */
export interface WikiStats {
  totalPersonas: number
  totalConfidants: number
  totalPalaces: number
  totalSchoolAnswers: number
  totalCollectibles: number
  totalEquipment: number
  totalBosses: number
}
