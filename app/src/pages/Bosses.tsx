import { motion } from 'framer-motion'

const bosses = [
  { id: 1, name: '鸭志田卓', palace: '城堡', level: 11, weaknesses: ['冰'], phases: 2 },
  { id: 2, name: '斑目一流斋', palace: '美术馆', level: 25, weaknesses: ['风'], phases: 2 },
  { id: 3, name: '金城润矢', palace: '银行', level: 34, weaknesses: ['Psy'], phases: 2 },
  { id: 4, name: '奥村邦和', palace: '金字塔', level: 44, weaknesses: ['核'], phases: 3 },
  { id: 5, name: '�的岛正志', palace: '飞船', level: 54, weaknesses: ['电'], phases: 2 },
  { id: 6, name: '狮童正义', palace: '赌场', level: 64, weaknesses: ['火'], phases: 3 },
  { id: 7, name: '伪神', palace: '邮轮', level: 75, weaknesses: ['万能'], phases: 4 },
]

export default function Bosses() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            Boss <span className="text-p5-red">图鉴</span>
          </h1>
          <p className="text-p5-gray-light">
            所有 Boss 的详细攻略，包括弱点、阶段和推荐策略
          </p>
        </motion.div>

        <div className="space-y-6">
          {bosses.map((boss, index) => (
            <motion.div
              key={boss.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="p5-card-hover p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                      <span className="text-p5-red mr-2">{boss.id}.</span>
                      {boss.name}
                    </h3>
                    <p className="text-p5-gray-light">
                      <span className="text-p5-red">殿堂:</span> {boss.palace} | 
                      <span className="text-p5-red ml-2">等级:</span> {boss.level}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      {boss.weaknesses.map((w) => (
                        <span key={w} className="p5-tag-green">{w}</span>
                      ))}
                    </div>
                    <span className="p5-tag">{boss.phases} 阶段</span>
                    <button className="text-sm text-p5-red hover:text-p5-red-light transition-colors">
                      查看攻略 →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
