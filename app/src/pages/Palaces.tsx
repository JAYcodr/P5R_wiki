import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { palaces } from '@/data/palaces'

export default function Palaces() {
  const [selectedPalace, setSelectedPalace] = useState<number | null>(null)

  const getPalace = (id: number) => palaces.find(p => p.id === id)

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
            殿堂 <span className="text-p5-red">攻略</span>
          </h1>
          <p className="text-p5-gray-light">
            {palaces.length} 个殿堂的详细攻略，包括地图、敌人、Boss 弱点和推荐 Persona
          </p>
        </motion.div>

        {/* Palaces List */}
        <div className="space-y-6">
          {palaces.map((palace, index) => (
            <motion.div
              key={palace.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div 
                className="p5-card-hover p-6 cursor-pointer"
                onClick={() => setSelectedPalace(
                  selectedPalace === palace.id ? null : palace.id
                )}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                      <span className="text-p5-red mr-2">{palace.id}.</span>
                      {palace.name}
                    </h3>
                    <p className="text-p5-gray-light">
                      <span className="text-p5-red">目标:</span> {palace.owner} | 
                      <span className="text-p5-red ml-2">主题:</span> {palace.theme}
                    </p>
                    <p className="text-p5-gray-light text-sm mt-1">
                      <span className="text-p5-red">截止:</span> {palace.deadline} | 
                      <span className="text-p5-red ml-2">层数:</span> {palace.floors} 层
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="p5-tag">推荐等级 {palace.recommendedLevel}</span>
                  </div>
                </div>

                {/* Expandable Content */}
                <AnimatePresence>
                  {selectedPalace === palace.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Boss Info */}
                        <div className="p5-glass p-4 rounded">
                          <h4 className="font-heading text-sm text-p5-red mb-3">👹 Boss 信息</h4>
                          <div className="space-y-2">
                            <p className="text-p5-white font-bold">{palace.boss.name}</p>
                            <p className="text-sm text-p5-gray-light">等级: {palace.boss.level} | HP: {palace.boss.hp}</p>
                            <p className="text-sm text-p5-gray-light">阶段: {palace.boss.phases} 个</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                              <span className="text-xs text-p5-gray-light">弱点:</span>
                              {palace.boss.weaknesses.map((w, i) => (
                                <span key={i} className="p5-tag-green text-xs">{w}</span>
                              ))}
                            </div>
                            <p className="text-sm text-p5-gray-light mt-2">{palace.boss.strategy}</p>
                            {palace.boss.recommendedPersona && (
                              <div className="mt-2">
                                <span className="text-xs text-p5-gray-light">推荐 Persona:</span>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {palace.boss.recommendedPersona.map((p, i) => (
                                    <span key={i} className="p5-tag text-xs">{p}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Enemies */}
                        <div className="p5-glass p-4 rounded">
                          <h4 className="font-heading text-sm text-p5-red mb-3">⚔️ 常见敌人</h4>
                          <div className="space-y-3">
                            {palace.enemies.map((enemy, i) => (
                              <div key={i} className="border-l-2 border-p5-gray pl-3">
                                <p className="text-p5-white font-bold text-sm">{enemy.name}</p>
                                <p className="text-xs text-p5-gray-light">等级: {enemy.level}</p>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {enemy.weaknesses.map((w, j) => (
                                    <span key={j} className="px-1 py-0.5 text-xs bg-p5-red/20 text-p5-red border border-p5-red/50 rounded">
                                      {w}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tips */}
                        <div className="p5-glass p-4 rounded md:col-span-2">
                          <h4 className="font-heading text-sm text-p5-red mb-3">💡 攻略提示</h4>
                          <ul className="space-y-2">
                            {palace.tips.map((tip, i) => (
                              <li key={i} className="text-sm text-p5-gray-light flex items-start">
                                <span className="text-p5-red mr-2">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Treasures */}
                        {palace.treasures.length > 0 && (
                          <div className="p5-glass p-4 rounded md:col-span-2">
                            <h4 className="font-heading text-sm text-p5-gold mb-3">💎 宝物</h4>
                            <div className="flex flex-wrap gap-2">
                              {palace.treasures.map((treasure, i) => (
                                <span key={i} className="p5-tag-gold text-xs">{treasure}</span>
                              ))}
                            </div>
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
