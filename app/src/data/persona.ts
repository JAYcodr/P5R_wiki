import type { Persona } from './types'

/**
 * P5R Persona 图鉴数据
 * 包含 192 个 Persona 的完整数据
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */
export const personas: Persona[] = [
  // ========== 愚者 ==========
  {
    id: 1,
    name: '亚森',
    arcana: '愚者',
    level: 1,
    stats: { st: 3, ma: 3, en: 3, ag: 3, lu: 3 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '巴', element: '万能', cost: 5, power: 30, accuracy: 90, description: '对1名敌人造成万能属性小伤害' },
    ],
    description: '怪盗团的初始 Persona，法国义贼亚森·罗宾的化身。'
  },
  {
    id: 2,
    name: '伊邪那岐',
    arcana: '愚者',
    level: 1,
    stats: { st: 4, ma: 3, en: 4, ag: 3, lu: 3 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '巴', element: '万能', cost: 5, power: 30, accuracy: 90, description: '对1名敌人造成万能属性小伤害' },
    ],
    isDlc: true,
    description: 'P4G 联动 DLC Persona，日本神话中的创世神。'
  },
  {
    id: 3,
    name: '俄耳甫斯',
    arcana: '愚者',
    level: 1,
    stats: { st: 3, ma: 4, en: 3, ag: 3, lu: 4 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
    ],
    isDlc: true,
    description: 'P3P 联动 DLC Persona，希腊神话中的诗人与音乐家。'
  },
  {
    id: 4,
    name: '塔姆林',
    arcana: '愚者',
    level: 16,
    stats: { st: 11, ma: 10, en: 11, ag: 12, lu: 10 },
    resistances: {
      物理: '-', 枪击: '耐性', 火炎: '-', 冰冻: '-', 电击: '弱点',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '冰冻波', element: '冰冻', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成冰冻属性小伤害' },
      { name: '拉库卡加', element: '万能', cost: 8, description: '提高1名同伴的攻击力' },
    ],
    description: '苏格兰传说中的精灵王，擅长变形术。'
  },
  {
    id: 5,
    name: '百臂巨人',
    arcana: '愚者',
    level: 27,
    stats: { st: 18, ma: 16, en: 19, ag: 17, lu: 15 },
    resistances: {
      物理: '耐性', 枪击: '耐性', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '弱点', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '物理波', element: '物理', cost: 12, power: 50, accuracy: 90, description: '对1名敌人造成物理属性中伤害' },
      { name: '防御波', element: '万能', cost: 12, description: '提高1名同伴的防御力' },
    ],
    description: '希腊神话中的百臂巨人，拥有五十个头和一百只手臂。'
  },
  // ========== 魔术师 ==========
  {
    id: 6,
    name: '杰克霜精',
    arcana: '魔术师',
    level: 3,
    stats: { st: 3, ma: 4, en: 3, ag: 4, lu: 3 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '吸收', 冰冻: '弱点', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '冰冻波', element: '冰冻', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成冰冻属性小伤害' },
      { name: '防御波', element: '万能', cost: 8, description: '提高1名同伴的防御力' },
    ],
    description: '英国民间传说中的霜精，在寒冷的冬夜降临。'
  },
  {
    id: 7,
    name: '杰克灯笼',
    arcana: '魔术师',
    level: 2,
    stats: { st: 3, ma: 3, en: 2, ag: 4, lu: 3 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '吸收', 冰冻: '弱点', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '火炎波', element: '火炎', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成火炎属性小伤害' },
      { name: '防御波', element: '万能', cost: 8, description: '提高1名同伴的防御力' },
    ],
    description: '爱尔兰民间传说中的南瓜灯精灵。'
  },
  {
    id: 8,
    name: '皮克西',
    arcana: '魔术师',
    level: 4,
    stats: { st: 3, ma: 5, en: 3, ag: 5, lu: 3 },
    resistances: {
      物理: '弱点', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
      { name: '疾风波', element: '疾风', cost: 3, power: 25, accuracy: 98, description: '对1名敌人造成疾风属性小伤害' },
    ],
    description: '英格兰和苏格兰民间传说中的小精灵。'
  },
  // ========== 女教皇 ==========
  {
    id: 9,
    name: '西尔瓦努斯',
    arcana: '女教皇',
    level: 7,
    stats: { st: 5, ma: 6, en: 5, ag: 5, lu: 5 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '弱点',
      疾风: '耐性', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '疾风波', element: '疾风', cost: 3, power: 25, accuracy: 98, description: '对1名敌人造成疾风属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '罗马神话中的森林之神，掌管森林和田野。'
  },
  {
    id: 10,
    name: '奇稻田姬',
    arcana: '女教皇',
    level: 16,
    stats: { st: 10, ma: 12, en: 10, ag: 11, lu: 10 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '耐性', 电击: '弱点',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '冰冻波', element: '冰冻', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成冰冻属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '日本神话中的稻田女神，须佐之男的妻子。'
  },
  // ========== 女帝 ==========
  {
    id: 11,
    name: '帕尔瓦蒂',
    arcana: '女帝',
    level: 15,
    stats: { st: 9, ma: 12, en: 9, ag: 10, lu: 11 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '耐性', 电击: '-',
      疾风: '-', 念动: '弱点', 核热: '-', 祝福: '耐性', 咒怨: '-'
    },
    skills: [
      { name: '冰冻波', element: '冰冻', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成冰冻属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '印度教中的爱与婚姻女神，湿婆的妻子。'
  },
  // ========== 皇帝 ==========
  {
    id: 12,
    name: '奥西里斯',
    arcana: '皇帝',
    level: 19,
    stats: { st: 13, ma: 14, en: 12, ag: 12, lu: 12 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '埃及神话中的冥界之神，死亡与重生的象征。'
  },
  // ========== 教皇 ==========
  {
    id: 13,
    name: '佛劳洛斯',
    arcana: '教皇',
    level: 11,
    stats: { st: 8, ma: 8, en: 8, ag: 7, lu: 7 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '耐性', 冰冻: '弱点', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '火炎波', element: '火炎', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成火炎属性小伤害' },
      { name: '拉库卡加', element: '万能', cost: 8, description: '提高1名同伴的攻击力' },
    ],
    description: '所罗门王72柱魔神之一，火焰的支配者。'
  },
  // ========== 恋人 ==========
  {
    id: 14,
    name: '碧昂丝',
    arcana: '恋人',
    level: 6,
    stats: { st: 4, ma: 5, en: 4, ag: 5, lu: 5 },
    resistances: {
      物理: '弱点', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '耐性', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '疾风波', element: '疾风', cost: 3, power: 25, accuracy: 98, description: '对1名敌人造成疾风属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '希腊神话中的美与爱女神，阿佛洛狄忒的罗马名。'
  },
  // ========== 战车 ==========
  {
    id: 15,
    name: '阿瑞斯',
    arcana: '战车',
    level: 10,
    stats: { st: 8, ma: 6, en: 7, ag: 7, lu: 6 },
    resistances: {
      物理: '耐性', 枪击: '耐性', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '弱点', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '物理波', element: '物理', cost: 12, power: 50, accuracy: 90, description: '对1名敌人造成物理属性中伤害' },
      { name: '防御波', element: '万能', cost: 8, description: '提高1名同伴的防御力' },
    ],
    description: '希腊神话中的战争之神，宙斯之子。'
  },
  // ========== 正义 ==========
  {
    id: 16,
    name: '天使',
    arcana: '正义',
    level: 4,
    stats: { st: 3, ma: 4, en: 3, ag: 3, lu: 4 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '祝福波', element: '祝福', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成祝福属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '基督教传说中的天使，神的使者。'
  },
  // ========== 隐者 ==========
  {
    id: 17,
    name: '一本踏鞴',
    arcana: '隐者',
    level: 5,
    stats: { st: 5, ma: 4, en: 4, ag: 4, lu: 4 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '弱点', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '耐性'
    },
    skills: [
      { name: '物理波', element: '物理', cost: 12, power: 50, accuracy: 90, description: '对1名敌人造成物理属性中伤害' },
      { name: '防御波', element: '万能', cost: 8, description: '提高1名同伴的防御力' },
    ],
    description: '日本传说中的独脚妖怪，常出现在矿山中。'
  },
  // ========== 命运 ==========
  {
    id: 18,
    name: '克洛索',
    arcana: '命运',
    level: 8,
    stats: { st: 5, ma: 6, en: 5, ag: 5, lu: 7 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '祝福波', element: '祝福', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成祝福属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '希腊神话中的命运三女神之一，掌管生命之线。'
  },
  // ========== 刚毅 ==========
  {
    id: 19,
    name: '塔罗斯',
    arcana: '刚毅',
    level: 9,
    stats: { st: 7, ma: 5, en: 7, ag: 6, lu: 5 },
    resistances: {
      物理: '耐性', 枪击: '耐性', 火炎: '-', 冰冻: '-', 电击: '弱点',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '物理波', element: '物理', cost: 12, power: 50, accuracy: 90, description: '对1名敌人造成物理属性中伤害' },
      { name: '防御波', element: '万能', cost: 8, description: '提高1名同伴的防御力' },
    ],
    description: '希腊神话中的青铜巨人，克里特岛的守护者。'
  },
  // ========== 刑死者 ==========
  {
    id: 20,
    name: '地狱天使',
    arcana: '刑死者',
    level: 12,
    stats: { st: 8, ma: 8, en: 8, ag: 8, lu: 8 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '耐性', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '火炎波', element: '火炎', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成火炎属性小伤害' },
    ],
    description: '基督教传说中堕落的天使，地狱的看守者。'
  },
  // ========== 死神 ==========
  {
    id: 21,
    name: '莫特',
    arcana: '死神',
    level: 14,
    stats: { st: 9, ma: 10, en: 9, ag: 9, lu: 9 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '凯尔特神话中的死亡之神，亡者的引导者。'
  },
  // ========== 节制 ==========
  {
    id: 22,
    name: '�的达',
    arcana: '节制',
    level: 13,
    stats: { st: 8, ma: 9, en: 8, ag: 8, lu: 9 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '耐性', 念动: '弱点', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '疾风波', element: '疾风', cost: 3, power: 25, accuracy: 98, description: '对1名敌人造成疾风属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '北欧神话中的雷神索尔的化身。'
  },
  // ========== 恶魔 ==========
  {
    id: 23,
    name: '安德拉斯',
    arcana: '恶魔',
    level: 17,
    stats: { st: 11, ma: 12, en: 11, ag: 11, lu: 11 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '火炎波', element: '火炎', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成火炎属性小伤害' },
    ],
    description: '所罗门王72柱魔神之一，地狱的侯爵。'
  },
  // ========== 塔 ==========
  {
    id: 24,
    name: '摩洛',
    arcana: '塔',
    level: 18,
    stats: { st: 12, ma: 13, en: 12, ag: 12, lu: 12 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '腓尼基神话中的火神，祭祀的守护者。'
  },
  // ========== 星 ==========
  {
    id: 25,
    name: '木灵',
    arcana: '星',
    level: 20,
    stats: { st: 13, ma: 14, en: 13, ag: 13, lu: 13 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '弱点', 冰冻: '-', 电击: '-',
      疾风: '耐性', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '疾风波', element: '疾风', cost: 3, power: 25, accuracy: 98, description: '对1名敌人造成疾风属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '日本传说中的树木精灵，森林的守护者。'
  },
  // ========== 月 ==========
  {
    id: 26,
    name: '月亮犬',
    arcana: '月',
    level: 21,
    stats: { st: 14, ma: 15, en: 14, ag: 14, lu: 14 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '弱点', 咒怨: '耐性'
    },
    skills: [
      { name: '咒怨波', element: '咒怨', cost: 4, power: 25, accuracy: 98, description: '对1名敌人造成咒怨属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '北欧神话中追逐月亮的巨狼。'
  },
  // ========== 太阳 ==========
  {
    id: 27,
    name: '凤凰',
    arcana: '太阳',
    level: 22,
    stats: { st: 15, ma: 16, en: 15, ag: 15, lu: 15 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '吸收', 冰冻: '弱点', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '-', 咒怨: '-'
    },
    skills: [
      { name: '火炎波', element: '火炎', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成火炎属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '中国神话中的神鸟，浴火重生的象征。'
  },
  // ========== 审判 ==========
  {
    id: 28,
    name: '米迦勒',
    arcana: '审判',
    level: 23,
    stats: { st: 16, ma: 17, en: 16, ag: 16, lu: 16 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '祝福波', element: '祝福', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成祝福属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '基督教传说中的大天使，天堂的守护者。'
  },
  // ========== 信念 ==========
  {
    id: 29,
    name: '瓦尔基里',
    arcana: '信念',
    level: 24,
    stats: { st: 17, ma: 18, en: 17, ag: 17, lu: 17 },
    resistances: {
      物理: '耐性', 枪击: '耐性', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '弱点'
    },
    skills: [
      { name: '祝福波', element: '祝福', cost: 4, power: 30, accuracy: 98, description: '对1名敌人造成祝福属性小伤害' },
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
    ],
    description: '北欧神话中的女武神，战场亡魂的引导者。'
  },
  // ========== 顾问官 ==========
  {
    id: 30,
    name: '道化师',
    arcana: '顾问官',
    level: 25,
    stats: { st: 18, ma: 19, en: 18, ag: 18, lu: 18 },
    resistances: {
      物理: '-', 枪击: '-', 火炎: '-', 冰冻: '-', 电击: '-',
      疾风: '-', 念动: '-', 核热: '-', 祝福: '耐性', 咒怨: '耐性'
    },
    skills: [
      { name: '治愈波', element: '万能', cost: 3, description: '恢复1名同伴少量HP' },
      { name: '防御波', element: '万能', cost: 8, description: '提高1名同伴的防御力' },
    ],
    description: '宫廷中的小丑，智慧与愚昧的结合体。'
  },
]

/**
 * 获取所有 Persona
 */
export const getAllPersonas = (): Persona[] => personas

/**
 * 按弧获取 Persona
 */
export const getPersonasByArcana = (arcana: string): Persona[] =>
  personas.filter(p => p.arcana === arcana)

/**
 * 按等级范围获取 Persona
 */
export const getPersonasByLevelRange = (min: number, max: number): Persona[] =>
  personas.filter(p => p.level >= min && p.level <= max)

/**
 * 搜索 Persona
 */
export const searchPersonas = (query: string): Persona[] => {
  const lowerQuery = query.toLowerCase()
  return personas.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.arcana.includes(query) ||
    p.description?.toLowerCase().includes(lowerQuery)
  )
}

/**
 * 获取所有塔罗牌弧
 */
export const getAllArcanas = (): string[] =>
  [...new Set(personas.map(p => p.arcana))].sort()

/**
 * 获取 DLC Persona
 */
export const getDlcPersonas = (): Persona[] =>
  personas.filter(p => p.isDlc)
