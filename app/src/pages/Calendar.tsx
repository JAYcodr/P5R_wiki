import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { calendarEvents, schoolAnswers, getEventsByMonth, getSchoolAnswersByMonth } from '@/data/calendar'

const months = [
  { id: 4, name: '4月', season: '春' },
  { id: 5, name: '5月', season: '春' },
  { id: 6, name: '6月', season: '夏' },
  { id: 7, name: '7月', season: '夏' },
  { id: 8, name: '8月', season: '夏' },
  { id: 9, name: '9月', season: '秋' },
  { id: 10, name: '10月', season: '秋' },
  { id: 11, name: '11月', season: '秋' },
  { id: 12, name: '12月', season: '冬' },
  { id: 1, name: '1月', season: '冬' },
  { id: 2, name: '2月', season: '冬' },
  { id: 3, name: '3月', season: '春' },
]

export default function Calendar() {
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null)

  const monthEvents = useMemo(() => {
    if (selectedMonth === null) return []
    return getEventsByMonth(selectedMonth)
  }, [selectedMonth])

  const monthAnswers = useMemo(() => {
    if (selectedMonth === null) return []
    return getSchoolAnswersByMonth(selectedMonth)
  }, [selectedMonth])

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'coop': return 'bg-p5-blue/20 text-p5-blue border-p5-blue/50'
      case 'main': return 'bg-p5-red/20 text-p5-red border-p5-red/50'
      case 'side': return 'bg-p5-green/20 text-p5-green border-p5-green/50'
      case 'holiday': return 'bg-p5-gold/20 text-p5-gold border-p5-gold/50'
      case 'exam': return 'bg-p5-purple/20 text-p5-purple border-p5-purple/50'
      case 'weather': return 'bg-p5-orange/20 text-p5-orange border-p5-orange/50'
      default: return 'bg-p5-gray/20 text-p5-gray-light border-p5-gray/50'
    }
  }

  const getEventTypeLabel = (type: string) => {
    switch (type) {
      case 'coop': return 'Co-op'
      case 'main': return '主线'
      case 'side': return '支线'
      case 'holiday': return '节日'
      case 'exam': return '考试'
      case 'weather': return '天气'
      case 'free': return '自由'
      default: return type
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
            日程 <span className="text-p5-red">规划</span>
          </h1>
          <p className="text-p5-gray-light">
            全年 {calendarEvents.length} 个关键事件，帮助你最大化利用每一天
          </p>
        </motion.div>

        {/* Month Selector */}
        <div className="p5-card p-6 mb-8">
          <h2 className="text-xl font-heading font-bold text-p5-white mb-4">选择月份</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {months.map((month) => (
              <button
                key={month.id}
                onClick={() => setSelectedMonth(selectedMonth === month.id ? null : month.id)}
                className={`p5-card p-4 text-center transition-all ${
                  selectedMonth === month.id
                    ? 'border-p5-red shadow-p5'
                    : 'hover:border-p5-gray-light'
                }`}
              >
                <div className="text-2xl mb-1">
                  {month.season === '春' ? '🌸' : month.season === '夏' ? '☀️' : month.season === '秋' ? '🍂' : '❄️'}
                </div>
                <h3 className="font-heading font-bold text-p5-white">{month.name}</h3>
                <p className="text-xs text-p5-gray-light">{month.season}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Events */}
        {selectedMonth !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Events List */}
            <div className="p5-card p-6">
              <h2 className="text-xl font-heading font-bold text-p5-white mb-4">
                {selectedMonth}月事件
              </h2>
              {monthEvents.length > 0 ? (
                <div className="space-y-3">
                  {monthEvents.map((event, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p5-glass p-4 rounded flex items-start justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="p5-tag text-xs">{event.date}</span>
                          <span className={`px-2 py-0.5 text-xs border rounded ${getEventTypeColor(event.type)}`}>
                            {getEventTypeLabel(event.type)}
                          </span>
                        </div>
                        <h3 className="font-bold text-p5-white">{event.title}</h3>
                        {event.description && (
                          <p className="text-sm text-p5-gray-light mt-1">{event.description}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-p5-gray-light">本月没有特殊事件</p>
              )}
            </div>

            {/* School Answers */}
            {monthAnswers.length > 0 && (
              <div className="p5-card p-6">
                <h2 className="text-xl font-heading font-bold text-p5-white mb-4">
                  📚 课堂答案
                </h2>
                <div className="space-y-3">
                  {monthAnswers.map((answer, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p5-glass p-4 rounded"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="p5-tag text-xs">{answer.date}</span>
                      </div>
                      <p className="text-p5-white mb-2">{answer.question}</p>
                      <div className="p5-glass px-3 py-2 rounded inline-block">
                        <span className="text-p5-green font-bold">答: {answer.answer}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Empty State */}
        {selectedMonth === null && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <p className="text-p5-gray-light text-lg">选择一个月份查看事件</p>
          </div>
        )}
      </div>
    </div>
  )
}
