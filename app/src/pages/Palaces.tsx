import { motion } from 'framer-motion'

const palaces = [
  { id: 1, name: '城堡', owner: '鸭志田卓', theme: '欲望的城堡', level: 10 },
  { id: 2, name: '美术馆', owner: '斑目�的彦', theme: '虚空的美术馆', level: 24 },
  { id: 3, name: '银行', owner: '金城润矢', theme: '吝啬的银行', level: 33 },
  { id: 4, name: '金字塔', owner: '奥村邦和', theme: '贪婪的金字塔', level: 43 },
  { id: 5, name: '飞船', owner: '�的岛正志', theme: '傲慢的飞船', level: 53 },
  { id: 6, name: '赌场', owner: '狮童正义', theme: '堕落的赌场', level: 63 },
  { id: 7, name: '邮轮', owner: '伪神', theme: '暴食的邮轮', level: 73 },
  { id: 8, name: '圣杯', owner: '伪神', theme: '虚伪的圣杯', level: 83 },
  { id: 9, name: '原野', owner: '丸喜拓人', theme: '伪善的原野', level: 93 },
]

export default function Palaces() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            殿堂 <span className="text-p5-red">攻略</span>
          </h1>
          <p className="text-p5-gray-light">
            9 个殿堂的详细攻略，包括地图、敌人、Boss 弱点和推荐 Persona
          </p>
        </motion.div>

        <div className="space-y-6">
          {palaces.map((palace, index) => (
            <motion.div
              key={palace.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="p5-card-hover p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                      <span className="text-p5-red mr-2">{palace.id}.</span>
                      {palace.name}
                    </h3>
                    <p className="text-p5-gray-light">
                      <span className="text-p5-red">目标:</span> {palace.owner} | 
                      <span className="text-p5-red ml-2">主题:</span> {palace.theme}
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 flex items-center gap-4">
                    <span className="p5-tag">推荐等级 {palace.level}</span>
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
