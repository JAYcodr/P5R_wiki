import { motion } from 'framer-motion'

export default function Calendar() {
  const months = ['4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月', '1月', '2月', '3月']
  
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            日程 <span className="text-p5-red">规划</span>
          </h1>
          <p className="text-p5-gray-light">
            全年 365 天的日程安排建议，帮助你最大化利用每一天
          </p>
        </motion.div>

        <div className="p5-card p-6 mb-8">
          <h2 className="text-xl font-heading font-bold text-p5-white mb-4">学年日历</h2>
          <p className="text-p5-gray-light mb-6">
            游戏时间从 4 月开始，到次年 3 月结束。点击各月份查看详细日程。
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {months.map((month, index) => (
            <motion.button
              key={month}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="p5-card-hover p-6 text-center"
            >
              <div className="text-3xl mb-2">📅</div>
              <h3 className="font-heading font-bold text-p5-white">{month}</h3>
              <p className="text-xs text-p5-gray-light mt-1">查看日程</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
