import { motion } from 'framer-motion'

const socialStats = [
  { name: '知识', icon: '📚', description: '通过读书、上课回答问题、参观美术馆等方式提升', maxRank: 5 },
  { name: '勇气', icon: '💪', description: '通过挑战极限运动、品尝特殊食物等方式提升', maxRank: 5 },
  { name: '魅力', icon: '✨', description: '通过打工、美容、参加选美等方式提升', maxRank: 5 },
  { name: '灵巧', icon: '🔧', description: '通过制作饰品、修理物品、钓鱼等方式提升', maxRank: 5 },
  { name: '体贴', icon: '❤️', description: '通过照顾植物、做义工、帮助他人等方式提升', maxRank: 5 },
]

export default function SocialStats() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            人格 <span className="text-p5-red">指数</span>
          </h1>
          <p className="text-p5-gray-light">
            五维属性的提升方式和最快路线推荐
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialStats.map((stat, index) => (
            <motion.div
              key={stat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="p5-card-hover p-6">
                <div className="text-4xl mb-4">{stat.icon}</div>
                <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                  {stat.name}
                </h3>
                <p className="text-p5-gray-light text-sm mb-4">
                  {stat.description}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-p5-gray-light">最大等级:</span>
                  <span className="p5-tag">{stat.maxRank}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
