import { motion } from 'framer-motion'
import { difficultySettings } from '@/data/battle'

export default function Difficulty() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            难度 <span className="text-p5-red">指南</span>
          </h1>
          <p className="text-p5-gray-light">
            {difficultySettings.length} 种难度模式的详细对比和倍率表
          </p>
        </motion.div>

        {/* Difficulty Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {difficultySettings.map((diff, index) => (
            <motion.div
              key={diff.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p5-card-hover p-6"
            >
              <h3 className="text-xl font-heading font-bold text-p5-red mb-2">{diff.name}</h3>
              <p className="text-p5-gray-light text-sm mb-4">{diff.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-p5-gray-light">经验倍率</span>
                  <span className="text-p5-white">{diff.expMultiplier}x</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-p5-gray-light">金钱倍率</span>
                  <span className="text-p5-white">{diff.moneyMultiplier}x</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-p5-gray-light">伤害倍率</span>
                  <span className="text-p5-white">{diff.damageDealtMultiplier}x</span>
                </div>
              </div>
              {diff.notes && (
                <p className="text-xs text-p5-gold mt-4">💡 {diff.notes}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="p5-card p-6">
          <h2 className="text-xl font-heading font-bold text-p5-white mb-6">详细对比</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-p5-gray">
                  <th className="text-left py-4 px-4 font-heading text-p5-white">难度</th>
                  <th className="text-center py-4 px-4 font-heading text-p5-white">经验</th>
                  <th className="text-center py-4 px-4 font-heading text-p5-white">金钱</th>
                  <th className="text-center py-4 px-4 font-heading text-p5-white">伤害</th>
                  <th className="text-center py-4 px-4 font-heading text-p5-white">受伤</th>
                </tr>
              </thead>
              <tbody>
                {difficultySettings.map((diff, index) => (
                  <motion.tr
                    key={diff.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-p5-gray/50 hover:bg-p5-gray/30 transition-colors"
                  >
                    <td className="py-4 px-4 font-heading font-bold text-p5-red">{diff.name}</td>
                    <td className="py-4 px-4 text-center text-p5-white">{diff.expMultiplier}x</td>
                    <td className="py-4 px-4 text-center text-p5-white">{diff.moneyMultiplier}x</td>
                    <td className="py-4 px-4 text-center text-p5-white">{diff.damageDealtMultiplier}x</td>
                    <td className="py-4 px-4 text-center text-p5-white">{diff.damageReceivedMultiplier}x</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
