import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'

// 临时数据，后续 Phase 2 会替换为真实数据
const placeholderPersonas = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  name: `Persona ${i + 1}`,
  arcana: ['愚者', '魔术师', '女教皇', '女帝', '皇帝', '教皇', '恋人', '战车', '正义', '隐者', '命运', '刚毅', '刑死者', '死神', '节制', '恶魔', '塔星', '星月', '太阳', '审判'][i] ?? '愚者',
  level: Math.floor(Math.random() * 90) + 1,
  stats: {
    st: Math.floor(Math.random() * 50) + 10,
    ma: Math.floor(Math.random() * 50) + 10,
    en: Math.floor(Math.random() * 50) + 10,
    ag: Math.floor(Math.random() * 50) + 10,
    lu: Math.floor(Math.random() * 50) + 10,
  },
  resist: ['-', '弱', '耐', '无', '反', '吸'][Math.floor(Math.random() * 6)] ?? '-',
}))

const arcanaOptions = [...new Set(placeholderPersonas.map(p => p.arcana))].sort()

export default function PersonaList() {
  const [search, setSearch] = useState('')
  const [arcanaFilter, setArcanaFilter] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'level' | 'arcana'>('level')

  const filtered = useMemo(() => {
    let result = [...placeholderPersonas]
    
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
            全部 192 个人格面具的详细资料，包括属性、弱点、技能和合成方法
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
                {arcanaOptions.map(arcana => (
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
              transition={{ delay: index * 0.05 }}
            >
              <div className="p5-card-hover p-6">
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
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-p5-gray-light">
                    物理: {persona.resist}
                  </span>
                  <button className="text-xs text-p5-red hover:text-p5-red-light transition-colors">
                    详情 →
                  </button>
                </div>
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
