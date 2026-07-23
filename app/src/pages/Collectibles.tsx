import { motion } from 'framer-motion'

const collectibleTypes = [
  { name: '钓鱼', icon: '🎣', count: 30, description: '各种鱼类和钓鱼点位' },
  { name: '填字游戏', icon: '📝', count: 15, description: '全问题答案' },
  { name: '棒球', icon: '⚾', count: 10, description: '全难度攻略' },
  { name: '电影', icon: '🎬', count: 12, description: '全影片效果' },
  { name: '书籍', icon: '📖', count: 25, description: '全书籍效果' },
  { name: '护符', icon: '💎', count: 20, description: '全饰品效果' },
]

export default function Collectibles() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            收集 <span className="text-p5-red">要素</span>
          </h1>
          <p className="text-p5-gray-light">
            全收集品位置和获取方式
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collectibleTypes.map((type, index) => (
            <motion.div
              key={type.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="p5-card-hover p-6">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                  {type.name}
                </h3>
                <p className="text-p5-gray-light text-sm mb-4">
                  {type.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="p5-tag">{type.count} 项</span>
                  <button className="text-sm text-p5-red hover:text-p5-red-light transition-colors">
                    查看全部 →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
