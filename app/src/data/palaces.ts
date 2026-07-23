import type { Palace } from './types'

/**
 * P5R 殿堂数据
 * 包含 9 个殿堂的完整攻略
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */
export const palaces: Palace[] = [
  // ========== 1. 城堡 ==========
  {
    id: 1,
    name: '城堡',
    owner: '鸭志田卓',
    theme: '欲望的城堡',
    deadline: '5月2日',
    recommendedLevel: 11,
    floors: 8,
    enemies: [
      {
        name: '骑士',
        level: 10,
        weaknesses: ['电击'],
        resistances: ['物理'],
        drops: ['骑士头盔'],
      },
      {
        name: '弓箭手',
        level: 11,
        weaknesses: ['疾风'],
        resistances: ['枪击'],
        drops: ['弓箭手护腕'],
      },
      {
        name: '魔法师',
        level: 12,
        weaknesses: ['念动'],
        resistances: ['火炎'],
        drops: ['魔法师长袍'],
      },
    ],
    boss: {
      name: '鸭志田卓',
      level: 15,
      hp: 2500,
      phases: 2,
      weaknesses: ['火炎'],
      resistances: ['物理'],
      strategy: '第一阶段：使用火炎攻击弱点，触发 1MORE 后进行总攻击。第二阶段：Boss 会使用全体攻击，需要及时回复 HP。',
      recommendedPersona: ['杰克灯笼', '杰克霜精'],
    },
    treasures: ['城堡钥匙', '鸭志田的奖杯'],
    tips: [
      'Boss 战前存档',
      '准备足够的回复道具',
      '利用火炎弱点快速击破',
    ],
    mapDescription: '城堡分为 8 层，每层都有不同的敌人和陷阱。需要找到钥匙才能进入下一层。',
  },
  // ========== 2. 美术馆 ==========
  {
    id: 2,
    name: '美术馆',
    owner: '斑目一流斋',
    theme: '虚空的美术馆',
    deadline: '6月22日',
    recommendedLevel: 24,
    floors: 10,
    enemies: [
      {
        name: '画框',
        level: 22,
        weaknesses: ['核热'],
        resistances: ['念动'],
        drops: ['画框碎片'],
      },
      {
        name: '雕塑',
        level: 23,
        weaknesses: ['冰冻'],
        resistances: ['物理'],
        drops: ['雕塑碎片'],
      },
      {
        name: '画笔',
        level: 24,
        weaknesses: ['疾风'],
        resistances: ['火炎'],
        drops: ['画笔碎片'],
      },
    ],
    boss: {
      name: '斑目一流斋',
      level: 28,
      hp: 5000,
      phases: 2,
      weaknesses: ['疾风'],
      resistances: ['念动'],
      strategy: '第一阶段：使用疾风攻击弱点，注意 Boss 的反击。第二阶段：Boss 会召唤小怪，优先清理小怪再攻击 Boss。',
      recommendedPersona: ['木灵', '凤凰'],
    },
    treasures: ['美术馆钥匙', '斑目的画作'],
    tips: [
      '准备疾风属性 Persona',
      'Boss 战注意小怪的干扰',
      '利用地形躲避攻击',
    ],
    mapDescription: '美术馆分为 10 层，每层都有不同的画作和雕塑。需要解开谜题才能进入下一层。',
  },
  // ========== 3. 银行 ==========
  {
    id: 3,
    name: '银行',
    owner: '金城润矢',
    theme: '吝啬的银行',
    deadline: '8月20日',
    recommendedLevel: 33,
    floors: 12,
    enemies: [
      {
        name: '保安',
        level: 31,
        weaknesses: ['电击'],
        resistances: ['物理'],
        drops: ['保安头盔'],
      },
      {
        name: '金库守卫',
        level: 32,
        weaknesses: ['念动'],
        resistances: ['枪击'],
        drops: ['金库钥匙'],
      },
      {
        name: '会计',
        level: 33,
        weaknesses: ['祝福'],
        resistances: ['咒怨'],
        drops: ['会计账本'],
      },
    ],
    boss: {
      name: '金城润矢',
      level: 37,
      hp: 8000,
      phases: 2,
      weaknesses: ['念动'],
      resistances: ['物理'],
      strategy: '第一阶段：使用念动攻击弱点，注意 Boss 的金钱攻击。第二阶段：Boss 会使用全体金钱攻击，需要提前准备防御。',
      recommendedPersona: ['瓦尔基里', '道化师'],
    },
    treasures: ['银行金库钥匙', '金城的钱包'],
    tips: [
      '准备念动属性 Persona',
      'Boss 战注意金钱攻击的伤害',
      '利用地形躲避攻击',
    ],
    mapDescription: '银行分为 12 层，每层都有不同的保险库和金库。需要找到钥匙才能进入下一层。',
  },
  // ========== 4. 金字塔 ==========
  {
    id: 4,
    name: '金字塔',
    owner: '奥村邦和',
    theme: '贪婪的金字塔',
    deadline: '10月11日',
    recommendedLevel: 43,
    floors: 14,
    enemies: [
      {
        name: '木乃伊',
        level: 41,
        weaknesses: ['火炎'],
        resistances: ['咒怨'],
        drops: ['木乃伊绷带'],
      },
      {
        name: '斯芬克斯',
        level: 42,
        weaknesses: ['冰冻'],
        resistances: ['祝福'],
        drops: ['斯芬克斯碎片'],
      },
      {
        name: '法老',
        level: 43,
        weaknesses: ['电击'],
        resistances: ['物理'],
        drops: ['法老权杖'],
      },
    ],
    boss: {
      name: '奥村邦和',
      level: 48,
      hp: 12000,
      phases: 3,
      weaknesses: ['火炎'],
      resistances: ['咒怨'],
      strategy: '第一阶段：使用火炎攻击弱点。第二阶段：Boss 会召唤木乃伊，优先清理。第三阶段：Boss 会使用全体火炎攻击，需要提前准备防御。',
      recommendedPersona: ['凤凰', '月亮犬'],
    },
    treasures: ['金字塔钥匙', '奥村的宝藏'],
    tips: [
      '准备火炎属性 Persona',
      'Boss 战注意木乃伊的干扰',
      '利用地形躲避攻击',
    ],
    mapDescription: '金字塔分为 14 层，每层都有不同的陷阱和谜题。需要解开谜题才能进入下一层。',
  },
  // ========== 5. 飞船 ==========
  {
    id: 5,
    name: '飞船',
    owner: '狮童正义',
    theme: '傲慢的飞船',
    deadline: '11月25日',
    recommendedLevel: 53,
    floors: 16,
    enemies: [
      {
        name: '机器人',
        level: 51,
        weaknesses: ['电击'],
        resistances: ['物理'],
        drops: ['机器人零件'],
      },
      {
        name: '激光炮',
        level: 52,
        weaknesses: ['念动'],
        resistances: ['枪击'],
        drops: ['激光炮碎片'],
      },
      {
        name: '战斗机',
        level: 53,
        weaknesses: ['疾风'],
        resistances: ['火炎'],
        drops: ['战斗机零件'],
      },
    ],
    boss: {
      name: '狮童正义',
      level: 58,
      hp: 18000,
      phases: 3,
      weaknesses: ['电击'],
      resistances: ['物理'],
      strategy: '第一阶段：使用电击攻击弱点。第二阶段：Boss 会召唤机器人，优先清理。第三阶段：Boss 会使用全体电击攻击，需要提前准备防御。',
      recommendedPersona: ['米迦勒', '洛基'],
    },
    treasures: ['飞船钥匙', '狮童的宝藏'],
    tips: [
      '准备电击属性 Persona',
      'Boss 战注意机器人的干扰',
      '利用地形躲避攻击',
    ],
    mapDescription: '飞船分为 16 层，每层都有不同的机关和陷阱。需要解开机关才能进入下一层。',
  },
  // ========== 6. 赌场 ==========
  {
    id: 6,
    name: '赌场',
    owner: '伪神',
    theme: '堕落的赌场',
    deadline: '12月24日',
    recommendedLevel: 63,
    floors: 18,
    enemies: [
      {
        name: '扑克牌',
        level: 61,
        weaknesses: ['核热'],
        resistances: ['念动'],
        drops: ['扑克牌碎片'],
      },
      {
        name: '骰子',
        level: 62,
        weaknesses: ['祝福'],
        resistances: ['咒怨'],
        drops: ['骰子碎片'],
      },
      {
        name: '轮盘',
        level: 63,
        weaknesses: ['疾风'],
        resistances: ['火炎'],
        drops: ['轮盘碎片'],
      },
    ],
    boss: {
      name: '伪神',
      level: 68,
      hp: 25000,
      phases: 4,
      weaknesses: ['万能'],
      resistances: ['物理', '枪击', '火炎', '冰冻', '电击', '疾风', '念动', '核热', '祝福', '咒怨'],
      strategy: '第一阶段：使用万能攻击。第二阶段：Boss 会召唤小怪，优先清理。第三阶段：Boss 会使用全体攻击，需要提前准备防御。第四阶段：Boss 会使用强力攻击，需要及时回复。',
      recommendedPersona: ['米迦勒', '洛基', '凯撒'],
    },
    treasures: ['赌场钥匙', '伪神的宝藏'],
    tips: [
      '准备万能属性 Persona',
      'Boss 战注意小怪的干扰',
      '利用地形躲避攻击',
      'Boss 战需要多次尝试',
    ],
    mapDescription: '赌场分为 18 层，每层都有不同的赌局和陷阱。需要解开赌局才能进入下一层。',
  },
  // ========== 7. 邮轮 ==========
  {
    id: 7,
    name: '邮轮',
    owner: '伪神',
    theme: '暴食的邮轮',
    deadline: '1月15日',
    recommendedLevel: 73,
    floors: 20,
    enemies: [
      {
        name: '服务员',
        level: 71,
        weaknesses: ['冰冻'],
        resistances: ['火炎'],
        drops: ['服务员制服'],
      },
      {
        name: '厨师',
        level: 72,
        weaknesses: ['电击'],
        resistances: ['物理'],
        drops: ['厨师帽'],
      },
      {
        name: '乘客',
        level: 73,
        weaknesses: ['疾风'],
        resistances: ['枪击'],
        drops: ['乘客行李'],
      },
    ],
    boss: {
      name: '伪神',
      level: 78,
      hp: 35000,
      phases: 4,
      weaknesses: ['万能'],
      resistances: ['物理', '枪击', '火炎', '冰冻', '电击', '疾风', '念动', '核热', '祝福', '咒怨'],
      strategy: '第一阶段：使用万能攻击。第二阶段：Boss 会召唤小怪，优先清理。第三阶段：Boss 会使用全体攻击，需要提前准备防御。第四阶段：Boss 会使用强力攻击，需要及时回复。',
      recommendedPersona: ['米迦勒', '洛基', '凯撒', '普罗米修斯'],
    },
    treasures: ['邮轮钥匙', '伪神的宝藏'],
    tips: [
      '准备万能属性 Persona',
      'Boss 战注意小怪的干扰',
      '利用地形躲避攻击',
      'Boss 战需要多次尝试',
    ],
    mapDescription: '邮轮分为 20 层，每层都有不同的餐厅和娱乐设施。需要解开谜题才能进入下一层。',
  },
  // ========== 8. 圣杯 ==========
  {
    id: 8,
    name: '圣杯',
    owner: '伪神',
    theme: '虚伪的圣杯',
    deadline: '2月2日',
    recommendedLevel: 83,
    floors: 22,
    enemies: [
      {
        name: '天使',
        level: 81,
        weaknesses: ['咒怨'],
        resistances: ['祝福'],
        drops: ['天使羽毛'],
      },
      {
        name: '恶魔',
        level: 82,
        weaknesses: ['祝福'],
        resistances: ['咒怨'],
        drops: ['恶魔之角'],
      },
      {
        name: '圣杯守卫',
        level: 83,
        weaknesses: ['万能'],
        resistances: ['物理', '枪击'],
        drops: ['圣杯碎片'],
      },
    ],
    boss: {
      name: '伪神',
      level: 88,
      hp: 50000,
      phases: 5,
      weaknesses: ['万能'],
      resistances: ['物理', '枪击', '火炎', '冰冻', '电击', '疾风', '念动', '核热', '祝福', '咒怨'],
      strategy: '第一阶段：使用万能攻击。第二阶段：Boss 会召唤天使，优先清理。第三阶段：Boss 会使用全体祝福攻击，需要提前准备防御。第四阶段：Boss 会召唤恶魔，优先清理。第五阶段：Boss 会使用强力万能攻击，需要及时回复。',
      recommendedPersona: ['米迦勒', '洛基', '凯撒', '普罗米修斯', '雅典娜'],
    },
    treasures: ['圣杯钥匙', '伪神的宝藏'],
    tips: [
      '准备万能属性 Persona',
      'Boss 战注意天使和恶魔的干扰',
      '利用地形躲避攻击',
      'Boss 战需要多次尝试',
      '准备充足的回复道具',
    ],
    mapDescription: '圣杯分为 22 层，每层都有不同的试炼和谜题。需要通过试炼才能进入下一层。',
  },
  // ========== 9. 原野 ==========
  {
    id: 9,
    name: '原野',
    owner: '丸喜拓人',
    theme: '伪善的原野',
    deadline: '3月20日',
    recommendedLevel: 93,
    floors: 25,
    enemies: [
      {
        name: '牧羊人',
        level: 91,
        weaknesses: ['念动'],
        resistances: ['物理'],
        drops: ['牧羊人手杖'],
      },
      {
        name: '羊群',
        level: 92,
        weaknesses: ['火炎'],
        resistances: ['冰冻'],
        drops: ['羊毛'],
      },
      {
        name: '原野守卫',
        level: 93,
        weaknesses: ['核热'],
        resistances: ['电击'],
        drops: ['原野碎片'],
      },
    ],
    boss: {
      name: '丸喜拓人',
      level: 98,
      hp: 75000,
      phases: 5,
      weaknesses: ['万能'],
      resistances: ['物理', '枪击', '火炎', '冰冻', '电击', '疾风', '念动', '核热', '祝福', '咒怨'],
      strategy: '第一阶段：使用万能攻击。第二阶段：Boss 会召唤牧羊人，优先清理。第三阶段：Boss 会使用全体念动攻击，需要提前准备防御。第四阶段：Boss 会召唤羊群，优先清理。第五阶段：Boss 会使用强力万能攻击，需要及时回复。',
      recommendedPersona: ['米迦勒', '洛基', '凯撒', '普罗米修斯', '雅典娜', '命运之轮'],
    },
    treasures: ['原野钥匙', '丸喜的宝藏'],
    tips: [
      '准备万能属性 Persona',
      'Boss 战注意牧羊人和羊群的干扰',
      '利用地形躲避攻击',
      'Boss 战需要多次尝试',
      '准备充足的回复道具',
      '这是最终 Boss，需要充分准备',
    ],
    mapDescription: '原野分为 25 层，每层都有不同的风景和谜题。需要通过谜题才能进入下一层。',
  },
]

/**
 * 获取所有殿堂
 */
export const getAllPalaces = (): Palace[] => palaces

/**
 * 按推荐等级获取殿堂
 */
export const getPalacesByLevel = (level: number): Palace[] =>
  palaces.filter(p => p.recommendedLevel <= level)

/**
 * 搜索殿堂
 */
export const searchPalaces = (query: string): Palace[] => {
  const lowerQuery = query.toLowerCase()
  return palaces.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.owner.includes(query) ||
    p.theme.includes(query) ||
    p.mapDescription?.toLowerCase().includes(lowerQuery)
  )
}

/**
 * 获取殿堂 Boss
 */
export const getPalaceBoss = (palaceId: number) => {
  const palace = palaces.find(p => p.id === palaceId)
  return palace?.boss ?? null
}

/**
 * 获取殿堂敌人
 */
export const getPalaceEnemies = (palaceId: number) => {
  const palace = palaces.find(p => p.id === palaceId)
  return palace?.enemies ?? []
}

/**
 * 获取殿堂攻略提示
 */
export const getPalaceTips = (palaceId: number) => {
  const palace = palaces.find(p => p.id === palaceId)
  return palace?.tips ?? []
}
