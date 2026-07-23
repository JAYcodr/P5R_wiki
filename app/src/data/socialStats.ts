import type { SocialStatActivity, SocialStatLevel, SocialStatType } from './types'

/**
 * P5R 人格指数数据
 * 包含五维属性的提升方式和等级
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */

/** 人格指数等级 */
export const socialStatLevels: SocialStatLevel[] = [
  // 知识
  { level: 1, name: '无知', requiredPoints: 0, unlocks: ['基础对话选项'] },
  { level: 2, name: '初学者', requiredPoints: 30, unlocks: ['更多对话选项'] },
  { level: 3, name: '学者', requiredPoints: 100, unlocks: ['高级对话选项'] },
  { level: 4, name: '专家', requiredPoints: 200, unlocks: ['专家对话选项'] },
  { level: 5, name: '大师', requiredPoints: 350, unlocks: ['大师对话选项'] },

  // 勇气
  { level: 1, name: '胆小', requiredPoints: 0, unlocks: ['基础对话选项'] },
  { level: 2, name: '普通', requiredPoints: 30, unlocks: ['更多对话选项'] },
  { level: 3, name: '勇敢', requiredPoints: 100, unlocks: ['高级对话选项'] },
  { level: 4, name: '无畏', requiredPoints: 200, unlocks: ['无畏对话选项'] },
  { level: 5, name: '英雄', requiredPoints: 350, unlocks: ['英雄对话选项'] },

  // 魅力
  { level: 1, name: '普通', requiredPoints: 0, unlocks: ['基础对话选项'] },
  { level: 2, name: '有魅力', requiredPoints: 30, unlocks: ['更多对话选项'] },
  { level: 3, name: '迷人', requiredPoints: 100, unlocks: ['高级对话选项'] },
  { level: 4, name: '耀眼', requiredPoints: 200, unlocks: ['耀眼对话选项'] },
  { level: 5, name: '传说', requiredPoints: 350, unlocks: ['传说对话选项'] },

  // 灵巧
  { level: 1, name: '笨拙', requiredPoints: 0, unlocks: ['基础对话选项'] },
  { level: 2, name: '普通', requiredPoints: 30, unlocks: ['更多对话选项'] },
  { level: 3, name: '灵巧', requiredPoints: 100, unlocks: ['高级对话选项'] },
  { level: 4, name: '敏捷', requiredPoints: 200, unlocks: ['敏捷对话选项'] },
  { level: 5, name: '大师', requiredPoints: 350, unlocks: ['大师对话选项'] },

  // 体贴
  { level: 1, name: '冷漠', requiredPoints: 0, unlocks: ['基础对话选项'] },
  { level: 2, name: '普通', requiredPoints: 30, unlocks: ['更多对话选项'] },
  { level: 3, name: '温柔', requiredPoints: 100, unlocks: ['高级对话选项'] },
  { level: 4, name: '善良', requiredPoints: 200, unlocks: ['善良对话选项'] },
  { level: 5, name: '圣人', requiredPoints: 350, unlocks: ['圣人对话选项'] },
]

/** 人格指数提升方式 */
export const socialStatActivities: SocialStatActivity[] = [
  // ========== 知识 ==========
  { name: '读书', stat: '知识', points: 3, timeOfDay: 'both', location: '图书馆', notes: '每周可读一本' },
  { name: '上课回答问题', stat: '知识', points: 1, timeOfDay: 'day', location: '教室', notes: '正确回答 +1，错误不扣' },
  { name: '参观美术馆', stat: '知识', points: 2, timeOfDay: 'day', location: '美术馆', notes: '需要门票' },
  { name: '看电影', stat: '知识', points: 2, timeOfDay: 'evening', location: '电影院', notes: '需要门票' },
  { name: '学习', stat: '知识', points: 3, timeOfDay: 'evening', location: '图书馆', notes: '需要图书馆卡' },
  { name: '上网查资料', stat: '知识', points: 2, timeOfDay: 'evening', location: '网吧', notes: '需要网费' },
  { name: '参加讲座', stat: '知识', points: 3, timeOfDay: 'day', location: '大学', notes: '需要讲座票' },
  { name: '解谜游戏', stat: '知识', points: 2, timeOfDay: 'both', location: '游戏厅', notes: '需要游戏币' },

  // ========== 勇气 ==========
  { name: '挑战极限运动', stat: '勇气', points: 3, timeOfDay: 'day', location: '健身房', notes: '需要会员卡' },
  { name: '品尝特殊食物', stat: '勇气', points: 2, timeOfDay: 'both', location: '餐厅', notes: '需要餐费' },
  { name: '看恐怖电影', stat: '勇气', points: 2, timeOfDay: 'evening', location: '电影院', notes: '需要门票' },
  { name: '参加比赛', stat: '勇气', points: 3, timeOfDay: 'day', location: '体育馆', notes: '需要报名费' },
  { name: '冒险探索', stat: '勇气', points: 3, timeOfDay: 'day', location: '郊外', notes: '需要装备' },
  { name: '挑战高空项目', stat: '勇气', points: 3, timeOfDay: 'day', location: '游乐园', notes: '需要门票' },
  { name: '参加格斗训练', stat: '勇气', points: 3, timeOfDay: 'evening', location: '健身房', notes: '需要会员卡' },
  { name: '独自探险', stat: '勇气', points: 3, timeOfDay: 'evening', location: '郊外', notes: '需要装备' },

  // ========== 魅力 ==========
  { name: '打工', stat: '魅力', points: 2, timeOfDay: 'evening', location: '餐厅', notes: '需要打工许可' },
  { name: '美容', stat: '魅力', points: 2, timeOfDay: 'day', location: '美容院', notes: '需要美容费' },
  { name: '参加选美', stat: '魅力', points: 3, timeOfDay: 'day', location: '体育馆', notes: '需要报名费' },
  { name: '学习礼仪', stat: '魅力', points: 2, timeOfDay: 'day', location: '教室', notes: '需要礼仪课' },
  { name: '练习演讲', stat: '魅力', points: 2, timeOfDay: 'evening', location: '教室', notes: '需要演讲稿' },
  { name: '参加社交活动', stat: '魅力', points: 3, timeOfDay: 'evening', location: '餐厅', notes: '需要邀请函' },
  { name: '学习舞蹈', stat: '魅力', points: 2, timeOfDay: 'evening', location: '舞蹈室', notes: '需要舞蹈课' },
  { name: '练习乐器', stat: '魅力', points: 2, timeOfDay: 'evening', location: '音乐室', notes: '需要乐器' },

  // ========== 灵巧 ==========
  { name: '制作饰品', stat: '灵巧', points: 2, timeOfDay: 'evening', location: '工作室', notes: '需要材料' },
  { name: '修理物品', stat: '灵巧', points: 2, timeOfDay: 'both', location: '工作室', notes: '需要工具' },
  { name: '钓鱼', stat: '灵巧', points: 2, timeOfDay: 'day', location: '河边', notes: '需要鱼竿' },
  { name: '做手工', stat: '灵巧', points: 2, timeOfDay: 'evening', location: '工作室', notes: '需要材料' },
  { name: '练习打字', stat: '灵巧', points: 1, timeOfDay: 'both', location: '网吧', notes: '需要网费' },
  { name: '学习烹饪', stat: '灵巧', points: 2, timeOfDay: 'evening', location: '厨房', notes: '需要食材' },
  { name: '练习书法', stat: '灵巧', points: 2, timeOfDay: 'evening', location: '教室', notes: '需要书法工具' },
  { name: '学习编程', stat: '灵巧', points: 2, timeOfDay: 'evening', location: '网吧', notes: '需要网费' },

  // ========== 体贴 ==========
  { name: '照顾植物', stat: '体贴', points: 2, timeOfDay: 'day', location: '花园', notes: '需要植物' },
  { name: '做义工', stat: '体贴', points: 3, timeOfDay: 'day', location: '医院', notes: '需要义工许可' },
  { name: '帮助他人', stat: '体贴', points: 2, timeOfDay: 'both', location: '街道', notes: '随机事件' },
  { name: '照顾动物', stat: '体贴', points: 2, timeOfDay: 'day', location: '宠物店', notes: '需要宠物' },
  { name: '做饭给朋友', stat: '体贴', points: 2, timeOfDay: 'evening', location: '厨房', notes: '需要食材' },
  { name: '陪伴老人', stat: '体贴', points: 3, timeOfDay: 'day', location: '养老院', notes: '需要义工许可' },
  { name: '照顾小孩', stat: '体贴', points: 2, timeOfDay: 'day', location: '幼儿园', notes: '需要义工许可' },
  { name: '帮助同学', stat: '体贴', points: 2, timeOfDay: 'both', location: '教室', notes: '随机事件' },
]

/**
 * 获取所有人格指数等级
 */
export const getAllSocialStatLevels = (): SocialStatLevel[] => socialStatLevels

/**
 * 按类型获取人格指数等级
 */
export const getSocialStatLevelsByType = (stat: SocialStatType): SocialStatLevel[] =>
  socialStatLevels.filter(l => l.name === stat)

/**
 * 获取所有人格指数提升方式
 */
export const getAllSocialStatActivities = (): SocialStatActivity[] => socialStatActivities

/**
 * 按类型获取人格指数提升方式
 */
export const getSocialStatActivitiesByType = (stat: SocialStatType): SocialStatActivity[] =>
  socialStatActivities.filter(a => a.stat === stat)

/**
 * 按时间获取人格指数提升方式
 */
export const getSocialStatActivitiesByTime = (timeOfDay: 'day' | 'evening' | 'both'): SocialStatActivity[] =>
  socialStatActivities.filter(a => a.timeOfDay === timeOfDay || a.timeOfDay === 'both')

/**
 * 获取最快提升路线
 */
export const getFastestRoute = (stat: SocialStatType): SocialStatActivity[] => {
  const activities = socialStatActivities.filter(a => a.stat === stat)
  return activities.sort((a, b) => b.points - a.points).slice(0, 5)
}
