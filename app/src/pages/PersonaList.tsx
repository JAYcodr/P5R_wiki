import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { personas, getAllArcanas } from '@/data/persona'

export default function PersonaList() {
  const [search, setSearch] = useState('')
  const [arcanaFilter, setArcanaFilter] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'level' | 'arcana'>('level')

  const arcanas = getAllArcanas()

  const filtered = useMemo(() => {
    let result = [...personas]
    
    if (search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.arcana.includes(search)
      )
    }
    
    if (arcanaFilter) {
      result = result.filter(p => p.arcana === arcanaFilter)
    }
    
    result.sort((a, b) => {
      if (sortBy === 'level') return a.level - b.level
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return a.arcana.localeCompare(b.arcana)
    })
    
    return result
  }, [search, arcanaFilter, sortBy])

  const getResistanceColor = (resistance: string) => {
    switch (resistance) {
      case '弱点': return 'text-p5-red'
      case '耐性': return 'text-p5-green'
      case '无效': return 'text-p5-blue'
      case '反射': return 'text-p5-purple'
      case '吸收': return 'text-p5-gold'
      default: return 'text-p5-gray-light'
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
            Persona <span className="text-p5-red">图鉴</span>
          </h1>
          <p className="text-p5-gray-light">
            全部 {personas.length} 个人格面具的详细资料，包括属性、弱点、技能和合成方法
          </p>
        </motion.div>

        {/* Filters */}
        <div className="p5-card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-p5-gray-light mb-2">
                搜索
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="输入名称或塔罗牌..."
                className="p5-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-p5-gray-light mb-2">
                塔罗牌
              </label>
              <select
                value={arcanaFilter}
                onChange={(e) => setArcanaFilter(e.target.value)}
                className="p5-input"
              >
                <option value="">全部</option>
                {arcanas.map(arcana => (
                  <option key={arcana} value={arcana}>{arcana}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-p5-gray-light mb-2">
                排序
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'level' | 'arcana')}
                className="p5-input"
              >
                <option value="level">等级</option>
                <option value="name">名称</option>
                <option value="arcana">塔罗牌</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-p5-gray-light">
            显示 <span className="text-p5-red font-bold">{filtered.length}</span> 个结果
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((persona, index) => (
            <motion.div
              key={persona.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
            >
              <div className="p5-card-hover p-6 h-full flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-heading font-bold text-p5-white">
                      {persona.name}
                    </h3>
                    <p className="text-p5-red text-sm">{persona.arcana}</p>
                  </div>
                  <span className="p5-tag">Lv.{persona.level}</span>
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-5 gap-2 mb-4">
                  {Object.entries(persona.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-xs text-p5-gray-light uppercase">{key}</div>
                      <div className="text-sm font-bold text-p5-white">{value}</div>
                    </div>
                  ))}
                </div>
                
                {/* Resistances */}
                <div className="mb-4">
                  <div className="text-xs text-p5-gray-light mb-2">抗性</div>
                  <div className="grid grid-cols-5 gap-1">
                    {Object.entries(persona.resistances).slice(0, 5).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-xs text-p5-gray-light">{key.slice(0, 2)}</div>
                        <div className={`text-xs font-bold ${getResistanceColor(value)}`}>
                          {value === '-' ? '·' : value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Skills */}
                {persona.skills.length > 0 && (
                  <div className="mt-auto">
                    <div className="text-xs text-p5-gray-light mb-2">技能</div>
                    <div className="space-y-1">
                      {persona.skills.slice(0, 2).map((skill, i) => (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <span className="text-p5-white">{skill.name}</span>
                          <span className="text-p5-gray-light">{skill.element}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {persona.isDlc && (
                  <div className="mt-3">
                    <span className="p5-tag-gold">DLC</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-p5-gray-light text-lg">没有找到匹配的 Persona</p>
          </div>
        )}
      </div>
    </div>
  )
}
