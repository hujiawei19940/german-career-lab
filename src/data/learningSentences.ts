import type { LearningSentence } from '../types'

export const learningSentences: LearningSentence[] = [
  { id: 's1', german: 'Könnten Sie mir bitte helfen?', chinese: '您能帮我一下吗？', level: 'A1', category: 'Alltag', tags: ['礼貌表达', '日常'], grammar: 'Könnten 是 können 的第二虚拟式，常用于礼貌请求。' },
  { id: 's2', german: 'Ich hätte gern einen Kaffee mit Milch.', chinese: '我想要一杯加牛奶的咖啡。', level: 'A1', category: 'Alltag', tags: ['点餐', '礼貌表达'], grammar: 'hätte gern 表示“想要”，比 möchte 更口语、委婉。' },
  { id: 's3', german: 'Der Zug nach Berlin fährt um halb zehn ab.', chinese: '开往柏林的火车九点半出发。', level: 'A1', category: 'Reisen', tags: ['交通', '时间'], grammar: 'abfahren 是可分动词，前缀 ab 在主句中放在句末。' },
  { id: 's4', german: 'Am Wochenende besuche ich meine Familie.', chinese: '周末我会去看望家人。', level: 'A1', category: 'Alltag', tags: ['周末', '家庭'] },
  { id: 's5', german: 'Seit einem Jahr lerne ich Deutsch.', chinese: '我学德语已经一年了。', level: 'A2', category: 'Selbstlernen', tags: ['学习', '时间'], grammar: '表示持续时间时，seit 后接第三格，动词通常用现在时。' },
  { id: 's6', german: 'Wenn das Wetter schön ist, fahren wir an den See.', chinese: '如果天气好，我们就去湖边。', level: 'A2', category: 'Alltag', tags: ['条件句', '休闲'], grammar: 'wenn 从句中变位动词放在句末。' },
  { id: 's7', german: 'Ich interessiere mich für erneuerbare Energien.', chinese: '我对可再生能源感兴趣。', level: 'A2', category: 'Nachhaltigkeit', tags: ['环保', '兴趣'], grammar: 'sich interessieren für 是固定搭配，für 后接第四格。' },
  { id: 's8', german: 'Könnten Sie mir sagen, wann das Meeting beginnt?', chinese: '您能告诉我会议什么时候开始吗？', level: 'B1', category: 'Beruf', tags: ['职场', '会议'], grammar: '间接问句中，变位动词位于从句末尾。' },
  { id: 's9', german: 'Obwohl ich wenig Erfahrung hatte, bekam ich die Stelle.', chinese: '虽然我的经验不多，我还是得到了这个职位。', level: 'B1', category: 'Bewerbung', tags: ['求职', '让步句'], grammar: 'obwohl 引导让步从句，变位动词放在句末。' },
  { id: 's10', german: 'Das Projekt, an dem wir gerade arbeiten, ist sehr anspruchsvoll.', chinese: '我们目前正在做的这个项目要求很高。', level: 'B2', category: 'Technisches Deutsch', tags: ['项目', '关系从句'], grammar: '介词 an 提前放在关系代词前；arbeiten an 后接第三格。' },
  { id: 's11', german: 'Je klarer die Ziele sind, desto effizienter arbeitet das Team.', chinese: '目标越明确，团队的工作效率就越高。', level: 'B2', category: 'Beruf', tags: ['职场', '比较句'], grammar: 'je … desto … 表示“越……就越……”。' },
  { id: 's12', german: 'Die Ergebnisse zeigen, dass wir den Prozess verbessern können.', chinese: '结果表明，我们可以改进这个流程。', level: 'B1', category: 'Technisches Deutsch', tags: ['报告', '从句'], grammar: 'dass 从句中，变位动词置于句末。' },
]

export const dailySentence = learningSentences[7]
