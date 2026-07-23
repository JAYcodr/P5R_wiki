import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { collectibles, getAllCollectibleTypes, getCollectiblesByType } from '@/data/collectibles'

export default function Collectibles() {
  const [selectedType, setSelectedType] = useState('')
  const [search, setSearch] = useState('')

  const types = getAllCollectibleTypes()

  const filtered = useMemo(() => {
    let result = [...collectibles]
    
    if (selectedType) {
      result = result.filter(c => c.type === selectedType)
    }
    
    if (search) {
      result = result.filter(c => 
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.type.includes(search) ||
        c.description.toLowerCase().includes(search.toLowerCase())
      )
    }
    
    return result
  }, [selectedType, search])

  const getTypeIcon = (type: string) => {
    switch (type) {
      case '钓鱼': return '🎣'
      case '填字游戏': return '📝'
      case '棒球': return '⚾'
      case '电影': return '🎬'
      case '书籍': return '📖'
      case '护符': return '💎'
      case '服装': return '👔'
      case '面具': return '🎭'
      default: return '📦'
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
            收集 <span className="text-p5-red">要素</span>
          </h1>
          <p className="text-p5-gray-light">
            {collectibles.length} 个收集品的详细位置和获取方式
          </p>
        </motion.div>

        {/* Filters */}
        <div className="p5-card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-p5-gray-light mb-2">
                搜索
              </label>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="输入名称..."
                className="p5-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-p5-gray-light mb-2">
                类型
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedType('')}
                  className={`px-3 py-1 text-xs font-heading transition-all ${
                    !selectedType ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
                  }`}
                >
                  全部
                </button>
                {types.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 py-1 text-xs font-heading transition-all ${
                      selectedType === type ? 'bg-p5-red text-white' : 'bg-p5-gray text-p5-gray-light hover:text-p5-white'
                    }`}
                  >
                    {getTypeIcon(type)} {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <p className="text-p5-gray-light">
            显示 <span className="text-p5-red font-bold">{filtered.length}</span> 个结果
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.02 }}
            >
              <div className="p5-card-hover p-4 h-full">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-2xl">{getTypeIcon(item.type)}</span>
                  <span className="p5-tag text-xs">{item.type}</span>
                </div>
                <h3 className="font-bold text-p5-white mb-1">{item.name}</h3>
                <p className="text-xs text-p5-gray-light mb-2">{item.description}</p>
                {item.location && (
                  <p className="text-xs text-p5-gray-light">📍 {item.location}</p>
                )}
                {item.effect && (
                  <p className="text-xs text-p5-green mt-1">✨ {item.effect}</p>
                )}
                {item.cost && (
                  <p className="text-xs text-p5-gold mt-1">💰 {item.cost}G</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-p5-gray-light text-lg">没有找到匹配的收集品</p>
          </div>
        )}
      </div>
    </div>
  )
}
