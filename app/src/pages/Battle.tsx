import { useState } from 'react'
import { motion } from 'framer-motion'
import { statusEffects, techCombos, difficultySettings } from '@/data/battle'

export default function Battle() {
  const [activeTab, setActiveTab] = useState<'status' | 'tech' | 'difficulty'>('status')

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'S': return 'bg-p5-gold/20 text-p5-gold border-p5-gold/50'
      case 'A': return 'bg-p5-red/20 text-p5-red border-p5-red/50'
      case 'B': return 'bg-p5-blue/20 text-p5-blue border-p5-blue/50'
      case 'C': return 'bg-p5-gray/20 text-p5-gray-light border-p5-gray/50'
      default: return 'bg-p5-gray/20 text-p5-gray-light border-p5-gray/50'
    }
  }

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
            战斗 <span className="text-p5-red">系统</span>
          </h1>
          <p className="text-p5-gray-light">
            异常状态、技能属性、暴击机制和 Tech 系统的详细说明
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="p5-card p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('status')}
              className={`px-4 py-2 text-sm font-heading transition-all ${
                activeTab === 'status' ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
              }`}
            >
              异常状态
            </button>
            <button
              onClick={() => setActiveTab('tech')}
              className={`px-4 py-2 text-sm font-heading transition-all ${
                activeTab === 'tech' ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
              }`}
            >
              Tech 对照表
            </button>
            <button
              onClick={() => setActiveTab('difficulty')}
              className={`px-4 py-2 text-sm font-heading transition-all ${
                activeTab === 'difficulty' ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
              }`}
            >
              难度设定
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'status' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p5-card p-6"
          >
            <h2 className="text-xl font-heading font-bold text-p5-white mb-6">异常状态</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {statusEffects.map((status, index) => (
                <motion.div
                  key={status.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="p5-glass p-4 rounded"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-heading font-bold text-p5-white">
                      {status.icon} {status.name}
                    </h3>
                    <span className={`px-2 py-0.5 text-xs border rounded ${getTierColor(status.tier)}`}>
                      {status.tier}
                    </span>
                  </div>
                  <p className="text-sm text-p5-gray-light mb-3">{status.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-p5-gray-light">持续: {status.duration}</span>
                    <span className="p5-tag-green">Tech: {status.counterElement}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'tech' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p5-card p-6"
          >
            <h2 className="text-xl font-heading font-bold text-p5-white mb-6">Tech 对照表</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-p5-gray">
                    <th className="text-left py-4 px-4 font-heading text-p5-white">异常状态</th>
                    <th className="text-left py-4 px-4 font-heading text-p5-white">Tech 元素</th>
                    <th className="text-center py-4 px-4 font-heading text-p5-white">伤害倍率</th>
                    <th className="text-left py-4 px-4 font-heading text-p5-white">说明</th>
                  </tr>
                </thead>
                <tbody>
                  {techCombos.map((combo, index) => (
                    <motion.tr
                      key={combo.statusEffect}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-p5-gray/50 hover:bg-p5-gray/30 transition-colors"
                    >
                      <td className="py-4 px-4 text-p5-white">{combo.statusEffect}</td>
                      <td className="py-4 px-4 text-p5-red">{combo.techElement}</td>
                      <td className="py-4 px-4 text-center text-p5-gold">{combo.damageMultiplier}x</td>
                      <td className="py-4 px-4 text-p5-gray-light">{combo.description}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'difficulty' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p5-card p-6"
          >
            <h2 className="text-xl font-heading font-bold text-p5-white mb-6">难度设定</h2>
            <div className="overflow-x-auto">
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
                  {difficultySettings.map((diff, index) => (
                    <motion.tr
                      key={diff.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-b border-p5-gray/50 hover:bg-p5-gray/30 transition-colors"
                    >
                      <td className="py-4 px-4 font-heading font-bold text-p5-red">{diff.name}</td>
                      <td className="py-4 px-4 text-p5-gray-light">{diff.description}</td>
                      <td className="py-4 px-4 text-center text-p5-white">{diff.expMultiplier}x</td>
                      <td className="py-4 px-4 text-center text-p5-white">{diff.moneyMultiplier}x</td>
                      <td className="py-4 px-4 text-center text-p5-white">{diff.damageDealtMultiplier}x</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
