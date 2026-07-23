import { motion } from 'framer-motion'

export default function VelvetRoom() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            天鹅绒房间 <span className="text-p5-red">合成模拟</span>
          </h1>
          <p className="text-p5-gray-light">
            Persona 合成路径模拟器，帮助你找到最优合成方案
          </p>
        </motion.div>

        <div className="p5-card p-6">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔮</div>
            <h2 className="text-2xl font-heading font-bold text-p5-white mb-4">
              合成模拟器
            </h2>
            <p className="text-p5-gray-light max-w-md mx-auto">
              选择目标 Persona，查看合成所需的材料和路径。
              <br />
              此功能将在数据层完成后完全实现。
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
