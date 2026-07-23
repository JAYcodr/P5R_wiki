import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const features = [
  { path: '/persona', title: 'Persona 图鉴', desc: '192 个人格面具全资料', icon: '👤', color: 'from-red-600 to-red-900' },
  { path: '/confidants', title: 'Co-op 指南', desc: '24 个协助者完整攻略', icon: '🤝', color: 'from-blue-600 to-blue-900' },
  { path: '/calendar', title: '日程规划', desc: '全年日程安排建议', icon: '📅', color: 'from-green-600 to-green-900' },
  { path: '/palaces', title: '殿堂攻略', desc: '9 个殿堂详细攻略', icon: '🏛️', color: 'from-purple-600 to-purple-900' },
  { path: '/battle', title: '战斗系统', desc: '异常状态与技能详解', icon: '⚔️', color: 'from-orange-600 to-orange-900' },
  { path: '/velvet-room', title: '合成模拟', desc: 'Persona 合成路径', icon: '🔮', color: 'from-cyan-600 to-cyan-900' },
  { path: '/social-stats', title: '人格指数', desc: '五维属性提升指南', icon: '📊', color: 'from-pink-600 to-pink-900' },
  { path: '/difficulty', title: '难度指南', desc: '各难度差异详解', icon: '🎯', color: 'from-yellow-600 to-yellow-900' },
  { path: '/collectibles', title: '收集要素', desc: '全收集品位置', icon: '📦', color: 'from-indigo-600 to-indigo-900' },
  { path: '/school', title: '课堂答案', desc: '全问题答案一览', icon: '📚', color: 'from-teal-600 to-teal-900' },
  { path: '/equipment', title: '道具装备', desc: '武器防具饰品图鉴', icon: '🛡️', color: 'from-amber-600 to-amber-900' },
  { path: '/bosses', title: 'Boss 图鉴', desc: '全 Boss 攻略', icon: '👹', color: 'from-rose-600 to-rose-900' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const,
    },
  },
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-p5-red/20 via-p5-black to-p5-black" />
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-p5-red rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-p5-red rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000" />
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="font-heading font-black text-6xl md:text-8xl lg:text-9xl text-p5-red mb-4 drop-shadow-lg">
            P5R
          </h1>
          <h2 className="font-heading text-xl md:text-3xl text-p5-white mb-6 tracking-wider">
            WIKI - 女神异闻录5皇家版
          </h2>
          <p className="text-p5-gray-light text-base md:text-lg max-w-2xl mx-auto mb-8">
            完全攻略指南 · Persona 图鉴 · Co-op 攻略 · 殿堂地图 · 合成模拟器
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/persona"
              className="p5-button text-sm md:text-base"
            >
              开始探索
            </Link>
            <Link
              to="/calendar"
              className="p5-button-secondary text-sm md:text-base"
            >
              日程规划
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold text-center text-p5-white mb-12"
        >
          <span className="text-p5-red">全面</span>攻略内容
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.path} variants={itemVariants}>
              <Link
                to={feature.path}
                className="block p5-card-hover p-6 h-full"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-heading font-bold text-p5-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-p5-gray-light text-sm">
                  {feature.desc}
                </p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-p5-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-heading font-black text-p5-red mb-2">192</div>
              <div className="text-p5-gray-light text-sm">Persona</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-black text-p5-red mb-2">24</div>
              <div className="text-p5-gray-light text-sm">Co-op 角色</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-black text-p5-red mb-2">9</div>
              <div className="text-p5-gray-light text-sm">殿堂</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-heading font-black text-p5-red mb-2">365</div>
              <div className="text-p5-gray-light text-sm">天日程</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-p5-white mb-6">
            准备好开始你的<span className="text-p5-red">怪盗团</span>之旅了吗？
          </h2>
          <p className="text-p5-gray-light mb-8">
            从 Persona 图鉴开始，探索女神异闻录5皇家版的全部内容
          </p>
          <Link
            to="/persona"
            className="p5-button text-base md:text-lg inline-block"
          >
            立即开始
          </Link>
        </div>
      </section>
    </div>
  )
}
