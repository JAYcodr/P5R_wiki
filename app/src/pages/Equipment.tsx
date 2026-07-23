import { motion } from 'framer-motion'

const equipmentTypes = [
  { name: '武器', icon: '⚔️', count: 50, description: '近战和远程武器' },
  { name: '防具', icon: '🛡️', count: 40, description: '服装和护甲' },
  { name: '饰品', icon: '💍', count: 30, description: '饰品和护符' },
  { name: '消耗品', icon: '🧴', count: 25, description: '回复和强化道具' },
  { name: '素材', icon: '🔧', count: 20, description: '合成素材' },
]

export default function Equipment() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            道具 <span className="text-p5-red">装备</span>
          </h1>
          <p className="text-p5-gray-light">
            武器、防具、饰品的详细图鉴和获取方式
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {equipmentTypes.map((type, index) => (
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
                  <span className="p5-tag">{type.count} 件</span>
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
