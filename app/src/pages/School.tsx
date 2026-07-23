import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { schoolAnswers, getSchoolAnswersByMonth } from '@/data/calendar'

export default function School() {
  const months = [4, 5, 6, 7, 9, 10, 11, 12, 1, 2, 3]

  const answersByMonth = useMemo(() => {
    return months.map(month => ({
      month,
      answers: getSchoolAnswersByMonth(month),
    })).filter(m => m.answers.length > 0)
  }, [])

  const getMonthName = (month: number) => {
    const names: Record<number, string> = {
      4: '4月', 5: '5月', 6: '6月', 7: '7月', 8: '8月',
      9: '9月', 10: '10月', 11: '11月', 12: '12月',
      1: '1月', 2: '2月', 3: '3月',
    }
    return names[month] ?? `${month}月`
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
            课堂 <span className="text-p5-red">答案</span>
          </h1>
          <p className="text-p5-gray-light">
            全 {schoolAnswers.length} 个课堂问题答案一览，按月份排序
          </p>
        </motion.div>

        {/* Answers by Month */}
        <div className="space-y-8">
          {answersByMonth.map(({ month, answers }) => (
            <motion.div
              key={month}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p5-card p-6"
            >
              <h2 className="text-xl font-heading font-bold text-p5-white mb-4">
                📚 {getMonthName(month)}
              </h2>
              <div className="space-y-3">
                {answers.map((answer, index) => (
                  <div key={index} className="p5-glass p-4 rounded">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="p5-tag text-xs">{answer.date}</span>
                      {answer.isExam && <span className="p5-tag-gold text-xs">考试</span>}
                    </div>
                    <p className="text-p5-white mb-2">{answer.question}</p>
                    <div className="p5-glass px-3 py-2 rounded inline-block">
                      <span className="text-p5-green font-bold">答: {answer.answer}</span>
                    </div>
                    {answer.points && (
                      <p className="text-xs text-p5-gold mt-2">知识 +{answer.points}</p>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
