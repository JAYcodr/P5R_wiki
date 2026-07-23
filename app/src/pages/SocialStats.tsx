import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { socialStatLevels, socialStatActivities, getFastestRoute } from '@/data/socialStats'
import type { SocialStatType } from '@/data/types'

const statTypes: SocialStatType[] = ['知识', '勇气', '魅力', '灵巧', '体贴']
const statIcons = { '知识': '📚', '勇气': '💪', '魅力': '✨', '灵巧': '🔧', '体贴': '❤️' }

export default function SocialStats() {
  const [selectedStat, setSelectedStat] = useState<SocialStatType>('知识')

  const filteredLevels = useMemo(() => 
    socialStatLevels.filter(l => l.name === selectedStat),
    [selectedStat]
  )

  const filteredActivities = useMemo(() => 
    socialStatActivities.filter(a => a.stat === selectedStat),
    [selectedStat]
  )

  const fastestRoute = useMemo(() => getFastestRoute(selectedStat), [selectedStat])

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
            人格 <span className="text-p5-red">指数</span>
          </h1>
          <p className="text-p5-gray-light">
            五维属性的提升方式和最快路线推荐
          </p>
        </motion.div>

        {/* Stat Selector */}
        <div className="p5-card p-6 mb-8">
          <div className="flex flex-wrap gap-3">
            {statTypes.map((stat) => (
              <button
                key={stat}
                onClick={() => setSelectedStat(stat)}
                className={`px-4 py-2 text-sm font-heading transition-all flex items-center gap-2 ${
                  selectedStat === stat ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
                }`}
              >
                <span>{statIcons[stat]}</span>
                {stat}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Levels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p5-card p-6"
          >
            <h2 className="text-xl font-heading font-bold text-p5-white mb-4">
              {statIcons[selectedStat]} {selectedStat} 等级
            </h2>
            <div className="space-y-4">
              {filteredLevels.map((level) => (
                <div key={level.level} className="p5-glass p-4 rounded">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading font-bold text-p5-white">Lv.{level.level} - {level.name}</span>
                    <span className="p5-tag">{level.requiredPoints} pts</span>
                  </div>
                  <div className="text-sm text-p5-gray-light">
                    解锁: {level.unlocks.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Fastest Route */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p5-card p-6"
          >
            <h2 className="text-xl font-heading font-bold text-p5-white mb-4">
              ⚡ 最快提升路线
            </h2>
            <div className="space-y-3">
              {fastestRoute.map((activity, index) => (
                <div key={index} className="p5-glass p-4 rounded">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-p5-white">{activity.name}</span>
                    <span className="p5-tag-gold">+{activity.points} pts</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-p5-gray-light">
                    <span>📍 {activity.location}</span>
                    <span>⏰ {activity.timeOfDay === 'day' ? '白天' : activity.timeOfDay === 'evening' ? '夜晚' : '全天'}</span>
                    {activity.cost && <span>💰 {activity.cost}G</span>}
                  </div>
                  {activity.notes && (
                    <p className="text-xs text-p5-gray-light mt-2">{activity.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* All Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p5-card p-6 lg:col-span-2"
          >
            <h2 className="text-xl font-heading font-bold text-p5-white mb-4">
              📋 所有提升方式
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredActivities.map((activity, index) => (
                <div key={index} className="p5-glass p-3 rounded flex items-center justify-between">
                  <div>
                    <span className="text-p5-white text-sm">{activity.name}</span>
                    <span className="text-xs text-p5-gray-light ml-2">({activity.location})</span>
                  </div>
                  <span className="p5-tag text-xs">+{activity.points}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
