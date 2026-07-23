import type { Collectible } from './types'

/**
 * P5R 收集品数据
 * 包含钓鱼、填字游戏、棒球、电影、书籍等收集品
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */
export const collectibles: Collectible[] = [
  // ========== 钓鱼 ==========
  { id: 1, name: '鲤鱼', type: '钓鱼', description: '常见的淡水鱼', location: '河边', effect: '恢复少量 HP' },
  { id: 2, name: '鲈鱼', type: '钓鱼', description: '美味的食用鱼', location: '河边', effect: '恢复中量 HP' },
  { id: 3, name: '鲶鱼', type: '钓鱼', description: '夜行性鱼类', location: '河边', effect: '恢复大量 HP' },
  { id: 4, name: '金鱼', type: '钓鱼', description: '观赏用鱼类', location: '池塘', effect: '无' },
  { id: 5, name: '锦鲤', type: '钓鱼', description: '吉祥的象征', location: '池塘', effect: '幸运 +1' },
  { id: 6, name: '鳗鱼', type: '钓鱼', description: '营养丰富的鱼类', location: '河边', effect: '恢复 SP' },
  { id: 7, name: '鲑鱼', type: '钓鱼', description: '洄游性鱼类', location: '河边', effect: '恢复 HP 和 SP' },
  { id: 8, name: '河豚', type: '钓鱼', description: '有毒但美味的鱼', location: '海边', effect: '勇气 +1' },
  { id: 9, name: '章鱼', type: '钓鱼', description: '聪明的海洋生物', location: '海边', effect: '知识 +1' },
  { id: 10, name: '龙虾', type: '钓鱼', description: '高档食材', location: '海边', effect: '魅力 +1' },

  // ========== 填字游戏 ==========
  { id: 11, name: '填字游戏 1', type: '填字游戏', description: '基础知识题', location: '报纸', effect: '知识 +1' },
  { id: 12, name: '填字游戏 2', type: '填字游戏', description: '历史知识题', location: '报纸', effect: '知识 +1' },
  { id: 13, name: '填字游戏 3', type: '填字游戏', description: '科学知识题', location: '报纸', effect: '知识 +1' },
  { id: 14, name: '填字游戏 4', type: '填字游戏', description: '文学知识题', location: '报纸', effect: '知识 +1' },
  { id: 15, name: '填字游戏 5', type: '填字游戏', description: '艺术知识题', location: '报纸', effect: '知识 +1' },

  // ========== 棒球 ==========
  { id: 16, name: '棒球 1', type: '棒球', description: '初级棒球挑战', location: '棒球场', effect: '灵巧 +1' },
  { id: 17, name: '棒球 2', type: '棒球', description: '中级棒球挑战', location: '棒球场', effect: '灵巧 +2' },
  { id: 18, name: '棒球 3', type: '棒球', description: '高级棒球挑战', location: '棒球场', effect: '灵巧 +3' },
  { id: 19, name: '棒球 4', type: '棒球', description: '专家棒球挑战', location: '棒球场', effect: '灵巧 +4' },
  { id: 20, name: '棒球 5', type: '棒球', description: '大师棒球挑战', location: '棒球场', effect: '灵巧 +5' },

  // ========== 电影 ==========
  { id: 21, name: '动作电影', type: '电影', description: '刺激的动作片', location: '电影院', effect: '勇气 +2' },
  { id: 22, name: '爱情电影', type: '电影', description: '感人的爱情片', location: '电影院', effect: '魅力 +2' },
  { id: 23, name: '恐怖电影', type: '电影', description: '惊悚的恐怖片', location: '电影院', effect: '勇气 +3' },
  { id: 24, name: '喜剧电影', type: '电影', description: '轻松的喜剧片', location: '电影院', effect: '体贴 +2' },
  { id: 25, name: '科幻电影', type: '电影', description: '未来感的科幻片', location: '电影院', effect: '知识 +2' },
  { id: 26, name: '纪录片', type: '电影', description: '真实的纪录片', location: '电影院', effect: '知识 +3' },
  { id: 27, name: '动画电影', type: '电影', description: '精彩的动画片', location: '电影院', effect: '魅力 +2' },
  { id: 28, name: '文艺电影', type: '电影', description: '深沉的文艺片', location: '电影院', effect: '知识 +2' },

  // ========== 书籍 ==========
  { id: 29, name: '小说', type: '书籍', description: '畅销小说', location: '图书馆', effect: '知识 +2' },
  { id: 30, name: '历史书', type: '书籍', description: '历史书籍', location: '图书馆', effect: '知识 +3' },
  { id: 31, name: '科学书', type: '书籍', description: '科学书籍', location: '图书馆', effect: '知识 +3' },
  { id: 32, name: '哲学书', type: '书籍', description: '哲学书籍', location: '图书馆', effect: '知识 +3' },
  { id: 33, name: '心理学书', type: '书籍', description: '心理学书籍', location: '图书馆', effect: '知识 +3' },
  { id: 34, name: '艺术书', type: '书籍', description: '艺术书籍', location: '图书馆', effect: '魅力 +2' },
  { id: 35, name: '烹饪书', type: '书籍', description: '烹饪书籍', location: '书店', effect: '灵巧 +2' },
  { id: 36, name: '运动书', type: '书籍', description: '运动书籍', location: '书店', effect: '勇气 +2' },
  { id: 37, name: '社交书', type: '书籍', description: '社交书籍', location: '书店', effect: '体贴 +2' },
  { id: 38, name: '励志书', type: '书籍', description: '励志书籍', location: '书店', effect: '勇气 +2' },

  // ========== 护符 ==========
  { id: 39, name: '力量护符', type: '护符', description: '增加力量', location: '商店', effect: '力量 +5' },
  { id: 40, name: '魔力护符', type: '护符', description: '增加魔力', location: '商店', effect: '魔力 +5' },
  { id: 41, name: '耐力护符', type: '护符', description: '增加耐力', location: '商店', effect: '耐力 +5' },
  { id: 42, name: '速度护符', type: '护符', description: '增加速度', location: '商店', effect: '速度 +5' },
  { id: 43, name: '幸运护符', type: '护符', description: '增加幸运', location: '商店', effect: '幸运 +5' },
  { id: 44, name: '全能护符', type: '护符', description: '增加所有属性', location: '商店', effect: '所有属性 +3' },
  { id: 45, name: '生命护符', type: '护符', description: '增加最大 HP', location: '商店', effect: '最大 HP +50' },
  { id: 46, name: '精神护符', type: '护符', description: '增加最大 SP', location: '商店', effect: '最大 SP +10' },
  { id: 47, name: '防御护符', type: '护符', description: '增加防御力', location: '商店', effect: '防御力 +5' },
  { id: 48, name: '攻击护符', type: '护符', description: '增加攻击力', location: '商店', effect: '攻击力 +5' },

  // ========== 服装 ==========
  { id: 49, name: '怪盗服', type: '服装', description: '怪盗团的标准服装', location: '商店', effect: '防御力 +3' },
  { id: 50, name: '学生服', type: '服装', description: '秀尽学园的校服', location: '商店', effect: '无' },
  { id: 51, name: '运动服', type: '服装', description: '运动用服装', location: '商店', effect: '速度 +2' },
  { id: 52, name: '正装', type: '服装', description: '正式场合的服装', location: '商店', effect: '魅力 +2' },
  { id: 53, name: '休闲服', type: '服装', description: '日常休闲服装', location: '商店', effect: '无' },

  // ========== 面具 ==========
  { id: 54, name: '狐狸面具', type: '面具', description: '狐狸造型面具', location: '商店', effect: '魅力 +1' },
  { id: 55, name: '鬼面具', type: '面具', description: '鬼怪造型面具', location: '商店', effect: '勇气 +1' },
  { id: 56, name: '樱花面具', type: '面具', description: '樱花造型面具', location: '商店', effect: '体贴 +1' },
  { id: 57, name: '龙面具', type: '面具', description: '龙造型面具', location: '商店', effect: '力量 +2' },
  { id: 58, name: '凤凰面具', type: '面具', description: '凤凰造型面具', location: '商店', effect: '魔力 +2' },
]

/**
 * 获取所有收集品
 */
export const getAllCollectibles = (): Collectible[] => collectibles

/**
 * 按类型获取收集品
 */
export const getCollectiblesByType = (type: string): Collectible[] =>
  collectibles.filter(c => c.type === type)

/**
 * 搜索收集品
 */
export const searchCollectibles = (query: string): Collectible[] => {
  const lowerQuery = query.toLowerCase()
  return collectibles.filter(c =>
    c.name.toLowerCase().includes(lowerQuery) ||
    c.type.includes(query) ||
    c.description.toLowerCase().includes(lowerQuery)
  )
}

/**
 * 获取所有收集品类型
 */
export const getAllCollectibleTypes = (): string[] =>
  [...new Set(collectibles.map(c => c.type))].sort()

/**
 * 获取指定类型的收集品数量
 */
export const getCollectibleCountByType = (type: string): number =>
  collectibles.filter(c => c.type === type).length
