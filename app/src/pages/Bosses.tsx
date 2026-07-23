import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { palaces } from '@/data/palaces'

export default function Bosses() {
  const [selectedBoss, setSelectedBoss] = useState<number | null>(null)

  const bosses = palaces.map(p => ({
    ...p.boss,
    palace: p.name,
    palaceId: p.id,
  }))

  const getWeaknessColor = (element: string) => {
    switch (element) {
      case '火炎': return 'bg-red-500/20 text-red-400 border-red-500/50'
      case '冰冻': return 'bg-blue-500/20 text-blue-400 border-blue-500/50'
      case '电击': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
      case '疾风': return 'bg-green-500/20 text-green-400 border-green-500/50'
      case '念动': return 'bg-purple-500/20 text-purple-400 border-purple-500/50'
      case '核热': return 'bg-orange-500/20 text-orange-400 border-orange-500/50'
      case '祝福': return 'bg-yellow-300/20 text-yellow-300 border-yellow-300/50'
      case '咒怨': return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
      case '万能': return 'bg-pink-500/20 text-pink-400 border-pink-500/50'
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
            Boss <span className="text-p5-red">图鉴</span>
          </h1>
          <p className="text-p5-gray-light">
            {bosses.length} 个 Boss 的详细攻略，包括弱点、阶段和推荐策略
          </p>
        </motion.div>

        {/* Boss List */}
        <div className="space-y-6">
          {bosses.map((boss, index) => (
            <motion.div
              key={boss.palaceId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="p5-card-hover p-6 cursor-pointer"
                onClick={() => setSelectedBoss(
                  selectedBoss === boss.palaceId ? null : boss.palaceId
                )}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                      <span className="text-p5-red mr-2">{boss.palaceId}.</span>
                      {boss.name}
                    </h3>
                    <p className="text-p5-gray-light">
                      <span className="text-p5-red">殿堂:</span> {boss.palace} | 
                      <span className="text-p5-red ml-2">等级:</span> {boss.level} | 
                      <span className="text-p5-red ml-2">HP:</span> {boss.hp}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      {boss.weaknesses.map((w, i) => (
                        <span key={i} className={`px-2 py-0.5 text-xs border rounded ${getWeaknessColor(w)}`}>
                          {w}
                        </span>
                      ))}
                    </div>
                    <span className="p5-tag">{boss.phases} 阶段</span>
                  </div>
                </div>

                {/* Expandable Content */}
                <AnimatePresence>
                  {selectedBoss === boss.palaceId && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Strategy */}
                        <div className="p5-glass p-4 rounded">
                          <h4 className="font-heading text-sm text-p5-red mb-3">📋 攻略策略</h4>
                          <p className="text-sm text-p5-gray-light">{boss.strategy}</p>
                        </div>

                        {/* Recommended Persona */}
                        {boss.recommendedPersona && boss.recommendedPersona.length > 0 && (
                          <div className="p5-glass p-4 rounded">
                            <h4 className="font-heading text-sm text-p5-red mb-3">👤 推荐 Persona</h4>
                            <div className="flex flex-wrap gap-2">
                              {boss.recommendedPersona.map((p, i) => (
                                <span key={i} className="p5-tag text-xs">{p}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Weaknesses Detail */}
                        <div className="p5-glass p-4 rounded md:col-span-2">
                          <h4 className="font-heading text-sm text-p5-red mb-3">⚔️ 弱点详情</h4>
                          <div className="flex flex-wrap gap-3">
                            {boss.weaknesses.map((w, i) => (
                              <div key={i} className={`px-3 py-2 border rounded ${getWeaknessColor(w)}`}>
                                <span className="font-bold">{w}</span>
                              </div>
                            ))}
                          </div>
                          {boss.resistances.length > 0 && (
                            <div className="mt-3">
                              <span className="text-xs text-p5-gray-light">抗性:</span>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {boss.resistances.map((r, i) => (
                                  <span key={i} className="px-2 py-0.5 text-xs bg-p5-gray/50 text-p5-gray-light border border-p5-gray rounded">
                                    {r}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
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
