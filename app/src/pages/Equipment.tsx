import { motion } from 'framer-motion'

const equipmentTypes = [
  { name: '武器', icon: '⚔️', description: '近战和远程武器', count: 50 },
  { name: '防具', icon: '🛡️', description: '服装和护甲', count: 40 },
  { name: '饰品', icon: '💍', description: '饰品和护符', count: 30 },
  { name: '消耗品', icon: '🧴', description: '回复和强化道具', count: 25 },
  { name: '素材', icon: '🔧', description: '合成素材', count: 20 },
]

const sampleWeapons = [
  { name: '勇者之剑', type: '武器', character: 'Joker', stats: { st: 15 }, effect: '攻击力 +15', price: 5000 },
  { name: '疾风之弓', type: '武器', character: 'Skull', stats: { st: 12, ag: 5 }, effect: '速度 +5', price: 4000 },
  { name: '雷电之杖', type: '武器', character: 'Queen', stats: { ma: 18 }, effect: '魔力 +18', price: 6000 },
  { name: '火焰之枪', type: '武器', character: 'Fox', stats: { st: 14, ma: 8 }, effect: '火炎伤害 +10%', price: 5500 },
  { name: '冰霜之锤', type: '武器', character: 'Noir', stats: { st: 20 }, effect: '冰冻伤害 +15%', price: 7000 },
]

export default function Equipment() {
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
            道具 <span className="text-p5-red">装备</span>
          </h1>
          <p className="text-p5-gray-light">
            武器、防具、饰品的详细图鉴和获取方式
          </p>
        </motion.div>

        {/* Equipment Types */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {equipmentTypes.map((type, index) => (
            <motion.div
              key={type.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p5-card-hover p-6"
            >
              <div className="text-4xl mb-4">{type.icon}</div>
              <h3 className="text-xl font-heading font-bold text-p5-white mb-2">
                {type.name}
              </h3>
              <p className="text-p5-gray-light text-sm mb-4">
                {type.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="p5-tag">{type.count} 件</span>
                <button className="text-sm text-p5-red hover:text-p5-red-light transition-colors">
                  查看全部 →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sample Weapons */}
        <div className="p5-card p-6">
          <h2 className="text-xl font-heading font-bold text-p5-white mb-6">⚔️ 示例武器</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-p5-gray">
                  <th className="text-left py-4 px-4 font-heading text-p5-white">名称</th>
                  <th className="text-left py-4 px-4 font-heading text-p5-white">角色</th>
                  <th className="text-left py-4 px-4 font-heading text-p5-white">效果</th>
                  <th className="text-right py-4 px-4 font-heading text-p5-white">价格</th>
                </tr>
              </thead>
              <tbody>
                {sampleWeapons.map((weapon, index) => (
                  <motion.tr
                    key={weapon.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-p5-gray/50 hover:bg-p5-gray/30 transition-colors"
                  >
                    <td className="py-4 px-4 font-bold text-p5-white">{weapon.name}</td>
                    <td className="py-4 px-4 text-p5-red">{weapon.character}</td>
                    <td className="py-4 px-4 text-p5-gray-light">{weapon.effect}</td>
                    <td className="py-4 px-4 text-right text-p5-gold">{weapon.price}G</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
