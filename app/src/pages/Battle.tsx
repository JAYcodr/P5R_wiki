import { motion } from 'framer-motion'

const statusEffects = [
  { name: '睡眠', description: '无法行动，受到攻击时伤害增加', tech: '风' },
  { name: '狂怒', description: '只能使用物理攻击，攻击力提升但防御降低', tech: '火' },
  { name: '混乱', description: '随机攻击敌我双方', tech: 'Psy' },
  { name: '冻结', description: '无法行动，物理攻击必暴击', tech: '核' },
  { name: '触电', description: '无法行动，受到物理攻击时可能传导', tech: 'Psy' },
  { name: '燃烧', description: '受到持续伤害', tech: '核' },
  { name: '眩晕', description: '无法行动，受到攻击时伤害增加', tech: '万能' },
  { name: '遗忘', description: '无法使用技能', tech: '祝福' },
  { name: '洗脑', description: '攻击队友', tech: '咒怨' },
  { name: '绝望', description: '无法行动，SP 逐渐减少', tech: '祝福' },
  { name: '恐惧', description: '无法行动，可能逃跑', tech: '咒怨' },
]

export default function Battle() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            战斗 <span className="text-p5-red">系统</span>
          </h1>
          <p className="text-p5-gray-light">
            异常状态、技能属性、暴击机制和 Tech 系统的详细说明
          </p>
        </motion.div>

        <div className="p5-card p-6 mb-8">
          <h2 className="text-xl font-heading font-bold text-p5-white mb-6">异常状态</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {statusEffects.map((status, index) => (
              <motion.div
                key={status.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p5-glass p-4 rounded"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-heading font-bold text-p5-white">{status.name}</h3>
                  <span className="p5-tag-green">Tech: {status.tech}</span>
                </div>
                <p className="text-sm text-p5-gray-light">{status.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="p5-card p-6">
          <h2 className="text-xl font-heading font-bold text-p5-white mb-4">属性克制</h2>
          <p className="text-p5-gray-light">
            P5R 中有 8 种属性：物理、枪击、火炎、冰冻、电击、疾风、念动、核热、祝福、咒怨、万能。
            每个敌人都有弱点和抗性，善用弱点可以造成大量伤害并触发 1MORE。
          </p>
        </div>
      </div>
    </div>
  )
}
