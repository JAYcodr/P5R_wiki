import { motion } from 'framer-motion'

const difficulties = [
  { name: 'Safety', description: '安全模式', expMultiplier: '3.0x', moneyMultiplier: '3.0x', damageMultiplier: '0.5x' },
  { name: 'Easy', description: '简单模式', expMultiplier: '1.5x', moneyMultiplier: '1.5x', damageMultiplier: '0.75x' },
  { name: 'Normal', description: '普通模式', expMultiplier: '1.0x', moneyMultiplier: '1.0x', damageMultiplier: '1.0x' },
  { name: 'Hard', description: '困难模式', expMultiplier: '0.75x', moneyMultiplier: '0.75x', damageMultiplier: '1.5x' },
  { name: 'Challenge', description: '挑战模式', expMultiplier: '0.5x', moneyMultiplier: '0.5x', damageMultiplier: '2.0x' },
]

export default function Difficulty() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            难度 <span className="text-p5-red">指南</span>
          </h1>
          <p className="text-p5-gray-light">
            5 种难度模式的详细对比和倍率表
          </p>
        </motion.div>

        <div className="p5-card p-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-p5-gray">
                <th className="text-left py-4 px-4 font-heading text-p5-white">难度</th>
                <th className="text-left py-4 px-4 font-heading text-p5-white">说明</th>
                <th className="text-center py-4 px-4 font-heading text-p5-white">经验倍率</th>
                <th className="text-center py-4 px-4 font-heading text-p5-white">金钱倍率</th>
                <th className="text-center py-4 px-4 font-heading text-p5-white">伤害倍率</th>
              </tr>
            </thead>
            <tbody>
              {difficulties.map((diff, index) => (
                <motion.tr
                  key={diff.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-p5-gray/50 hover:bg-p5-gray/30 transition-colors"
                >
                  <td className="py-4 px-4 font-heading font-bold text-p5-red">{diff.name}</td>
                  <td className="py-4 px-4 text-p5-gray-light">{diff.description}</td>
                  <td className="py-4 px-4 text-center text-p5-white">{diff.expMultiplier}</td>
                  <td className="py-4 px-4 text-center text-p5-white">{diff.moneyMultiplier}</td>
                  <td className="py-4 px-4 text-center text-p5-white">{diff.damageMultiplier}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
