export type CareerLevel = 'A2' | 'B1' | 'B2'
export type CareerSectionId = 'stellenanzeigen' | 'unterlagen' | 'emails'

export interface CareerVocabulary {
  german: string
  chinese: string
  article?: 'der' | 'die' | 'das'
  plural?: string
}
export interface CareerExample { german: string; chinese: string; note?: string }
export interface CareerExercise {
  id: string
  kind: 'choice' | 'write'
  prompt: string
  choices?: string[]
  correctIndex?: number
  accepted?: string[]
  answer: string
  explanation: string
}
export interface CareerLesson {
  id: string
  section: CareerSectionId
  level: CareerLevel
  title: string
  intro: string
  introZh: string
  sampleTitle: string
  sample: CareerExample[]
  groups: { title: string; items: CareerExample[] }[]
  vocabulary: CareerVocabulary[]
  phrases: CareerExample[]
  grammar: { title: string; explanation: string; explanationZh: string; example: string; exampleZh: string }
  dialogue: { speaker: string; german: string; chinese: string }[]
  mistakes: { wrong: string; right: string; explanation: string }[]
  exercises: CareerExercise[]
}

export const careerSections: { id: CareerSectionId; title: string; chinese: string; description: string }[] = [
  { id: 'stellenanzeigen', title: 'Stellenanzeigen verstehen', chinese: '读懂招聘广告', description: '拆解职位名称、职责、资格要求和雇佣条件。' },
  { id: 'unterlagen', title: 'Bewerbungsunterlagen', chinese: '求职材料', description: '组织德国 Lebenslauf，并写出有说服力的求职表达。' },
  { id: 'emails', title: 'Bewerbungs-E-Mails', chinese: '求职邮件', description: '申请职位、补交材料、询问进度并回复 HR。' },
]

export const careerLevels: CareerLevel[] = ['A2', 'B1', 'B2']

export const careerLessons: CareerLesson[] = [
  {
    id: 'stellenanzeigen-a2', section: 'stellenanzeigen', level: 'A2', title: 'Eine Anzeige schnell verstehen',
    intro: '先找到职位名称、日常任务、基本要求和合同信息。注意 „m/w/d“ 表示该职位向所有性别开放。', introZh: '先定位职位、工作内容、基本条件和合同信息。m/w/d 表示职位面向所有性别。',
    sampleTitle: 'Stellenanzeige · Empfangsmitarbeiter/in (m/w/d)',
    sample: [
      { german: 'Wir suchen ab sofort eine Empfangskraft für unser Hotel in Köln.', chinese: '我们现招聘一名酒店前台接待，工作地点在科隆。' },
      { german: 'Zu Ihren Aufgaben gehören der Empfang unserer Gäste und die Bearbeitung von Reservierungen.', chinese: '您的工作包括接待客人和处理预订。' },
      { german: 'Sie sprechen Deutsch auf mindestens B1-Niveau und arbeiten gern im Team.', chinese: '您的德语至少达到 B1，并且乐于团队合作。' },
      { german: 'Wir bieten eine Vollzeitstelle mit unbefristetem Vertrag und 28 Urlaubstagen.', chinese: '我们提供全职岗位、无固定期限合同和 28 天年假。' },
      { german: 'Bitte senden Sie Ihren Lebenslauf bis zum 30. Juni per E-Mail.', chinese: '请于 6 月 30 日前通过电子邮件发送简历。' },
    ],
    groups: [
      { title: 'Aufgaben · 工作职责', items: [{ german: 'Gäste empfangen und Reservierungen bearbeiten', chinese: '接待客人并处理预订' }] },
      { title: 'Anforderungen · 任职要求', items: [{ german: 'Deutschkenntnisse auf B1-Niveau; Teamfähigkeit', chinese: 'B1 德语水平；具备团队合作能力' }] },
      { title: 'Arbeitsbedingungen · 雇佣条件', items: [{ german: 'Vollzeit, unbefristet, 28 Urlaubstage', chinese: '全职、无固定期限、28 天年假' }] },
    ],
    vocabulary: [
      { german: 'die Stelle', chinese: '职位', article: 'die', plural: 'Stellen' }, { german: 'die Aufgabe', chinese: '任务', article: 'die', plural: 'Aufgaben' },
      { german: 'die Anforderung', chinese: '要求', article: 'die', plural: 'Anforderungen' }, { german: 'der Arbeitsvertrag', chinese: '劳动合同', article: 'der', plural: 'Arbeitsverträge' },
    ],
    phrases: [
      { german: 'Zu Ihren Aufgaben gehören …', chinese: '您的工作职责包括……', note: '后面常接复数名词。' },
      { german: 'Wir bieten eine Vollzeitstelle.', chinese: '我们提供一个全职职位。', note: 'bieten = 提供。' },
    ],
    grammar: { title: 'gehören zu + Dativ', explanation: '„Zu etwas gehören“ beschreibt, was Teil eines Aufgabenbereichs ist. Die Präposition „zu“ verlangt den Dativ.', explanationZh: '„gehören zu“ 用来说明某事属于某个范围；介词 zu 后面使用第三格。', example: 'Zu Ihren Aufgaben gehören die Gästebetreuung und die Reservierung.', exampleZh: '您的职责包括接待客人和处理预订。' },
    dialogue: [
      { speaker: 'Bewerberin', german: 'Ist die Stelle in Vollzeit?', chinese: '这个职位是全职吗？' },
      { speaker: 'Personalabteilung', german: 'Ja. Die Arbeitszeit beträgt 40 Stunden pro Woche.', chinese: '是的，每周工作 40 小时。' },
      { speaker: 'Bewerberin', german: 'Welche Deutschkenntnisse werden erwartet?', chinese: '职位要求什么德语水平？' },
      { speaker: 'Personalabteilung', german: 'Mindestens B1. Bitte senden Sie Ihren Lebenslauf bis Ende Juni.', chinese: '至少 B1。请在六月底前发送您的简历。' },
    ],
    mistakes: [{ wrong: 'Ich suche für eine Stelle.', right: 'Ich suche eine Stelle.', explanation: 'suchen 的直接宾语不需要介词 für。' }],
    exercises: [
      { id: 'stellenanzeigen-a2-ex1', kind: 'choice', prompt: '„Unbefristet“ bedeutet … · „无固定期限“是什么意思？', choices: ['Der Vertrag hat kein festgelegtes Enddatum.','Die Stelle dauert nur einen Monat.','Die Arbeitszeit ist immer flexibel.'], correctIndex: 0, answer: 'Der Vertrag hat kein festgelegtes Enddatum.', explanation: 'unbefristet = 没有预先确定的结束日期。' },
      { id: 'stellenanzeigen-a2-ex2', kind: 'write', prompt: '用德语写出广告中的最低德语要求。', accepted: ['Deutschkenntnisse auf mindestens B1-Niveau','Mindestens B1'], answer: 'Deutschkenntnisse auf mindestens B1-Niveau.', explanation: '广告写道：„Sie sprechen Deutsch auf mindestens B1-Niveau.“' },
    ],
  },
  {
    id: 'stellenanzeigen-b1', section: 'stellenanzeigen', level: 'B1', title: 'Profil und Anforderungen abgleichen',
    intro: '区分必须条件与加分条件，再把自己的经历和广告中的要求对应起来。', introZh: '区分硬性要求与优先条件，并把自己的经验和招聘要求逐项对应。',
    sampleTitle: 'Stellenanzeige · Mitarbeiter/in Kundenservice (m/w/d)',
    sample: [
      { german: 'Für unseren Kundenservice suchen wir eine engagierte Verstärkung am Standort Leipzig.', chinese: '我们正在莱比锡为客户服务团队招聘一位积极的成员。' },
      { german: 'Sie beantworten Kundenanfragen telefonisch und schriftlich und dokumentieren die Lösungen im CRM-System.', chinese: '您通过电话和书面方式回复客户咨询，并在 CRM 系统中记录解决方案。' },
      { german: 'Vorausgesetzt werden eine abgeschlossene kaufmännische Ausbildung oder vergleichbare Berufserfahrung sowie sehr gute Deutschkenntnisse.', chinese: '必备条件包括完成商业类职业培训或拥有同等工作经验，以及优秀的德语能力。' },
      { german: 'Erfahrung mit Salesforce ist von Vorteil, aber keine Voraussetzung.', chinese: '有 Salesforce 经验更佳，但不是必备条件。' },
      { german: 'Die Stelle ist zunächst auf zwei Jahre befristet; mobiles Arbeiten ist an zwei Tagen pro Woche möglich.', chinese: '职位初始合同期限为两年；每周可有两天远程办公。' },
    ],
    groups: [
      { title: 'Aufgaben · 工作职责', items: [{ german: 'Anfragen beantworten und Lösungen im CRM dokumentieren', chinese: '回复客户咨询，并在 CRM 中记录解决方案' }] },
      { title: 'Muss-Kriterien · 必备条件', items: [{ german: 'Kaufmännische Ausbildung oder vergleichbare Berufserfahrung', chinese: '商业类职业培训或同等工作经验' }] },
      { title: 'Kann-Kriterien · 加分条件', items: [{ german: 'Salesforce-Erfahrung ist von Vorteil, aber keine Voraussetzung.', chinese: 'Salesforce 经验更佳，但并非必需。' }] },
      { title: 'Arbeitsbedingungen · 雇佣条件', items: [{ german: 'Zunächst zwei Jahre befristet; mobiles Arbeiten an zwei Tagen', chinese: '初始两年固定期限；每周两天远程办公' }] },
    ],
    vocabulary: [
      { german: 'die Berufserfahrung', chinese: '工作经验', article: 'die', plural: 'Berufserfahrungen' }, { german: 'die Voraussetzung', chinese: '必要条件', article: 'die', plural: 'Voraussetzungen' },
      { german: 'der Vorteil', chinese: '优势', article: 'der', plural: 'Vorteile' }, { german: 'die Befristung', chinese: '固定期限', article: 'die', plural: 'Befristungen' },
    ],
    phrases: [
      { german: 'Vorausgesetzt werden …', chinese: '必要条件包括……', note: '常用于介绍必备资历。' },
      { german: 'Erfahrung mit … ist von Vorteil.', chinese: '有……经验更佳。', note: '通常表示优先条件，而非硬性要求。' },
      { german: 'Die Stelle ist zunächst auf zwei Jahre befristet.', chinese: '该职位初始为两年固定期限。', note: 'befristet 描述合同期限。' },
    ],
    grammar: { title: 'Passiv in Stellenanzeigen', explanation: 'Das Passiv stellt die Anforderung in den Mittelpunkt. Die handelnde Person ist oft unwichtig oder wird nicht genannt.', explanationZh: '招聘广告常用被动态突出职位要求，而不强调提出要求的人。werden + Partizip II 构成现在时被动态。', example: 'Sehr gute Deutschkenntnisse werden vorausgesetzt.', exampleZh: '职位要求具备优秀的德语能力。' },
    dialogue: [
      { speaker: 'Bewerber', german: 'Ist die Erfahrung mit Salesforce zwingend erforderlich?', chinese: 'Salesforce 经验是硬性要求吗？' },
      { speaker: 'Recruiterin', german: 'Nein, sie ist von Vorteil, aber keine Voraussetzung.', chinese: '不是，具备这项经验更佳，但并非必需。' },
      { speaker: 'Bewerber', german: 'Ich habe ein ähnliches CRM-System verwendet. Ist das vergleichbar?', chinese: '我使用过类似的 CRM 系统。这算相关经验吗？' },
      { speaker: 'Recruiterin', german: 'Ja, beschreiben Sie diese Erfahrung bitte in Ihrer Bewerbung.', chinese: '算，请在申请材料中介绍这段经验。' },
    ],
    mistakes: [{ wrong: 'Salesforce ist von Vorteil erforderlich.', right: 'Salesforce-Kenntnisse sind von Vorteil.', explanation: 'von Vorteil 表示加分项；erforderlich 表示必需，两者含义不同。' }],
    exercises: [
      { id: 'stellenanzeigen-b1-ex1', kind: 'choice', prompt: 'Welche Aussage ist richtig? · 哪项正确？', choices: ['Salesforce ist eine Voraussetzung.','Salesforce ist ein Vorteil, aber nicht zwingend.','CRM-Erfahrung ist ausgeschlossen.'], correctIndex: 1, answer: 'Salesforce ist ein Vorteil, aber nicht zwingend.', explanation: '广告明确写了 „von Vorteil, aber keine Voraussetzung“。' },
      { id: 'stellenanzeigen-b1-ex2', kind: 'write', prompt: '用被动态改写：„Der Arbeitgeber setzt gute Deutschkenntnisse voraus.“', accepted: ['Gute Deutschkenntnisse werden vorausgesetzt.'], answer: 'Gute Deutschkenntnisse werden vorausgesetzt.', explanation: 'werden + vorausgesetzt 构成被动态；重点落在德语要求上。' },
    ],
  },
  {
    id: 'stellenanzeigen-b2', section: 'stellenanzeigen', level: 'B2', title: 'Zwischen den Zeilen lesen',
    intro: '解读委婉措辞、隐含期望和实际工作条件，判断广告是否适合自己。', introZh: '理解委婉表达、隐含期待和实际工作条件，评估岗位与自身情况的匹配度。',
    sampleTitle: 'Stellenanzeige · Projektkoordinator/in (m/w/d)',
    sample: [
      { german: 'Sie behalten auch dann den Überblick, wenn mehrere Projekte parallel laufen.', chinese: '即使多个项目同时进行，您也能把握全局。' },
      { german: 'Neben einer strukturierten Arbeitsweise setzen wir ein souveränes Auftreten gegenüber externen Partnern voraus.', chinese: '除有条理的工作方式外，我们也要求您能够从容地与外部合作方沟通。' },
      { german: 'Idealerweise bringen Sie Erfahrung in der Steuerung bereichsübergreifender Vorhaben mit.', chinese: '理想情况下，您有协调跨部门项目的经验。' },
      { german: 'Die Position ist unbefristet. Reisebereitschaft innerhalb Deutschlands wird gelegentlich vorausgesetzt.', chinese: '该职位为无固定期限。职位偶尔要求能够在德国境内出差。' },
      { german: 'Bitte nennen Sie Ihre Gehaltsvorstellung und den frühestmöglichen Eintrittstermin.', chinese: '请注明您的薪资期望和最早入职日期。' },
    ],
    groups: [
      { title: 'Aufgaben · 工作职责', items: [{ german: 'Mehrere Projekte parallel koordinieren und externe Partner abstimmen', chinese: '并行协调多个项目，并与外部合作方沟通' }] },
      { title: 'Anforderungen · 任职要求', items: [{ german: 'Strukturiertes Arbeiten, souveränes Auftreten, gelegentliche Reisebereitschaft', chinese: '有条理地工作、沟通从容、偶尔能够出差' }] },
      { title: 'Zusatzangaben · 申请信息', items: [{ german: 'Gehaltsvorstellung und frühestmöglicher Eintrittstermin', chinese: '薪资期望和最早入职日期' }] },
    ],
    vocabulary: [
      { german: 'die Gehaltsvorstellung', chinese: '薪资期望', article: 'die', plural: 'Gehaltsvorstellungen' }, { german: 'der Eintrittstermin', chinese: '入职日期', article: 'der', plural: 'Eintrittstermine' },
      { german: 'die Reisebereitschaft', chinese: '出差意愿', article: 'die', plural: 'Reisebereitschaften' }, { german: 'das Auftreten', chinese: '举止；表现', article: 'das', plural: 'Auftretens' },
    ],
    phrases: [
      { german: 'Idealerweise bringen Sie … mit.', chinese: '理想情况下，您具备……', note: '通常描述期待中的优势。' },
      { german: 'Bitte nennen Sie Ihre Gehaltsvorstellung.', chinese: '请注明您的薪资期望。', note: '提交前应准备合理的范围或金额。' },
      { german: 'den frühestmöglichen Eintrittstermin', chinese: '最早可入职日期', note: '回答时可说明 Kündigungsfrist（离职通知期）。' },
    ],
    grammar: { title: 'Konjunktiv II für höfliche Angaben', explanation: 'Mit „würde“ und dem Infinitiv formulieren Sie Erwartungen oder Verfügbarkeiten zurückhaltend und professionell.', explanationZh: '使用 würde + 动词原形，可以委婉、专业地表达期望或可入职时间。', example: 'Meine Gehaltsvorstellung würde ich gern im persönlichen Gespräch erläutern.', exampleZh: '我希望在面谈中进一步说明薪资期望。' },
    dialogue: [
      { speaker: 'Bewerberin', german: 'Was bedeutet „gelegentliche Reisebereitschaft“ in der Praxis?', chinese: '“偶尔能够出差”在实际工作中是什么意思？' },
      { speaker: 'Recruiter', german: 'In der Regel sind es ein bis zwei Dienstreisen pro Quartal.', chinese: '通常每季度出差一到两次。' },
      { speaker: 'Bewerberin', german: 'Danke. Meine Gehaltsvorstellung würde ich gern im Gespräch erläutern.', chinese: '谢谢。我希望在面谈中说明薪资期望。' },
      { speaker: 'Recruiter', german: 'Gern. Bitte geben Sie außerdem Ihren frühestmöglichen Eintrittstermin an.', chinese: '好的。也请注明您最早的入职日期。' },
    ],
    mistakes: [{ wrong: 'Ich kann ab sofort anfangen, aber meine Kündigungsfrist ist drei Monate.', right: 'Ich kann nach Ablauf meiner dreimonatigen Kündigungsfrist anfangen.', explanation: '说明 Kündigungsfrist 时要把“立即入职”和“通知期”关系表达清楚。' }],
    exercises: [
      { id: 'stellenanzeigen-b2-ex1', kind: 'choice', prompt: '„Idealerweise bringen Sie Erfahrung mit“ bedeutet …', choices: ['Die Erfahrung ist unbedingt erforderlich.','Die Erfahrung ist erwünscht, aber möglicherweise kein Muss.','Die Stelle ist nur befristet.'], correctIndex: 1, answer: 'Die Erfahrung ist erwünscht, aber möglicherweise kein Muss.', explanation: 'Idealerweise kennzeichnet meist ein Wunschprofil; prüfen Sie weitere Muss-Kriterien.' },
      { id: 'stellenanzeigen-b2-ex2', kind: 'write', prompt: '专业地说明你想在面谈中讨论薪资。', accepted: ['Meine Gehaltsvorstellung würde ich gern im persönlichen Gespräch erläutern.'], answer: 'Meine Gehaltsvorstellung würde ich gern im persönlichen Gespräch erläutern.', explanation: 'würde ich gern + Infinitiv 是礼貌、克制的表达方式。' },
    ],
  },
  {
    id: 'unterlagen-a2', section: 'unterlagen', level: 'A2', title: 'Den Lebenslauf klar strukturieren',
    intro: '德国 Lebenslauf 通常按时间倒序列出经历，包含联系方式、工作经历、教育和语言能力。', introZh: '德国简历通常按时间倒序列出经历，并包含联系方式、工作经验、教育背景和语言能力。',
    sampleTitle: 'Lebenslauf · Kurzprofil und Berufserfahrung',
    sample: [
      { german: 'Berufserfahrung', chinese: '工作经验' }, { german: '03/2022–heute · Servicekraft, Hotel am Park, Wien', chinese: '2022 年 3 月至今 · 服务人员，维也纳公园酒店' },
      { german: 'Gäste begrüßen und beim Check-in unterstützen', chinese: '接待客人并协助办理入住' }, { german: 'Reservierungen prüfen und Anfragen per E-Mail beantworten', chinese: '核对预订并通过邮件回复咨询' },
      { german: 'Ausbildung', chinese: '职业培训/教育经历' }, { german: '09/2019–06/2021 · Ausbildung im Hotelmanagement, Wien', chinese: '2019 年 9 月至 2021 年 6 月 · 酒店管理职业培训，维也纳' },
    ],
    groups: [
      { title: 'Typische Abschnitte · 常见栏目', items: [{ german: 'Persönliche Daten · Berufserfahrung · Ausbildung · Sprachkenntnisse', chinese: '个人信息 · 工作经验 · 教育/培训 · 语言能力' }] },
      { title: 'Berufserfahrung · 工作经验', items: [{ german: 'Zeitraum · Position · Arbeitgeber · zwei bis vier Aufgaben', chinese: '时间 · 职位 · 雇主 · 两到四条工作职责' }] },
    ],
    vocabulary: [
      { german: 'der Lebenslauf', chinese: '简历', article: 'der', plural: 'Lebensläufe' }, { german: 'die Berufserfahrung', chinese: '工作经验', article: 'die', plural: 'Berufserfahrungen' },
      { german: 'die Ausbildung', chinese: '职业培训；教育', article: 'die', plural: 'Ausbildungen' }, { german: 'die Sprachkenntnis', chinese: '语言能力', article: 'die', plural: 'Sprachkenntnisse' },
    ],
    phrases: [
      { german: 'Gäste begrüßen und beim Check-in unterstützen', chinese: '接待客人并协助办理入住', note: '简历中常用动词原形列出职责。' },
      { german: 'Anfragen per E-Mail beantworten', chinese: '通过邮件回复咨询', note: '写清楚对象、任务和渠道。' },
    ],
    grammar: { title: 'Stichpunkte mit Infinitiven', explanation: 'In Lebensläufen können Aufgaben knapp mit Infinitiven oder nominalen Ausdrücken aufgelistet werden. Einheitlichkeit ist wichtig.', explanationZh: '简历职责可以用动词原形短语或名词短语列点；同一份简历要保持格式一致。', example: 'Kundinnen und Kunden beraten; Bestellungen bearbeiten.', exampleZh: '为客户提供咨询；处理订单。' },
    dialogue: [
      { speaker: 'Bewerber', german: 'Soll ich meine Berufserfahrung chronologisch oder rückwärts auflisten?', chinese: '工作经历按正序还是倒序排列？' },
      { speaker: 'Beraterin', german: 'In Deutschland ist die umgekehrt chronologische Reihenfolge üblich.', chinese: '在德国通常按倒序排列。' },
      { speaker: 'Bewerber', german: 'Wie viele Aufgaben soll ich pro Stelle nennen?', chinese: '每个职位应写几项职责？' },
      { speaker: 'Beraterin', german: 'Wählen Sie zwei bis vier passende Aufgaben aus.', chinese: '选择两到四项相关职责即可。' },
    ],
    mistakes: [{ wrong: '2021 bis heute: Ich arbeite im Hotel.', right: '03/2021–heute · Servicekraft, Hotel am Park', explanation: '简历条目应简洁，并包含时间、职位和雇主。' }],
    exercises: [
      { id: 'unterlagen-a2-ex1', kind: 'choice', prompt: 'Was gehört typischerweise in den Lebenslauf?', choices: ['Berufserfahrung und Ausbildung','Nur ein langes Motivationsschreiben','Die privaten Passwörter'], correctIndex: 0, answer: 'Berufserfahrung und Ausbildung', explanation: '工作经历和教育/培训经历是简历的常见栏目。' },
      { id: 'unterlagen-a2-ex2', kind: 'write', prompt: '把“通过邮件回复客户咨询”写成简历职责短语。', accepted: ['Kundenanfragen per E-Mail beantworten','Anfragen per E-Mail beantworten'], answer: 'Kundenanfragen per E-Mail beantworten.', explanation: '用简洁动词短语描述职责。' },
    ],
  },
  {
    id: 'unterlagen-b1', section: 'unterlagen', level: 'B1', title: 'Erfolge und Anschreiben formulieren',
    intro: '用具体动词和可核实的成果描述经验；在 Anschreiben 中将自身经历与招聘要求联系起来。', introZh: '用具体动词和可验证成果介绍经验，并在求职信中连接个人经历与岗位要求。',
    sampleTitle: 'Berufserfahrung · Sachbearbeitung',
    sample: [
      { german: 'Bearbeitung von durchschnittlich 35 Kundenanfragen pro Tag', chinese: '平均每天处理 35 条客户咨询' },
      { german: 'Pflege der Kundendaten im CRM-System und Abstimmung mit dem Vertrieb', chinese: '在 CRM 系统中维护客户数据并与销售团队协调' },
      { german: 'Durch die Überarbeitung einer Vorlage sank die Bearbeitungszeit um 15 Prozent.', chinese: '通过改进模板，处理时间减少了 15%。' },
      { german: 'Anschreiben: „Ihre Anforderung an eine strukturierte Arbeitsweise passt zu meiner bisherigen Tätigkeit.“', chinese: '求职信：“贵方对有条理工作方式的要求与我以往的工作相符。”' },
    ],
    groups: [
      { title: 'Lebenslauf · 简历', items: [{ german: 'Tätigkeit + Umfang oder Ergebnis + verwendetes Werkzeug', chinese: '工作内容 + 规模或成果 + 使用的工具' }] },
      { title: 'Anschreiben · 求职信', items: [{ german: 'Bezug zur Stelle · passendes Beispiel · Motivation für genau dieses Unternehmen', chinese: '对应职位 · 相关例子 · 申请该公司的动机' }] },
    ],
    vocabulary: [
      { german: 'die Tätigkeit', chinese: '工作内容；职责', article: 'die', plural: 'Tätigkeiten' }, { german: 'das Ergebnis', chinese: '成果', article: 'das', plural: 'Ergebnisse' },
      { german: 'das Anschreiben', chinese: '求职信', article: 'das', plural: 'Anschreiben' }, { german: 'die Vorlage', chinese: '模板', article: 'die', plural: 'Vorlagen' },
    ],
    phrases: [
      { german: 'In meiner bisherigen Tätigkeit habe ich …', chinese: '在以往的工作中，我……', note: '引出相关经验。' },
      { german: 'Dabei konnte ich … um 15 Prozent verbessern.', chinese: '在此过程中，我将……改善了 15%。', note: '用量化结果说明贡献。' },
      { german: 'Ihre Anforderung an … passt zu meiner Erfahrung mit …', chinese: '贵方对……的要求与我在……方面的经验相符。', note: '把岗位要求与具体经历连接起来。' },
    ],
    grammar: { title: 'Nebensätze mit „indem“', explanation: '„Indem“ erklärt, mit welcher Methode ein Ergebnis erreicht wurde. Im Nebensatz steht das Verb am Ende.', explanationZh: 'indem 表示“通过……方式”，用来说明如何取得成果；从句动词放在句末。', example: 'Ich verkürzte die Bearbeitungszeit, indem ich eine neue Vorlage entwickelte.', exampleZh: '我通过开发新模板缩短了处理时间。' },
    dialogue: [
      { speaker: 'Bewerberin', german: 'Wie kann ich meine Arbeitserfahrung konkreter beschreiben?', chinese: '怎样才能更具体地描述工作经验？' },
      { speaker: 'Coach', german: 'Nennen Sie eine Aufgabe, den Umfang und ein Ergebnis.', chinese: '说明一项任务、工作规模和一项成果。' },
      { speaker: 'Bewerberin', german: 'Ich bearbeitete täglich etwa 35 Anfragen und entwickelte eine neue Vorlage.', chinese: '我每天处理约 35 条咨询，并开发了一个新模板。' },
      { speaker: 'Coach', german: 'Ergänzen Sie noch, was sich dadurch verbessert hat.', chinese: '再补充说明这带来了什么改善。' },
    ],
    mistakes: [{ wrong: 'Ich war für viele Sachen zuständig.', right: 'Ich bearbeitete täglich etwa 35 Kundenanfragen.', explanation: '避免笼统表达；具体任务和数量更能说明经验。' }],
    exercises: [
      { id: 'unterlagen-b1-ex1', kind: 'choice', prompt: 'Welche Beschreibung ist am aussagekräftigsten?', choices: ['Ich war für viele Sachen zuständig.','Ich bearbeitete täglich etwa 35 Kundenanfragen im CRM-System.','Ich bin motiviert und nett.'], correctIndex: 1, answer: 'Ich bearbeitete täglich etwa 35 Kundenanfragen im CRM-System.', explanation: '具体的任务、数量和工具比泛泛的形容词更有说服力。' },
      { id: 'unterlagen-b1-ex2', kind: 'write', prompt: '用 indem 表达“我通过改进模板缩短了处理时间”。', accepted: ['Ich verkürzte die Bearbeitungszeit, indem ich die Vorlage verbesserte.','Ich habe die Bearbeitungszeit verkürzt, indem ich die Vorlage verbessert habe.'], answer: 'Ich verkürzte die Bearbeitungszeit, indem ich die Vorlage verbesserte.', explanation: 'indem 从句中的变位动词放在句末。' },
    ],
  },
  {
    id: 'unterlagen-b2', section: 'unterlagen', level: 'B2', title: 'Das Profil gezielt zuschneiden',
    intro: '根据目标职位调整个人简介、成果和 Anschreiben；只突出真实、相关且能在面谈中解释的内容。', introZh: '按目标职位调整个人简介、成果和求职信；只突出真实、相关且能在面谈中说明的内容。',
    sampleTitle: 'Kurzprofil und Anschreiben · Projektkoordination',
    sample: [
      { german: 'Projektkoordinatorin mit fünf Jahren Erfahrung in der Steuerung internationaler Digitalprojekte.', chinese: '拥有五年国际数字化项目协调经验的项目协调员。' },
      { german: 'Verbindet strukturierte Planung mit sicherer Kommunikation an der Schnittstelle zwischen Technik und Fachbereichen.', chinese: '兼具系统化规划能力，并能在技术团队与业务部门之间有效沟通。' },
      { german: 'Anschreiben: „Besonders reizt mich, dass Sie die Einführung Ihrer Plattform europaweit ausrollen.“', chinese: '求职信：“贵公司将在欧洲范围推广平台，这一点尤其吸引我。”' },
      { german: '„Die von Ihnen beschriebene Schnittstellenfunktion entspricht meiner bisherigen Verantwortung.“', chinese: '“贵方描述的跨部门协调职责与我以往承担的责任相符。”' },
    ],
    groups: [
      { title: 'Kurzprofil · 个人简介', items: [{ german: 'Berufsfeld + relevante Erfahrung + fachliche Stärke + konkreter Mehrwert', chinese: '职业领域 + 相关经验 + 专业优势 + 可带来的价值' }] },
      { title: 'Anschreiben · 求职信', items: [{ german: 'Unternehmensbezug statt austauschbarer Standardmotivation', chinese: '联系公司具体业务，避免千篇一律的动机陈述' }] },
      { title: 'Qualitätssicherung · 质量检查', items: [{ german: 'Belege, Zahlen und Bezeichnungen auf Konsistenz prüfen', chinese: '检查证明、数字和职位名称是否前后一致' }] },
    ],
    vocabulary: [
      { german: 'das Kurzprofil', chinese: '个人简介', article: 'das', plural: 'Kurzprofile' }, { german: 'die Schnittstelle', chinese: '接口；跨部门协作点', article: 'die', plural: 'Schnittstellen' },
      { german: 'der Mehrwert', chinese: '附加价值', article: 'der', plural: 'Mehrwerte' }, { german: 'die Angabe', chinese: '信息；说明', article: 'die', plural: 'Angaben' },
    ],
    phrases: [
      { german: 'Besonders reizt mich, dass …', chinese: '……尤其吸引我。', note: '应具体说明公司的项目、产品或工作方式。' },
      { german: 'Die von Ihnen beschriebene Aufgabe entspricht …', chinese: '贵方描述的职责与……相符。', note: 'von Ihnen beschriebene 是被动态分词作定语。' },
      { german: 'Damit kann ich einen konkreten Beitrag zu … leisten.', chinese: '凭借这一点，我能够为……作出具体贡献。', note: '说明经验如何服务于岗位目标。' },
    ],
    grammar: { title: 'Partizipialattribute im Anschreiben', explanation: 'Partizipien können vor einem Nomen stehen und Informationen knapp bündeln. Achten Sie auf die passende Endung.', explanationZh: '分词可作名词前的定语，使表达更紧凑；注意形容词词尾变化。', example: 'Die von Ihnen beschriebene Schnittstellenfunktion entspricht meiner Erfahrung.', exampleZh: '贵方描述的跨部门协调职责与我的经验相符。' },
    dialogue: [
      { speaker: 'Bewerber', german: 'Wie vermeide ich ein allgemeines Anschreiben?', chinese: '怎样避免求职信写得过于笼统？' },
      { speaker: 'Coach', german: 'Beziehen Sie sich auf ein konkretes Vorhaben oder eine Aufgabe aus der Anzeige.', chinese: '联系招聘广告中的具体项目或工作职责。' },
      { speaker: 'Bewerber', german: 'Kann ich mein Kurzprofil für jede Bewerbung leicht anpassen?', chinese: '我可以为每份申请稍微调整个人简介吗？' },
      { speaker: 'Coach', german: 'Ja, solange alle Angaben zutreffen und Sie sie im Gespräch belegen können.', chinese: '可以，但所有内容都必须真实，并且能在面谈中举证说明。' },
    ],
    mistakes: [{ wrong: 'Ich bin der perfekte Kandidat und kann alles.', right: 'Meine Erfahrung in der Projektsteuerung passt zu den beschriebenen Aufgaben.', explanation: '避免夸大和空泛断言；用相关经验支持自我描述。' }],
    exercises: [
      { id: 'unterlagen-b2-ex1', kind: 'choice', prompt: 'Welche Motivation ist am besten auf das Unternehmen zugeschnitten?', choices: ['Ich brauche dringend einen Job.','Besonders reizt mich Ihr geplanter Ausbau der Plattform in Europa.','Ihr Unternehmen ist sehr gut.'], correctIndex: 1, answer: 'Besonders reizt mich Ihr geplanter Ausbau der Plattform in Europa.', explanation: '具体提及公司项目，显示你理解岗位和企业背景。' },
      { id: 'unterlagen-b2-ex2', kind: 'write', prompt: '完成句子：Die von Ihnen beschriebene Funktion entspricht …（我的经验）', accepted: ['Die von Ihnen beschriebene Funktion entspricht meiner Erfahrung.','meiner Erfahrung'], answer: 'Die von Ihnen beschriebene Funktion entspricht meiner Erfahrung.', explanation: 'entsprechen 要求第三格：meiner Erfahrung。' },
    ],
  },
  {
    id: 'emails-a2', section: 'emails', level: 'A2', title: 'Eine Bewerbung per E-Mail senden',
    intro: '用清楚的主题、正式称呼、简短正文和礼貌结尾发送初次申请。附件文件名应易于识别。', introZh: '用清晰主题、正式称呼、简短正文和礼貌结尾发送初次申请；附件名称要清楚。',
    sampleTitle: 'E-Mail · Erste Bewerbung',
    sample: [
      { german: 'Betreff: Bewerbung als Empfangsmitarbeiterin – Anna Chen', chinese: '主题：申请前台接待职位——Anna Chen' },
      { german: 'Sehr geehrte Frau Müller,', chinese: '尊敬的 Müller 女士：' },
      { german: 'hiermit bewerbe ich mich auf Ihre Stelle als Empfangsmitarbeiterin.', chinese: '我谨此申请贵公司前台接待职位。' },
      { german: 'Meinen Lebenslauf und mein Anschreiben finden Sie im Anhang.', chinese: '附件中有我的简历和求职信。' },
      { german: 'Über eine Rückmeldung freue ich mich.', chinese: '期待收到您的回复。' },
      { german: 'Mit freundlichen Grüßen\nAnna Chen', chinese: '此致\nAnna Chen' },
    ],
    groups: [
      { title: 'Aufbau · 邮件结构', items: [{ german: 'Betreff · Anrede · Anlass · Anlagen · Grußformel', chinese: '主题 · 称呼 · 写信目的 · 附件 · 结尾敬语' }] },
      { title: 'Anlagen · 附件', items: [{ german: 'Lebenslauf_Anna_Chen.pdf · Anschreiben_Anna_Chen.pdf', chinese: '简历_姓名.pdf · 求职信_姓名.pdf' }] },
    ],
    vocabulary: [
      { german: 'die Bewerbung', chinese: '求职申请', article: 'die', plural: 'Bewerbungen' }, { german: 'der Anhang', chinese: '附件', article: 'der', plural: 'Anhänge' },
      { german: 'die Rückmeldung', chinese: '回复；反馈', article: 'die', plural: 'Rückmeldungen' }, { german: 'die Betreffzeile', chinese: '邮件主题行', article: 'die', plural: 'Betreffzeilen' },
    ],
    phrases: [
      { german: 'Hiermit bewerbe ich mich auf Ihre Stelle als …', chinese: '我谨此申请贵公司的……职位。', note: '正式、直接地说明申请目的。' },
      { german: 'Die Unterlagen finden Sie im Anhang.', chinese: '附件中有相关材料。', note: '发送前确认附件已添加。' },
      { german: 'Über eine Rückmeldung freue ich mich.', chinese: '期待收到您的回复。', note: '礼貌而简短的结束语。' },
    ],
    grammar: { title: 'Formelle Anrede und Sie-Form', explanation: 'In formellen E-Mails werden „Sie“, „Ihnen“ und „Ihre“ großgeschrieben. Nach der Anrede folgt ein Komma; der nächste Satz beginnt kleingeschrieben.', explanationZh: '正式邮件中的 Sie、Ihnen、Ihre 要大写。称呼后使用逗号，正文下一行通常以小写开头（若语法允许）。', example: 'Sehr geehrte Frau Müller,\nhiermit bewerbe ich mich …', exampleZh: '尊敬的 Müller 女士：\n我谨此申请……' },
    dialogue: [
      { speaker: 'Bewerberin', german: 'Soll ich alle Unterlagen in einer Datei senden?', chinese: '我应该把所有材料放进一个文件吗？' },
      { speaker: 'HR', german: 'Bitte senden Sie Lebenslauf und Anschreiben als PDF-Dateien.', chinese: '请以 PDF 文件发送简历和求职信。' },
      { speaker: 'Bewerberin', german: 'Vielen Dank. Ich sende die Bewerbung heute per E-Mail.', chinese: '谢谢。我今天通过邮件发送申请。' },
      { speaker: 'HR', german: 'Gern. Bitte achten Sie auf einen aussagekräftigen Betreff.', chinese: '好的。请使用清楚明确的邮件主题。' },
    ],
    mistakes: [{ wrong: 'Hallo Müller, hier ist meine Bewerbung!!!', right: 'Sehr geehrte Frau Müller, hiermit bewerbe ich mich …', explanation: '首次联系应使用正式称呼，并避免感叹号和口语表达。' }],
    exercises: [
      { id: 'emails-a2-ex1', kind: 'choice', prompt: 'Welche Betreffzeile ist am klarsten?', choices: ['Hallo','Bewerbung','Bewerbung als Empfangsmitarbeiterin – Anna Chen'], correctIndex: 2, answer: 'Bewerbung als Empfangsmitarbeiterin – Anna Chen', explanation: '主题应包含申请类型、职位和姓名。' },
      { id: 'emails-a2-ex2', kind: 'write', prompt: '写一句正式邮件，说明简历在附件中。', accepted: ['Meinen Lebenslauf finden Sie im Anhang.','Den Lebenslauf finden Sie im Anhang.'], answer: 'Meinen Lebenslauf finden Sie im Anhang.', explanation: 'im Anhang 是“在附件中”的常见写法。' },
    ],
  },
  {
    id: 'emails-b1', section: 'emails', level: 'B1', title: 'Unterlagen nachreichen und nachfragen',
    intro: '按 HR 要求补交材料；若等待时间较长，可礼貌询问申请进度并提及职位和申请日期。', introZh: '按 HR 要求补交材料；如果等待较久，可礼貌询问进度，并注明职位和申请日期。',
    sampleTitle: 'E-Mail · Nachgereichte Unterlagen und Statusanfrage',
    sample: [
      { german: 'Betreff: Fehlendes Arbeitszeugnis – Bewerbung als Bürokraft', chinese: '主题：补交工作证明——办公室文员申请' },
      { german: 'Sehr geehrte Frau Schneider, vielen Dank für Ihre Nachricht.', chinese: '尊敬的 Schneider 女士，感谢您的来信。' },
      { german: 'Wie gewünscht sende ich Ihnen mein Arbeitszeugnis im Anhang zu.', chinese: '按照您的要求，我将工作证明作为附件发送给您。' },
      { german: 'Könnten Sie mir bitte bestätigen, ob die Unterlagen nun vollständig sind?', chinese: '您能否确认现在的申请材料是否齐全？' },
      { german: 'Da ich mich am 4. Mai auf die Stelle beworben habe, möchte ich mich außerdem nach dem aktuellen Stand des Auswahlverfahrens erkundigen.', chinese: '我于 5 月 4 日申请该职位，因此也想询问目前的选拔进度。' },
      { german: 'Vielen Dank im Voraus. Mit freundlichen Grüßen\nMin Li', chinese: '提前感谢。此致\nMin Li' },
    ],
    groups: [
      { title: 'Nachreichen · 补交材料', items: [{ german: 'Wie gewünscht sende ich Ihnen … im Anhang zu.', chinese: '按照您的要求，我将……作为附件发送给您。' }] },
      { title: 'Status erfragen · 询问进度', items: [{ german: 'Ich möchte mich nach dem aktuellen Stand des Auswahlverfahrens erkundigen.', chinese: '我想询问目前的选拔进度。' }] },
    ],
    vocabulary: [
      { german: 'das Arbeitszeugnis', chinese: '工作证明/雇主评价', article: 'das', plural: 'Arbeitszeugnisse' }, { german: 'die Auswahl', chinese: '筛选；选拔', article: 'die', plural: 'Auswahlen' },
      { german: 'der Bearbeitungsstand', chinese: '处理进度', article: 'der', plural: 'Bearbeitungsstände' }, { german: 'die Unterlage', chinese: '材料；文件', article: 'die', plural: 'Unterlagen' },
    ],
    phrases: [
      { german: 'Wie gewünscht sende ich Ihnen … zu.', chinese: '按照您的要求，我将……发送给您。', note: '补交文件时说明附件内容。' },
      { german: 'Könnten Sie mir bestätigen, ob …?', chinese: '您能否确认是否……？', note: '礼貌确认材料是否齐全。' },
      { german: 'Ich möchte mich nach dem aktuellen Stand erkundigen.', chinese: '我想询问目前的进度。', note: '可用于礼貌跟进申请状态。' },
    ],
    grammar: { title: 'Indirekte Fragen mit „ob“', explanation: 'Eine Ja-Nein-Frage wird mit „ob“ eingebettet. Im Nebensatz steht das konjugierte Verb am Ende.', explanationZh: '用 ob 将是非问句变为间接问句；从句中的变位动词放在句末。', example: 'Könnten Sie bestätigen, ob meine Unterlagen vollständig sind?', exampleZh: '您能否确认我的材料是否齐全？' },
    dialogue: [
      { speaker: 'Bewerber', german: 'Sie hatten noch mein Arbeitszeugnis angefordert. Ich habe es gerade geschickt.', chinese: '您之前还需要我的工作证明，我刚刚发过去了。' },
      { speaker: 'HR', german: 'Vielen Dank. Ich bestätige Ihnen den Eingang.', chinese: '谢谢，我会向您确认收到。' },
      { speaker: 'Bewerber', german: 'Darf ich fragen, wann ich ungefähr mit einer Rückmeldung rechnen kann?', chinese: '请问我大概什么时候能收到回复？' },
      { speaker: 'HR', german: 'Wir melden uns voraussichtlich bis Ende nächster Woche.', chinese: '我们预计会在下周末前联系您。' },
    ],
    mistakes: [{ wrong: 'Ich frage, ist meine Bewerbung angekommen?', right: 'Könnten Sie mir mitteilen, ob meine Bewerbung angekommen ist?', explanation: '间接问句使用 ob，从句动词放在句末。' }],
    exercises: [
      { id: 'emails-b1-ex1', kind: 'choice', prompt: 'Welche Formulierung fragt höflich nach dem Bewerbungsstand?', choices: ['Warum antworten Sie nicht?','Ich möchte mich nach dem aktuellen Stand des Auswahlverfahrens erkundigen.','Geben Sie mir sofort Bescheid.'], correctIndex: 1, answer: 'Ich möchte mich nach dem aktuellen Stand des Auswahlverfahrens erkundigen.', explanation: '这句话礼貌、清楚，不会显得催促或指责。' },
      { id: 'emails-b1-ex2', kind: 'write', prompt: '用 ob 写间接问题：„Sind meine Unterlagen vollständig?“', accepted: ['Könnten Sie bestätigen, ob meine Unterlagen vollständig sind?','Ich möchte wissen, ob meine Unterlagen vollständig sind.'], answer: 'Könnten Sie bestätigen, ob meine Unterlagen vollständig sind?', explanation: 'ob 从句中，变位动词 sind 放在句末。' },
    ],
  },
  {
    id: 'emails-b2', section: 'emails', level: 'B2', title: 'Auf HR antworten und Termine abstimmen',
    intro: '专业回应 HR 的邀请或追问，确认通话/面谈时间；无法参加时提供明确的替代时段。', introZh: '专业回复 HR 的邀请或追问，确认电话/面谈时间；无法参加时提供明确的替代时段。',
    sampleTitle: 'E-Mail · Rückmeldung und Terminvereinbarung',
    sample: [
      { german: 'Betreff: Ihre Einladung zum Austausch – Projektkoordination', chinese: '主题：关于项目协调职位沟通邀请的回复' },
      { german: 'Sehr geehrte Frau Weber, vielen Dank für Ihre Einladung und Ihr Interesse an meiner Bewerbung.', chinese: '尊敬的 Weber 女士，感谢您的邀请以及对我申请的关注。' },
      { german: 'Den vorgeschlagenen Termin am Dienstag um 10 Uhr kann ich leider nicht wahrnehmen.', chinese: '很遗憾，我无法参加您建议的周二 10 点的会谈。' },
      { german: 'Wäre alternativ Mittwoch zwischen 14 und 16 Uhr oder Donnerstagvormittag für Sie möglich?', chinese: '周三 14 至 16 点，或周四上午，您是否方便？' },
      { german: 'Gern erläutere ich Ihnen im Gespräch meine Erfahrungen in der Projektkoordination.', chinese: '我很乐意在会谈中向您介绍我的项目协调经验。' },
      { german: 'Ich freue mich auf Ihre Rückmeldung. Mit freundlichen Grüßen\nJia Chen', chinese: '期待您的回复。此致\nJia Chen' },
    ],
    groups: [
      { title: 'Antwort auf HR · 回复 HR', items: [{ german: 'Dank · Zu-/Absage · Begründung falls nötig · konkreter Gegenvorschlag', chinese: '致谢 · 接受/婉拒 · 必要时说明原因 · 提供具体替代时间' }] },
      { title: 'Kommunikation abstimmen · 安排沟通', items: [{ german: 'Zeitzone, Dauer, Format (Telefon/Video/vor Ort) und Kontaktperson klären', chinese: '确认时区、时长、形式（电话/视频/现场）和联系人' }] },
    ],
    vocabulary: [
      { german: 'die Einladung', chinese: '邀请', article: 'die', plural: 'Einladungen' }, { german: 'der Terminvorschlag', chinese: '建议时间', article: 'der', plural: 'Terminvorschläge' },
      { german: 'die Rückmeldung', chinese: '回复；反馈', article: 'die', plural: 'Rückmeldungen' }, { german: 'die Verfügbarkeit', chinese: '可用时间；可安排性', article: 'die', plural: 'Verfügbarkeiten' },
    ],
    phrases: [
      { german: 'Den vorgeschlagenen Termin kann ich leider nicht wahrnehmen.', chinese: '很遗憾，我无法参加建议的时间。', note: '婉拒时立即给出替代安排。' },
      { german: 'Wäre alternativ … für Sie möglich?', chinese: '您是否方便改到……？', note: '用第二虚拟式礼貌提出替代时间。' },
      { german: 'Könnten Sie mir noch das Format und die voraussichtliche Dauer mitteilen?', chinese: '您能否告知会谈形式和预计时长？', note: '确认电话、视频或现场及预计时长。' },
    ],
    grammar: { title: 'Konjunktiv II für Gegenvorschläge', explanation: '„Wäre … möglich?“ und „Könnten Sie …?“ machen Terminfragen höflich. Konkrete Zeitfenster erleichtern die Abstimmung.', explanationZh: '使用 Wäre ... möglich? 或 Könnten Sie...? 可礼貌地提出时间安排。提供具体时间段便于双方协调。', example: 'Wäre Mittwoch zwischen 14 und 16 Uhr für Sie möglich?', exampleZh: '周三 14 至 16 点您方便吗？' },
    dialogue: [
      { speaker: 'HR', german: 'Wäre Dienstag um 10 Uhr für ein Videogespräch möglich?', chinese: '周二 10 点参加视频沟通方便吗？' },
      { speaker: 'Bewerberin', german: 'Vielen Dank für die Einladung. Zu dieser Zeit bin ich leider verhindert.', chinese: '感谢邀请。很遗憾我那个时间有安排。' },
      { speaker: 'Bewerberin', german: 'Wäre Mittwoch zwischen 14 und 16 Uhr alternativ möglich?', chinese: '改在周三 14 至 16 点可以吗？' },
      { speaker: 'HR', german: 'Mittwoch um 15 Uhr passt. Das Gespräch dauert etwa 30 Minuten.', chinese: '周三 15 点可以。会谈大约持续 30 分钟。' },
    ],
    mistakes: [{ wrong: 'Dienstag geht nicht. Machen Sie Mittwoch.', right: 'Den vorgeschlagenen Termin kann ich leider nicht wahrnehmen. Wäre Mittwoch möglich?', explanation: '保持礼貌语气，并将拒绝与替代时间一起表达。' }],
    exercises: [
      { id: 'emails-b2-ex1', kind: 'choice', prompt: 'Sie können am vorgeschlagenen Termin nicht. Was ist die beste Antwort?', choices: ['Ich kann nicht.','Den vorgeschlagenen Termin kann ich leider nicht wahrnehmen. Wäre Mittwoch alternativ möglich?','Bitte schicken Sie einen neuen Termin.'], correctIndex: 1, answer: 'Den vorgeschlagenen Termin kann ich leider nicht wahrnehmen. Wäre Mittwoch alternativ möglich?', explanation: '礼貌说明无法参加，并提供具体替代时间。' },
      { id: 'emails-b2-ex2', kind: 'write', prompt: '礼貌询问面谈形式和预计时长。', accepted: ['Könnten Sie mir noch das Format und die voraussichtliche Dauer mitteilen?'], answer: 'Könnten Sie mir noch das Format und die voraussichtliche Dauer mitteilen?', explanation: 'Konjunktiv II „Könnten Sie…?“ 让询问更礼貌。' },
    ],
  },
]
