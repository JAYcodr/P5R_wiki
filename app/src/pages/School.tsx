import { motion } from 'framer-motion'

const schoolQuestions = [
  { date: '4月12日', question: '前髪を横に流す理由は？', answer: '顔を隠すため' },
  { date: '4月19日', question: '「アーキテクチャ」の意味は？', answer: '建築様式' },
  { date: '4月23日', question: '日本初の漫画は？', answer: '北斎漫画' },
  { date: '4月25日', question: '「オックスフォード大学」の正式名称は？', answer: 'The Chancellor, Masters and Scholars of the University of Oxford' },
  { date: '4月27日', question: '源氏物語の作者は？', answer: '紫式部' },
  { date: '4月30日', question: '「反省」の「省」の意味は？', answer: '省みる' },
  { date: '5月7日', question: '「万葉集」の「万葉」の意味は？', answer: '万の言葉' },
  { date: '5月10日', question: '「源氏物語」の主題は？', answer: '恋愛' },
  { date: '5月11日', question: '「源氏物語」の作者は？', answer: '紫式部' },
  { date: '5月12日', question: '「源氏物語」の主人公は？', answer: '光源氏' },
]

export default function School() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-p5-white mb-4">
            课堂 <span className="text-p5-red">答案</span>
          </h1>
          <p className="text-p5-gray-light">
            全课堂问题答案一览，按日期排序
          </p>
        </motion.div>

        <div className="space-y-4">
          {schoolQuestions.map((q, index) => (
            <motion.div
              key={q.date}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="p5-card-hover p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="p5-tag">{q.date}</span>
                    <p className="text-p5-white">{q.question}</p>
                  </div>
                  <div className="p5-glass px-4 py-2 rounded">
                    <span className="text-p5-green font-bold">答: {q.answer}</span>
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
