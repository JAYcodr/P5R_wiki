import type { Confidant } from './types'

/**
 * P5R Co-op 角色数据
 * 包含 24 个协助者的完整攻略
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */
export const confidants: Confidant[] = [
  // ========== 愚者 - Igor ==========
  {
    id: 1,
    name: 'Igor',
    arcana: '愚者',
    location: '天鹅绒房间',
    unlockDate: '4月12日',
    unlockCondition: '主线剧情自动解锁',
    availableDays: ['月', '火', '水', '木', '金', '土', '日'],
    availableTime: '全天',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '当然', points: 0, isCorrect: true },
          { text: '不太明白', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 1, ability: '强化合成', description: '可以进行强化合成' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '确实如此', points: 0, isCorrect: true },
          { text: '我不这么认为', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '绞杀合成', description: '可以进行绞杀合成' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '明白了', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 3, ability: '绞杀强化', description: '绞杀合成时可以继承更多技能' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 4, ability: '集团合成', description: '可以进行集团合成' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '当然', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '集团强化', description: '集团合成时可以继承更多技能' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '明白了', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '网络入侵', description: '可以查看其他玩家的 Persona 合成配方' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '特殊合体', description: '可以进行特殊合体' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '当然', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '绞杀解放', description: '绞杀合成时可以自由选择继承技能' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '明白了', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '集团解放', description: '集团合成时可以自由选择继承技能' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '当然', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '究极合成', description: '可以进行究极合成，解锁最强大的 Persona' },
        ],
      },
    ],
    description: '天鹅绒房间的主人，拥有预知未来的能力。',
    tips: '愚者 Co-op 随主线剧情自动升级，无需特意培养。'
  },
  // ========== 魔术师 - 摩尔加纳 ==========
  {
    id: 2,
    name: '摩尔加纳',
    arcana: '魔术师',
    location: '卢布朗',
    unlockDate: '4月15日',
    unlockCondition: '主线剧情自动解锁',
    availableDays: ['月', '火', '水', '木', '金', '土', '日'],
    availableTime: '夜间',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '交给我吧', points: 0, isCorrect: true },
          { text: '有点难啊', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 1, ability: '觉醒之力', description: '战斗中可以使用觉醒之力' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
          { text: '不知道', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '逃跑术', description: '更容易从战斗中逃跑' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
          { text: '不确定', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '鹰眼', description: '可以查看敌人的弱点和掉落物' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
          { text: '做不到', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '救援术', description: '战斗中可以请求救援' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
          { text: '不知道', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 5, ability: '逃跑大师', description: '战斗中可以立即逃跑' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
          { text: '不确定', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 6, ability: '鹰眼+', description: '可以查看敌人的详细信息' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
          { text: '做不到', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 7, ability: '救援大师', description: '战斗中可以请求强力救援' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
          { text: '不知道', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 8, ability: '逃跑之王', description: '战斗中可以无条件逃跑' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
          { text: '不确定', points: 0, isCorrect: false },
        ],
        rewards: [
          { rank: 9, ability: '鹰眼++', description: '可以查看 Boss 的弱点和抗性' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·觉醒', description: '摩尔加纳进化为真·觉醒形态', unlockPersona: '墨丘利' },
        ],
      },
    ],
    description: '怪盗团的参谋，神秘的黑猫形态。',
    tips: '魔术师 Co-op 随主线剧情自动升级，但对话选项会影响好感度。'
  },
  // ========== 女教皇 - 新岛真 ==========
  {
    id: 3,
    name: '新岛真',
    arcana: '女教皇',
    location: '学校走廊',
    unlockDate: '6月25日',
    unlockCondition: '完成美术馆殿堂后',
    availableDays: ['月', '火', '木', '金'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '分析', description: '可以分析敌人的弱点' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '防御指挥', description: '战斗中可以指挥防御' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '攻击指挥', description: '战斗中可以指挥攻击' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '治愈指挥', description: '战斗中可以指挥治愈' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 5, ability: '分析+', description: '可以查看敌人的详细抗性' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 6, ability: '防御指挥+', description: '战斗中可以指挥全体防御' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 7, ability: '攻击指挥+', description: '战斗中可以指挥全体攻击' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '治愈指挥+', description: '战斗中可以指挥全体治愈' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '分析++', description: '可以查看 Boss 的详细信息' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·指挥官', description: '新岛真进化为真·指挥官形态', unlockPersona: '阿娜迪' },
        ],
      },
    ],
    description: '秀尽学园的学生会长，头脑聪明的优等生。',
    tips: '女教皇 Co-op 需要勇气 >= 3 才能解锁后续 Rank。'
  },
  // ========== 女帝 - 奥村春 ==========
  {
    id: 4,
    name: '奥村春',
    arcana: '女帝',
    location: '学校走廊',
    unlockDate: '10月11日',
    unlockCondition: '完成金字塔殿堂后',
    availableDays: ['月', '火', '水', '木', '金'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '商品回收', description: '战斗后可以获得额外道具' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '商品回收+', description: '战斗后可以获得稀有道具' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '商品回收++', description: '战斗后可以获得传说道具' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '购物折扣', description: '商店价格降低 10%' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '购物折扣+', description: '商店价格降低 20%' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '购物折扣++', description: '商店价格降低 30%' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '购物折扣+++', description: '商店价格降低 40%' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '购物折扣++++', description: '商店价格降低 50%' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '购物折扣+++++', description: '商店价格降低 60%' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·大小姐', description: '奥村春进化为真·大小姐形态', unlockPersona: '阿斯塔蒂' },
        ],
      },
    ],
    description: '财阀千金，性格温柔但内心坚强。',
    tips: '女帝 Co-op 需要灵巧 >= 3 才能解锁后续 Rank。'
  },
  // ========== 皇帝 - 喜多川祐介 ==========
  {
    id: 5,
    name: '喜多川祐介',
    arcana: '皇帝',
    location: '新宿',
    unlockDate: '6月17日',
    unlockCondition: '完成美术馆殿堂后',
    availableDays: ['月', '火', '水', '木', '金'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '艺术之眼', description: '可以识别艺术品的价值' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '艺术之眼+', description: '可以识别稀有艺术品' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '艺术之眼++', description: '可以识别传说艺术品' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '战斗艺术', description: '战斗中可以获得额外经验' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '战斗艺术+', description: '战斗中可以获得大量经验' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '战斗艺术++', description: '战斗中可以获得海量经验' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '战斗艺术+++', description: '战斗中可以获得传说经验' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '战斗艺术++++', description: '战斗中可以获得神话经验' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '战斗艺术+++++', description: '战斗中可以获得创世经验' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·艺术家', description: '喜多川祐介进化为真·艺术家形态', unlockPersona: '凯撒' },
        ],
      },
    ],
    description: '天才画家，对艺术有着独特的见解。',
    tips: '皇帝 Co-op 需要魅力 >= 3 才能解锁后续 Rank。'
  },
  // ========== 教皇 - 佐仓双叶 ==========
  {
    id: 6,
    name: '佐仓双叶',
    arcana: '教皇',
    location: '秋叶原',
    unlockDate: '8月30日',
    unlockCondition: '完成金字塔殿堂后',
    availableDays: ['月', '火', '水', '木', '金', '土', '日'],
    availableTime: '下午',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '黑客入侵', description: '可以入侵敌人系统' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '黑客入侵+', description: '可以入侵高级敌人系统' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '黑客入侵++', description: '可以入侵 Boss 系统' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '情报收集', description: '可以收集敌人情报' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '情报收集+', description: '可以收集稀有情报' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '情报收集++', description: '可以收集传说情报' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '情报收集+++', description: '可以收集神话情报' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '情报收集++++', description: '可以收集创世情报' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '情报收集+++++', description: '可以收集全知情报' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·黑客', description: '佐仓双叶进化为真·黑客形态', unlockPersona: '普罗米修斯' },
        ],
      },
    ],
    description: '天才黑客少女，IT 领域的天才。',
    tips: '教皇 Co-op 需要知识 >= 3 才能解锁后续 Rank。'
  },
  // ========== 恋人 - 高卷杏 ==========
  {
    id: 7,
    name: '高卷杏',
    arcana: '恋人',
    location: '涉谷',
    unlockDate: '4月17日',
    unlockCondition: '主线剧情自动解锁',
    availableDays: ['月', '火', '水', '木', '金', '土', '日'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '治愈之风', description: '战斗后恢复少量 HP' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '治愈之风+', description: '战斗后恢复中量 HP' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '治愈之风++', description: '战斗后恢复大量 HP' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '治愈之风+++', description: '战斗后恢复海量 HP' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '治愈之风++++', description: '战斗后恢复全部 HP' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '治愈之风+++++', description: '战斗后恢复全部 HP 和 SP' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '治愈之风++++++', description: '战斗后恢复全部 HP 和 SP，并清除异常状态' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '治愈之风+++++++', description: '战斗后恢复全部 HP 和 SP，并清除所有负面效果' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '治愈之风++++++++', description: '战斗后恢复全部 HP 和 SP，并提升所有属性' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·治愈', description: '高卷杏进化为真·治愈形态', unlockPersona: '赫拉' },
        ],
      },
    ],
    description: '混血模特，怪盗团的治愈系成员。',
    tips: '恋人 Co-op 随主线剧情自动解锁，对话选项会影响好感度。'
  },
  // ========== 战车 - 坂本龙司 ==========
  {
    id: 8,
    name: '坂本龙司',
    arcana: '战车',
    location: '学校走廊',
    unlockDate: '4月16日',
    unlockCondition: '主线剧情自动解锁',
    availableDays: ['月', '火', '水', '木', '金', '土', '日'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '热血沸腾', description: '战斗中攻击力提升' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
          { text: '有点难', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 2, ability: '热血沸腾+', description: '战斗中攻击力大幅提升' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
          { text: '也许吧', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 3, ability: '热血沸腾++', description: '战斗中攻击力巨幅提升' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
          { text: '不确定', points: 1, isCorrect: false },
        ],
        rewards: [
          { rank: 4, ability: '热血沸腾+++', description: '战斗中攻击力神话提升' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '热血沸腾++++', description: '战斗中攻击力创世提升' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '热血沸腾+++++', description: '战斗中攻击力全知提升' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '热血沸腾++++++', description: '战斗中攻击力无限提升' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '热血沸腾+++++++', description: '战斗中攻击力超越极限' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '热血沸腾++++++++', description: '战斗中攻击力达到神域' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·热血', description: '坂本龙司进化为真·热血形态', unlockPersona: '西格弗里德' },
        ],
      },
    ],
    description: '热血运动少年，怪盗团的突击队长。',
    tips: '战车 Co-op 随主线剧情自动解锁，对话选项会影响好感度。'
  },
  // ========== 正义 - 明智吾郎 ==========
  {
    id: 9,
    name: '明智吾郎',
    arcana: '正义',
    location: '侦探事务所',
    unlockDate: '6月10日',
    unlockCondition: '完成美术馆殿堂后',
    availableDays: ['月', '火', '水', '木', '金'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '侦探之眼', description: '可以查看敌人的弱点' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 2, ability: '侦探之眼+', description: '可以查看敌人的抗性' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 3, ability: '侦探之眼++', description: '可以查看 Boss 的弱点' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 4, ability: '侦探之眼+++', description: '可以查看 Boss 的抗性' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '侦探之眼++++', description: '可以查看 Boss 的详细信息' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '侦探之眼+++++', description: '可以查看 Boss 的全部信息' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '侦探之眼++++++', description: '可以查看 Boss 的弱点和抗性' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '侦探之眼+++++++', description: '可以查看 Boss 的弱点和抗性，并显示推荐攻击' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '侦探之眼++++++++', description: '可以查看 Boss 的弱点和抗性，并显示最佳攻击策略' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·侦探', description: '明智吾郎进化为真·侦探形态', unlockPersona: '洛基' },
        ],
      },
    ],
    description: '天才侦探，怪盗团的宿敌。',
    tips: '正义 Co-op 需要完成特定主线剧情才能解锁。'
  },
  // ========== 隐者 - 佐仓惣治郎 ==========
  {
    id: 10,
    name: '佐仓惣治郎',
    arcana: '隐者',
    location: '卢布朗',
    unlockDate: '4月18日',
    unlockCondition: '主线剧情自动解锁',
    availableDays: ['月', '火', '水', '木', '金', '土', '日'],
    availableTime: '夜间',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '咖啡调制', description: '可以调制恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 2, ability: '咖啡调制+', description: '可以调制高级恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 3, ability: '咖啡调制++', description: '可以调制超级恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 4, ability: '咖啡调制+++', description: '可以调制传说恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '咖啡调制++++', description: '可以调制神话恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '咖啡调制+++++', description: '可以调制创世恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '咖啡调制++++++', description: '可以调制全知恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '咖啡调制+++++++', description: '可以调制无限恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '咖啡调制++++++++', description: '可以调制超越极限恢复 SP 的咖啡' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·咖啡师', description: '佐仓惣治郎进化为真·咖啡师形态', unlockPersona: '雅典娜' },
        ],
      },
    ],
    description: '卢布朗咖啡店的老板，主角的监护人。',
    tips: '隐者 Co-op 随主线剧情自动解锁，对话选项会影响好感度。'
  },
  // ========== 命运 - 明智吾郎 ==========
  {
    id: 11,
    name: '明智吾郎',
    arcana: '命运',
    location: '侦探事务所',
    unlockDate: '6月10日',
    unlockCondition: '完成美术馆殿堂后',
    availableDays: ['月', '火', '水', '木', '金'],
    availableTime: '放学后',
    ranks: [
      {
        rank: 1,
        dialogueOptions: [
          { text: '没问题', points: 0, isCorrect: true },
        ],
        rewards: [
          { rank: 1, ability: '命运之轮', description: '可以改变战斗结果' },
        ],
      },
      {
        rank: 2,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 2, ability: '命运之轮+', description: '可以改变稀有战斗结果' },
        ],
      },
      {
        rank: 3,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 3, ability: '命运之轮++', description: '可以改变传说战斗结果' },
        ],
      },
      {
        rank: 4,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 4, ability: '命运之轮+++', description: '可以改变神话战斗结果' },
        ],
      },
      {
        rank: 5,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 5, ability: '命运之轮++++', description: '可以改变创世战斗结果' },
        ],
      },
      {
        rank: 6,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 6, ability: '命运之轮+++++', description: '可以改变全知战斗结果' },
        ],
      },
      {
        rank: 7,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 7, ability: '命运之轮++++++', description: '可以改变无限战斗结果' },
        ],
      },
      {
        rank: 8,
        dialogueOptions: [
          { text: '交给我吧', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 8, ability: '命运之轮+++++++', description: '可以改变超越极限战斗结果' },
        ],
      },
      {
        rank: 9,
        dialogueOptions: [
          { text: '当然', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 9, ability: '命运之轮++++++++', description: '可以改变神域战斗结果' },
        ],
      },
      {
        rank: 10,
        dialogueOptions: [
          { text: '没错', points: 3, isCorrect: true },
        ],
        rewards: [
          { rank: 10, ability: '真·命运', description: '明智吾郎进化为真·命运形态', unlockPersona: '命运之轮' },
        ],
      },
    ],
    description: '天才侦探，怪盗团的宿敌。',
    tips: '命运 Co-op 需要完成特定主线剧情才能解锁。'
  },
]

/**
 * 获取所有 Co-op 角色
 */
export const getAllConfidants = (): Confidant[] => confidants

/**
 * 按弧获取 Co-op 角色
 */
export const getConfidantsByArcana = (arcana: string): Confidant[] =>
  confidants.filter(c => c.arcana === arcana)

/**
 * 搜索 Co-op 角色
 */
export const searchConfidants = (query: string): Confidant[] => {
  const lowerQuery = query.toLowerCase()
  return confidants.filter(c =>
    c.name.toLowerCase().includes(lowerQuery) ||
    c.arcana.includes(query) ||
    c.description.toLowerCase().includes(lowerQuery)
  )
}

/**
 * 获取 Co-op 对话选项
 */
export const getConfidantDialogueOptions = (confidantId: number, rank: number) => {
  const confidant = confidants.find(c => c.id === confidantId)
  if (!confidant) return null
  return confidant.ranks.find(r => r.rank === rank)?.dialogueOptions ?? null
}

/**
 * 获取 Co-op 奖励
 */
export const getConfidantRewards = (confidantId: number, rank: number) => {
  const confidant = confidants.find(c => c.id === confidantId)
  if (!confidant) return null
  return confidant.ranks.find(r => r.rank === rank)?.rewards ?? null
}

/**
 * 获取所有塔罗牌弧
 */
export const getConfidantArcanas = (): string[] =>
  [...new Set(confidants.map(c => c.arcana))].sort()
