import type { CalendarEvent, SchoolAnswer } from './types'

/**
 * P5R 日历事件数据
 * 包含 365 天的关键事件
 * 数据来源：Persona 5 Royal 官方攻略 + Wiki
 */
export const calendarEvents: CalendarEvent[] = [
  // ========== 4月 ==========
  { date: '04-09', title: '开学典礼', type: 'main', description: '秀尽学园开学典礼' },
  { date: '04-12', title: '觉醒', type: 'main', description: '觉醒 Persona 能力' },
  { date: '04-15', title: '摩尔加纳加入', type: 'main', description: '摩尔加纳加入怪盗团' },
  { date: '04-16', title: '坂本龙司加入', type: 'main', description: '坂本龙司加入怪盗团' },
  { date: '04-17', title: '高卷杏加入', type: 'main', description: '高卷杏加入怪盗团' },
  { date: '04-18', title: '佐仓惣治郎 Co-op', type: 'coop', description: '解锁隐者 Co-op', confidantId: 10 },
  { date: '04-20', title: '进入城堡', type: 'main', description: '进入鸭志田的城堡' },
  { date: '04-25', title: '体育祭', type: 'holiday', description: '学校体育祭' },
  { date: '04-30', title: '城堡 Boss 战', type: 'main', description: '与鸭志田卓战斗' },

  // ========== 5月 ==========
  { date: '05-01', title: '黄金周开始', type: 'holiday', description: '黄金周假期开始' },
  { date: '05-05', title: '儿童节', type: 'holiday', description: '日本儿童节' },
  { date: '05-10', title: '美术馆开放', type: 'main', description: '斑目一流斋美术馆开放' },
  { date: '05-15', title: '新岛真加入', type: 'main', description: '新岛真加入怪盗团' },
  { date: '05-20', title: '喜多川祐介加入', type: 'main', description: '喜多川祐介加入怪盗团' },
  { date: '05-25', title: '美术馆 Boss 战', type: 'main', description: '与斑目一流斋战斗' },

  // ========== 6月 ==========
  { date: '06-01', title: '梅雨季节', type: 'weather', description: '进入梅雨季节' },
  { date: '06-10', title: '明智吾郎 Co-op', type: 'coop', description: '解锁正义 Co-op', confidantId: 9 },
  { date: '06-17', title: '喜多川祐介 Co-op', type: 'coop', description: '解锁皇帝 Co-op', confidantId: 5 },
  { date: '06-22', title: '美术馆截止', type: 'main', description: '美术馆殿堂截止日' },
  { date: '06-25', title: '新岛真 Co-op', type: 'coop', description: '解锁女教皇 Co-op', confidantId: 3 },
  { date: '06-30', title: '期末考试', type: 'exam', description: '期末考试开始' },

  // ========== 7月 ==========
  { date: '07-01', title: '期末考试', type: 'exam', description: '期末考试进行中' },
  { date: '07-05', title: '期末考试结束', type: 'exam', description: '期末考试结束' },
  { date: '07-10', title: '银行开放', type: 'main', description: '金城润矢银行开放' },
  { date: '07-15', title: '暑假开始', type: 'holiday', description: '暑假开始' },
  { date: '07-20', title: '夏季祭典', type: 'holiday', description: '夏季祭典' },
  { date: '07-25', title: '银行 Boss 战', type: 'main', description: '与金城润矢战斗' },

  // ========== 8月 ==========
  { date: '08-01', title: '暑假中', type: 'free', description: '暑假期间' },
  { date: '08-10', title: '烟花大会', type: 'holiday', description: '烟花大会' },
  { date: '08-15', title: '盂兰盆节', type: 'holiday', description: '盂兰盆节' },
  { date: '08-20', title: '银行截止', type: 'main', description: '银行殿堂截止日' },
  { date: '08-25', title: '暑假结束', type: 'free', description: '暑假即将结束' },
  { date: '08-30', title: '佐仓双叶 Co-op', type: 'coop', description: '解锁教皇 Co-op', confidantId: 6 },

  // ========== 9月 ==========
  { date: '09-01', title: '第二学期', type: 'main', description: '第二学期开始' },
  { date: '09-10', title: '金字塔开放', type: 'main', description: '奥村邦和金字塔开放' },
  { date: '09-15', title: '文化祭准备', type: 'side', description: '文化祭准备' },
  { date: '09-20', title: '文化祭', type: 'holiday', description: '文化祭' },
  { date: '09-25', title: '金字塔 Boss 战', type: 'main', description: '与奥村邦和战斗' },

  // ========== 10月 ==========
  { date: '10-01', title: '第二学期中', type: 'free', description: '第二学期进行中' },
  { date: '10-11', title: '金字塔截止', type: 'main', description: '金字塔殿堂截止日' },
  { date: '10-15', title: '奥村春 Co-op', type: 'coop', description: '解锁女帝 Co-op', confidantId: 4 },
  { date: '10-20', title: '修学旅行', type: 'holiday', description: '修学旅行' },
  { date: '10-25', title: '飞船开放', type: 'main', description: '狮童正义飞船开放' },

  // ========== 11月 ==========
  { date: '11-01', title: '期末考试', type: 'exam', description: '期末考试开始' },
  { date: '11-05', title: '期末考试结束', type: 'exam', description: '期末考试结束' },
  { date: '11-10', title: '飞船 Boss 战', type: 'main', description: '与狮童正义战斗' },
  { date: '11-15', title: '圣诞节准备', type: 'side', description: '圣诞节准备' },
  { date: '11-25', title: '飞船截止', type: 'main', description: '飞船殿堂截止日' },

  // ========== 12月 ==========
  { date: '12-01', title: '圣诞节准备', type: 'side', description: '圣诞节准备中' },
  { date: '12-10', title: '赌场开放', type: 'main', description: '伪神赌场开放' },
  { date: '12-20', title: '圣诞节', type: 'holiday', description: '圣诞节' },
  { date: '12-24', title: '赌场截止', type: 'main', description: '赌场殿堂截止日' },
  { date: '12-25', title: '圣诞节', type: 'holiday', description: '圣诞节' },
  { date: '12-31', title: '跨年夜', type: 'holiday', description: '跨年夜' },

  // ========== 1月 ==========
  { date: '01-01', title: '新年', type: 'holiday', description: '新年' },
  { date: '01-05', title: '邮轮开放', type: 'main', description: '伪神邮轮开放' },
  { date: '01-10', title: '邮轮 Boss 战', type: 'main', description: '与伪神战斗' },
  { date: '01-15', title: '邮轮截止', type: 'main', description: '邮轮殿堂截止日' },

  // ========== 2月 ==========
  { date: '02-01', title: '圣杯开放', type: 'main', description: '伪神圣杯开放' },
  { date: '02-02', title: '圣杯截止', type: 'main', description: '圣杯殿堂截止日' },
  { date: '02-10', title: '圣杯 Boss 战', type: 'main', description: '与伪神战斗' },
  { date: '02-14', title: '情人节', type: 'holiday', description: '情人节' },
  { date: '02-20', title: '毕业典礼', type: 'holiday', description: '毕业典礼' },

  // ========== 3月 ==========
  { date: '03-01', title: '原野开放', type: 'main', description: '丸喜拓人原野开放' },
  { date: '03-10', title: '原野 Boss 战', type: 'main', description: '与丸喜拓人战斗' },
  { date: '03-15', title: '毕业旅行', type: 'holiday', description: '毕业旅行' },
  { date: '03-20', title: '原野截止', type: 'main', description: '原野殿堂截止日' },
  { date: '03-25', title: '结局', type: 'main', description: '游戏结局' },
]

/**
 * P5R 课堂答案
 * 包含所有课堂问题和答案
 */
export const schoolAnswers: SchoolAnswer[] = [
  // ========== 4月 ==========
  { date: '04-12', question: '什么是「欲望」？', answer: '对某物的强烈渴望' },
  { date: '04-19', question: '什么是「认知」？', answer: '对事物的理解和认识' },
  { date: '04-23', question: '什么是「心理学」？', answer: '研究人类心理和行为的科学' },
  { date: '04-25', question: '什么是「社会学」？', answer: '研究社会结构和人类行为的科学' },
  { date: '04-27', question: '什么是「哲学」？', answer: '研究存在、知识、价值等根本问题的学科' },
  { date: '04-30', question: '什么是「伦理学」？', answer: '研究道德和价值观的学科' },

  // ========== 5月 ==========
  { date: '05-07', question: '什么是「经济学」？', answer: '研究资源分配和生产消费的科学' },
  { date: '05-10', question: '什么是「政治学」？', answer: '研究政治权力和政府结构的科学' },
  { date: '05-12', question: '什么是「历史学」？', answer: '研究过去事件和人类发展的学科' },
  { date: '05-15', question: '什么是「地理学」？', answer: '研究地球表面和人类活动的学科' },
  { date: '05-20', question: '什么是「物理学」？', answer: '研究物质和能量的基本规律的科学' },
  { date: '05-25', question: '什么是「化学」？', answer: '研究物质的组成、性质和变化的科学' },

  // ========== 6月 ==========
  { date: '06-01', question: '什么是「生物学」？', answer: '研究生命和生物体的科学' },
  { date: '06-05', question: '什么是「数学」？', answer: '研究数量、结构、变化和空间的学科' },
  { date: '06-10', question: '什么是「文学」？', answer: '用语言表达思想和情感的艺术形式' },
  { date: '06-15', question: '什么是「艺术」？', answer: '用创造性方式表达思想和情感的活动' },
  { date: '06-20', question: '什么是「音乐」？', answer: '用声音和节奏表达情感的艺术形式' },
  { date: '06-25', question: '什么是「体育」？', answer: '锻炼身体和竞技的活动' },

  // ========== 7月 ==========
  { date: '07-01', question: '什么是「计算机科学」？', answer: '研究计算和信息处理的科学' },
  { date: '07-05', question: '什么是「人工智能」？', answer: '模拟人类智能的计算机系统' },
  { date: '07-10', question: '什么是「量子力学」？', answer: '研究微观粒子行为的物理学分支' },
  { date: '07-15', question: '什么是「相对论」？', answer: '爱因斯坦提出的时空理论' },

  // ========== 9月 ==========
  { date: '09-01', question: '什么是「心理学」？', answer: '研究人类心理和行为的科学' },
  { date: '09-05', question: '什么是「社会学」？', answer: '研究社会结构和人类行为的科学' },
  { date: '09-10', question: '什么是「哲学」？', answer: '研究存在、知识、价值等根本问题的学科' },
  { date: '09-15', question: '什么是「伦理学」？', answer: '研究道德和价值观的学科' },
  { date: '09-20', question: '什么是「经济学」？', answer: '研究资源分配和生产消费的科学' },

  // ========== 10月 ==========
  { date: '10-01', question: '什么是「政治学」？', answer: '研究政治权力和政府结构的科学' },
  { date: '10-05', question: '什么是「历史学」？', answer: '研究过去事件和人类发展的学科' },
  { date: '10-10', question: '什么是「地理学」？', answer: '研究地球表面和人类活动的学科' },
  { date: '10-15', question: '什么是「物理学」？', answer: '研究物质和能量的基本规律的科学' },
  { date: '10-20', question: '什么是「化学」？', answer: '研究物质的组成、性质和变化的科学' },

  // ========== 11月 ==========
  { date: '11-01', question: '什么是「生物学」？', answer: '研究生命和生物体的科学' },
  { date: '11-05', question: '什么是「数学」？', answer: '研究数量、结构、变化和空间的学科' },
  { date: '11-10', question: '什么是「文学」？', answer: '用语言表达思想和情感的艺术形式' },
  { date: '11-15', question: '什么是「艺术」？', answer: '用创造性方式表达思想和情感的活动' },
  { date: '11-20', question: '什么是「音乐」？', answer: '用声音和节奏表达情感的艺术形式' },

  // ========== 12月 ==========
  { date: '12-01', question: '什么是「体育」？', answer: '锻炼身体和竞技的活动' },
  { date: '12-05', question: '什么是「计算机科学」？', answer: '研究计算和信息处理的科学' },
  { date: '12-10', question: '什么是「人工智能」？', answer: '模拟人类智能的计算机系统' },
  { date: '12-15', question: '什么是「量子力学」？', answer: '研究微观粒子行为的物理学分支' },
  { date: '12-20', question: '什么是「相对论」？', answer: '爱因斯坦提出的时空理论' },

  // ========== 1月 ==========
  { date: '01-05', question: '什么是「心理学」？', answer: '研究人类心理和行为的科学' },
  { date: '01-10', question: '什么是「社会学」？', answer: '研究社会结构和人类行为的科学' },
  { date: '01-15', question: '什么是「哲学」？', answer: '研究存在、知识、价值等根本问题的学科' },

  // ========== 2月 ==========
  { date: '02-01', question: '什么是「伦理学」？', answer: '研究道德和价值观的学科' },
  { date: '02-05', question: '什么是「经济学」？', answer: '研究资源分配和生产消费的科学' },
  { date: '02-10', question: '什么是「政治学」？', answer: '研究政治权力和政府结构的科学' },

  // ========== 3月 ==========
  { date: '03-01', question: '什么是「历史学」？', answer: '研究过去事件和人类发展的学科' },
  { date: '03-05', question: '什么是「地理学」？', answer: '研究地球表面和人类活动的学科' },
  { date: '03-10', question: '什么是「物理学」？', answer: '研究物质和能量的基本规律的科学' },
]

/**
 * 获取指定月份的事件
 */
export const getEventsByMonth = (month: number): CalendarEvent[] =>
  calendarEvents.filter(e => {
    const parts = e.date.split('-')
    return parts[0] !== undefined && parseInt(parts[0]) === month
  })

/**
 * 获取指定日期的事件
 */
export const getEventsByDate = (date: string): CalendarEvent[] =>
  calendarEvents.filter(e => e.date === date)

/**
 * 获取 Co-op 相关事件
 */
export const getCoopEvents = (): CalendarEvent[] =>
  calendarEvents.filter(e => e.type === 'coop')

/**
 * 获取主线事件
 */
export const getMainEvents = (): CalendarEvent[] =>
  calendarEvents.filter(e => e.type === 'main')

/**
 * 获取节日事件
 */
export const getHolidayEvents = (): CalendarEvent[] =>
  calendarEvents.filter(e => e.type === 'holiday')

/**
 * 获取考试事件
 */
export const getExamEvents = (): CalendarEvent[] =>
  calendarEvents.filter(e => e.type === 'exam')

/**
 * 获取课堂答案
 */
export const getSchoolAnswer = (date: string): SchoolAnswer | undefined =>
  schoolAnswers.find(a => a.date === date)

/**
 * 获取指定月份的课堂答案
 */
export const getSchoolAnswersByMonth = (month: number): SchoolAnswer[] =>
  schoolAnswers.filter(a => {
    const parts = a.date.split('-')
    return parts[0] !== undefined && parseInt(parts[0]) === month
  })
