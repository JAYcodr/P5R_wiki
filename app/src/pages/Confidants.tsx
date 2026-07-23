import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { confidants, getAllArcanas } from '@/data/confidants'

export default function Confidants() {
  const [selectedConfidant, setSelectedConfidant] = useState<number | null>(null)
  const [arcanaFilter, setArcanaFilter] = useState('')

  const arcanas = getAllArcanas()

  const filtered = arcanaFilter
    ? confidants.filter(c => c.arcana === arcanaFilter)
    : confidants

  const getConfidant = (id: number) => confidants.find(c => c.id === id)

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
            Co-op <span className="text-p5-red">指南</span>
          </h1>
          <p className="text-p5-gray-light">
            {confidants.length} 个协助者的完整攻略，包括对话选项、解锁条件和奖励内容
          </p>
        </motion.div>

        {/* Filter */}
        <div className="p5-card p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setArcanaFilter('')}
              className={`px-4 py-2 text-sm font-heading transition-all ${
                !arcanaFilter ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
              }`}
            >
              全部
            </button>
            {arcanas.map(arcana => (
              <button
                key={arcana}
                onClick={() => setArcanaFilter(arcana)}
                className={`px-4 py-2 text-sm font-heading transition-all ${
                  arcanaFilter === arcana ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
                }`}
              >
                {arcana}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((confidant, index) => (
            <motion.div
              key={confidant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div 
                className="p5-card-hover p-6 cursor-pointer"
                onClick={() => setSelectedConfidant(
                  selectedConfidant === confidant.id ? null : confidant.id
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-heading font-bold text-p5-white">
                    {confidant.name}
                  </h3>
                  <span className="p5-tag-gold">Rank {confidant.ranks.length}</span>
                </div>
                <p className="text-p5-red text-sm mb-2">{confidant.arcana}</p>
                <p className="text-p5-gray-light text-sm mb-4">
                  {confidant.description}
                </p>
                <div className="flex items-center justify-between text-xs text-p5-gray-light">
                  <span>📍 {confidant.location}</span>
                  <span>📅 {confidant.unlockDate}</span>
                </div>
                
                {/* Expandable Content */}
                <AnimatePresence>
                  {selectedConfidant === confidant.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="p5-glass p-4 rounded">
                        <h4 className="font-heading text-sm text-p5-red mb-3">Rank 攻略</h4>
                        <div className="space-y-3 max-h-60 overflow-y-auto">
                          {confidant.ranks.map((rank) => (
                            <div key={rank.rank} className="border-l-2 border-p5-gray pl-3">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="p5-tag text-xs">Rank {rank.rank}</span>
                              </div>
                              {rank.dialogueOptions.length > 0 && (
                                <div className="text-xs text-p5-gray-light">
                                  <span className="text-p5-green">✓</span>{' '}
                                  {rank.dialogueOptions.find(o => o.isCorrect)?.text}
                                </div>
                              )}
                              {rank.rewards.map((reward, i) => (
                                <div key={i} className="text-xs text-p5-gray-light mt-1">
                                  🎁 {reward.ability}: {reward.description}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                        {confidant.tips && (
                          <div className="mt-3 pt-3 border-t border-p5-gray">
                            <p className="text-xs text-p5-gold">💡 {confidant.tips}</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
