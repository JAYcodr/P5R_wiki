import { motion } from 'framer-motion'

const placeholderConfidants = [
  { id: 1, name: '明智吾郎', arcana: '命运', rank: 10, description: '侦探团的王牌' },
  { id: 2, name: '佐仓双叶', arcana: '女教皇', rank: 10, description: '天才黑客少女' },
  { id: 3, name: '奥村春', arcana: '女帝', rank: 10, description: '财阀千金' },
  { id: 4, name: '新岛真', arcana: '正义', rank: 10, description: '学生会长' },
  { id: 5, name: '高卷杏', arcana: '恋人', rank: 10, description: '混血模特' },
  { id: 6, name: '坂本龙司', arcana: '战车', rank: 10, description: '热血运动少年' },
  { id: 7, name: '摩尔加纳', arcana: '魔术师', rank: 10, description: '神秘黑猫' },
  { id: 8, name: '喜多川祐介', arcana: '皇帝', rank: 10, description: '天才画家' },
  { id: 9, name: '芳泽堇', arcana: '信念', rank: 10, description: '体操少女' },
  { id: 10, name: '丸喜拓人', arcana: '顾问官', rank: 10, description: '心理咨询师' },
]

export default function Confidants() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            Co-op <span className="text-p5-red">指南</span>
          </h1>
          <p className="text-p5-gray-light">
            24 个协助者的完整攻略，包括对话选项、解锁条件和奖励内容
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholderConfidants.map((confidant, index) => (
            <motion.div
              key={confidant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="p5-card-hover p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-heading font-bold text-p5-white">
                    {confidant.name}
                  </h3>
                  <span className="p5-tag-gold">Rank {confidant.rank}</span>
                </div>
                <p className="text-p5-red text-sm mb-2">{confidant.arcana}</p>
                <p className="text-p5-gray-light text-sm">
                  {confidant.description}
                </p>
                <button className="mt-4 text-sm text-p5-red hover:text-p5-red-light transition-colors">
                  查看攻略 →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
