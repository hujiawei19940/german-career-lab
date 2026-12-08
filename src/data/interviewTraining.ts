export type InterviewLevel = 'A2' | 'B1' | 'B2'
export type InterviewTopicId = 'selbstvorstellung' | 'ausbildung' | 'berufserfahrung' | 'motivation' | 'kompetenzen' | 'staerken' | 'herausforderungen' | 'teamarbeit' | 'ziele' | 'eigene_fragen'

export interface InterviewVocabulary { german: string; chinese: string; article: 'der' | 'die' | 'das'; plural: string }
export interface InterviewPair { german: string; chinese: string }
export interface InterviewExercise { id: string; kind: 'choice' | 'reflection'; prompt: string; choices?: string[]; correctIndex?: number; answer: string; explanation: string }
export interface InterviewLesson {
  id: string; topicId: InterviewTopicId; level: InterviewLevel; topic: string; topicZh: string
  objectives: string[]; vocabulary: InterviewVocabulary[]; expressions: InterviewPair[]
  question: InterviewPair; modelAnswer: InterviewPair
  grammar: { title: string; explanation: string; explanationZh: string; example: string; exampleZh: string }
  mistake: { wrong: string; corrected: string; explanation: string }
  exercises: InterviewExercise[]
}

interface TopicSeed {
  id: InterviewTopicId; title: string; zh: string; focus: string
  vocabulary: InterviewVocabulary[]; expressions: InterviewPair[]
  question: InterviewPair
  answers: Record<InterviewLevel, InterviewPair>
}

export const interviewLevels: InterviewLevel[] = ['A2', 'B1', 'B2']
export const interviewTopics: { id: InterviewTopicId; title: string; chinese: string }[] = [
  { id: 'selbstvorstellung', title: 'Selbstvorstellung', chinese: '自我介绍' },
  { id: 'ausbildung', title: 'Ausbildung und Studium', chinese: '职业培训与学习' },
  { id: 'berufserfahrung', title: 'Berufserfahrung', chinese: '工作经验' },
  { id: 'motivation', title: 'Motivation', chinese: '求职动机' },
  { id: 'kompetenzen', title: 'Fachliche Kompetenzen', chinese: '专业技能' },
  { id: 'staerken', title: 'Stärken und Schwächen', chinese: '优势与待提升之处' },
  { id: 'herausforderungen', title: 'Berufliche Herausforderungen', chinese: '工作挑战与解决问题' },
  { id: 'teamarbeit', title: 'Teamarbeit und Kommunikation', chinese: '团队合作与沟通' },
  { id: 'ziele', title: 'Zukunft und Karriereziele', chinese: '未来与职业目标' },
  { id: 'eigene_fragen', title: 'Eigene Fragen an den Arbeitgeber', chinese: '向雇主提问' },
]

const seeds: TopicSeed[] = [
  {
    id: 'selbstvorstellung', title: 'Selbstvorstellung', zh: '自我介绍', focus: '职业背景与相关优势',
    question: { german: 'Können Sie sich kurz vorstellen?', chinese: '您能简单介绍一下自己吗？' },
    vocabulary: [
      { german: 'der Werdegang', chinese: '职业/学习经历', article: 'der', plural: 'Werdegänge' },
      { german: 'die Erfahrung', chinese: '经验', article: 'die', plural: 'Erfahrungen' },
      { german: 'der Schwerpunkt', chinese: '重点；专攻方向', article: 'der', plural: 'Schwerpunkte' },
    ],
    expressions: [{ german: 'Gern stelle ich mich kurz vor.', chinese: '我很乐意简单介绍一下自己。' }, { german: 'Mein Schwerpunkt liegt auf …', chinese: '我的重点方向是……' }],
    answers: {
      A2: { german: 'Gern. Ich heiße Lin Zhang und habe eine Ausbildung im technischen Bereich gemacht. Zuletzt habe ich im Kundenservice gearbeitet.', chinese: '好的。我叫 Lin Zhang，接受过技术领域的职业培训。最近我在客户服务岗位工作。' },
      B1: { german: 'Ich bin technische Servicekraft mit drei Jahren Erfahrung im Kundenkontakt. Zu meinen Aufgaben gehörten die Fehleraufnahme und die Dokumentation von Reparaturen.', chinese: '我是一名技术服务人员，有三年客户沟通经验。我的职责包括记录故障并整理维修资料。' },
      B2: { german: 'Gern. Mein beruflicher Schwerpunkt liegt im technischen Service. Ich verbinde praktische Fehleranalyse mit klarer Kundenkommunikation und möchte diese Erfahrung nun in Ihrem Team einbringen.', chinese: '好的。我的职业重点是技术服务。我将实际故障分析与清晰的客户沟通结合起来，希望把这些经验带到贵团队。' },
    },
  },
  {
    id: 'ausbildung', title: 'Ausbildung und Studium', zh: '职业培训与学习', focus: '教育背景与岗位关联',
    question: { german: 'Welche Ausbildung oder welches Studium haben Sie abgeschlossen?', chinese: '您完成了什么职业培训或学业？' },
    vocabulary: [
      { german: 'die Ausbildung', chinese: '职业培训', article: 'die', plural: 'Ausbildungen' },
      { german: 'der Abschluss', chinese: '学历；毕业证书', article: 'der', plural: 'Abschlüsse' },
      { german: 'das Studienfach', chinese: '专业', article: 'das', plural: 'Studienfächer' },
    ],
    expressions: [{ german: 'Während meiner Ausbildung habe ich …', chinese: '在职业培训期间，我……' }, { german: 'Besonders relevant für die Stelle ist …', chinese: '与这个职位尤其相关的是……' }],
    answers: {
      A2: { german: 'Ich habe eine Ausbildung als Mechatroniker gemacht. Dabei habe ich viel über Wartung und elektrische Systeme gelernt.', chinese: '我接受过机电一体化职业培训。在培训中，我学到了很多维护和电气系统方面的知识。' },
      B1: { german: 'Ich habe Mechatronik gelernt und meine Ausbildung 2021 abgeschlossen. Besonders hilfreich waren die Werkstattprojekte, weil ich dort systematisch Fehler suchen konnte.', chinese: '我学习了机电一体化，并于 2021 年完成培训。车间项目尤其有帮助，因为我能在那里系统地排查故障。' },
      B2: { german: 'Meine Ausbildung in Mechatronik bildet eine gute Grundlage für diese Position. Neben den technischen Grundlagen habe ich gelernt, Arbeitsschritte sicher zu dokumentieren und im Team abzustimmen.', chinese: '我的机电一体化培训为这个职位打下了良好基础。除了技术基础，我还学会了安全地记录工作步骤并与团队协调。' },
    },
  },
  {
    id: 'berufserfahrung', title: 'Berufserfahrung', zh: '工作经验', focus: '职责、成果与相关经验',
    question: { german: 'Welche beruflichen Erfahrungen bringen Sie für diese Stelle mit?', chinese: '您为这个职位带来了哪些工作经验？' },
    vocabulary: [
      { german: 'die Berufserfahrung', chinese: '工作经验', article: 'die', plural: 'Berufserfahrungen' },
      { german: 'die Zuständigkeit', chinese: '职责范围', article: 'die', plural: 'Zuständigkeiten' },
      { german: 'der Erfolg', chinese: '成果；成功', article: 'der', plural: 'Erfolge' },
    ],
    expressions: [{ german: 'Zu meinen Aufgaben gehörte …', chinese: '我的职责包括……' }, { german: 'Dadurch konnte ich … verbessern.', chinese: '通过这种方式，我改善了……' }],
    answers: {
      A2: { german: 'Ich habe zwei Jahre in einer Werkstatt gearbeitet. Ich habe Geräte geprüft, kleine Reparaturen gemacht und Kundinnen und Kunden informiert.', chinese: '我在一家维修车间工作了两年。我检查设备、进行简单维修，并向客户说明情况。' },
      B1: { german: 'In meiner letzten Stelle habe ich technische Anfragen bearbeitet und Reparaturen dokumentiert. Dadurch konnten wir Rückfragen schneller beantworten.', chinese: '在上一份工作中，我处理技术咨询并记录维修情况。因此，我们能更快回复后续问题。' },
      B2: { german: 'In meiner letzten Position koordinierte ich Servicefälle vom ersten Fehlerbericht bis zur Rückmeldung an den Kunden. Durch eine einheitliche Dokumentation wurden Übergaben im Team deutlich einfacher.', chinese: '在上一职位中，我负责从首次故障报告到回复客户的整个服务流程。统一记录后，团队交接明显更顺畅。' },
    },
  },
  {
    id: 'motivation', title: 'Motivation', zh: '求职动机', focus: '岗位、企业与自身动机',
    question: { german: 'Warum haben Sie sich auf diese Stelle beworben?', chinese: '您为什么申请这个职位？' },
    vocabulary: [
      { german: 'die Motivation', chinese: '动机', article: 'die', plural: 'Motivationen' },
      { german: 'die Herausforderung', chinese: '挑战', article: 'die', plural: 'Herausforderungen' },
      { german: 'der Beitrag', chinese: '贡献', article: 'der', plural: 'Beiträge' },
    ],
    expressions: [{ german: 'Mich interessiert an der Stelle besonders …', chinese: '这个职位尤其吸引我的是……' }, { german: 'Ich möchte meine Erfahrung einbringen und …', chinese: '我希望发挥自己的经验并……' }],
    answers: {
      A2: { german: 'Die Stelle interessiert mich, weil sie gut zu meinen Interessen passt. Ich möchte meine bisherigen Kenntnisse anwenden und Neues dazulernen.', chinese: '我对这个职位感兴趣，因为它符合我的兴趣。我希望运用已有知识并学习新内容。' },
      B1: { german: 'Mich reizt, dass ich mein Wissen praktisch einsetzen und weiterentwickeln kann. Die Aufgaben passen zu meiner bisherigen Erfahrung, und ich möchte gute Ergebnisse für Ihr Team erzielen.', chinese: '我很期待能把知识用于实践并继续提升。岗位职责与我以往的经验相符，我也希望为团队带来好的成果。' },
      B2: { german: 'An der Position überzeugt mich die Verbindung aus fachlicher Verantwortung und konkretem Nutzen. Meine Erfahrungen passen dazu, und ich sehe die Möglichkeit, Verantwortung zu übernehmen und Abläufe weiterzuentwickeln.', chinese: '这个职位兼具专业责任与实际价值，这一点很吸引我。我的经验与此相符，也让我有机会承担责任并持续改进流程。' },
    },
  },
  {
    id: 'kompetenzen', title: 'Fachliche Kompetenzen', zh: '专业技能', focus: '技能、工具与实际应用',
    question: { german: 'Welche fachlichen Kompetenzen bringen Sie mit?', chinese: '您具备哪些专业技能？' },
    vocabulary: [
      { german: 'die Kompetenz', chinese: '能力；专业技能', article: 'die', plural: 'Kompetenzen' },
      { german: 'die Fachkenntnis', chinese: '专业知识；技能', article: 'die', plural: 'Fachkenntnisse' },
      { german: 'das Werkzeug', chinese: '工具', article: 'das', plural: 'Werkzeuge' },
    ],
    expressions: [{ german: 'Ich habe praktische Erfahrung mit …', chinese: '我有使用……的实际经验。' }, { german: 'Ein Beispiel dafür ist …', chinese: '一个例子是……' }],
    answers: {
      A2: { german: 'Ich kann Messgeräte sicher verwenden und einfache Fehler finden. Mit Excel arbeite ich regelmäßig.', chinese: '我能安全使用测量仪器并查找简单故障。我经常使用 Excel。' },
      B1: { german: 'Ich arbeite regelmäßig mit Excel und einem Ticketsystem. Bei technischen Fällen prüfe ich zuerst die häufigsten Ursachen und dokumentiere anschließend die Lösung.', chinese: '我经常使用 Excel 和工单系统。处理技术问题时，我会先检查常见原因，然后记录解决方案。' },
      B2: { german: 'Meine Stärke liegt darin, technische Informationen verständlich aufzubereiten. Bei der Analyse von Servicefällen nutze ich strukturierte Daten und leite daraus konkrete nächste Schritte ab.', chinese: '我的优势是能把技术信息整理得易于理解。分析服务案例时，我会使用结构化数据并据此制定具体的后续步骤。' },
    },
  },
  {
    id: 'staerken', title: 'Stärken und Schwächen', zh: '优势与待提升之处', focus: '优势证据与发展方向',
    question: { german: 'Was sind Ihre größten Stärken und woran möchten Sie noch arbeiten?', chinese: '您最大的优势是什么？还有哪些方面希望继续提升？' },
    vocabulary: [
      { german: 'die Stärke', chinese: '优势', article: 'die', plural: 'Stärken' },
      { german: 'die Schwäche', chinese: '不足；弱项', article: 'die', plural: 'Schwächen' },
      { german: 'die Entwicklung', chinese: '发展；提升', article: 'die', plural: 'Entwicklungen' },
    ],
    expressions: [{ german: 'Eine meiner Stärken ist …', chinese: '我的优势之一是……' }, { german: 'Daran arbeite ich, indem ich …', chinese: '我正在通过……改善这一点。' }],
    answers: {
      A2: { german: 'Eine meiner Stärken ist Zuverlässigkeit. Ich prüfe meine Arbeit sorgfältig. Bei Präsentationen bin ich noch etwas nervös und übe deshalb regelmäßig.', chinese: '我的优势之一是可靠。我会仔细检查自己的工作。做演示时我还有些紧张，所以在定期练习。' },
      B1: { german: 'Ich kann gut organisieren und halte Absprachen ein. Früher fiel es mir schwer, Aufgaben abzugeben. Inzwischen kläre ich Zuständigkeiten frühzeitig im Team.', chinese: '我擅长组织工作，也会遵守约定。以前我不太容易把任务交给别人。现在我会尽早在团队中明确职责。' },
      B2: { german: 'Ich arbeite strukturiert und bleibe auch bei mehreren parallelen Aufgaben verlässlich. Eine Entwicklungsmöglichkeit ist, früher zu delegieren; dafür setze ich inzwischen klare Prioritäten und vereinbare Zwischenstände.', chinese: '我做事有条理，即使同时处理多项任务也能保持可靠。我可以进一步提升的是更早授权；为此我现在会明确优先级并约定阶段性进度。' },
    },
  },
  {
    id: 'herausforderungen', title: 'Berufliche Herausforderungen', zh: '工作挑战与解决问题', focus: '情况、行动与结果',
    question: { german: 'Erzählen Sie von einer beruflichen Herausforderung und wie Sie sie gelöst haben.', chinese: '请讲一次您遇到的工作挑战，以及您如何解决它。' },
    vocabulary: [
      { german: 'die Herausforderung', chinese: '挑战', article: 'die', plural: 'Herausforderungen' },
      { german: 'die Ursache', chinese: '原因', article: 'die', plural: 'Ursachen' },
      { german: 'die Lösung', chinese: '解决方案', article: 'die', plural: 'Lösungen' },
    ],
    expressions: [{ german: 'Zunächst habe ich …, anschließend …', chinese: '我先……，然后……' }, { german: 'Das Ergebnis war, dass …', chinese: '结果是……' }],
    answers: {
      A2: { german: 'Ein Gerät fiel kurz vor einem Termin aus. Ich habe zuerst den Fehler geprüft und dann meine Kollegin um Hilfe gebeten. Wir konnten das Gerät rechtzeitig reparieren.', chinese: '一台设备在预约前不久发生故障。我先检查问题，然后请同事帮忙。我们及时修好了设备。' },
      B1: { german: 'Ein wichtiger Auftrag war gefährdet, weil ein Ersatzteil fehlte. Ich habe den Lieferanten kontaktiert und gleichzeitig eine sichere Übergangslösung mit dem Team abgestimmt. So konnten wir die Ausfallzeit verkürzen.', chinese: '一项重要任务因为缺少备件而有延误风险。我联系了供应商，同时与团队商定安全的临时方案，因此缩短了停机时间。' },
      B2: { german: 'Bei einem wiederkehrenden Fehler habe ich zunächst die Fälle verglichen und die gemeinsame Ursache eingegrenzt. Danach habe ich die zuständige Fachabteilung eingebunden und die Maßnahme dokumentiert. Dadurch trat der Fehler deutlich seltener auf.', chinese: '面对反复出现的故障，我先比较了案例并缩小共同原因的范围。之后我联系了相关部门并记录处理措施，因此故障出现频率明显降低。' },
    },
  },
  {
    id: 'teamarbeit', title: 'Teamarbeit und Kommunikation', zh: '团队合作与沟通', focus: '协作、交接与分歧处理',
    question: { german: 'Wie gehen Sie mit unterschiedlichen Meinungen im Team um?', chinese: '您如何处理团队中的不同意见？' },
    vocabulary: [
      { german: 'der Kollege', chinese: '同事', article: 'der', plural: 'Kollegen' },
      { german: 'die Rückmeldung', chinese: '反馈', article: 'die', plural: 'Rückmeldungen' },
      { german: 'die Absprache', chinese: '协商；约定', article: 'die', plural: 'Absprachen' },
    ],
    expressions: [{ german: 'Damit alle auf demselben Stand sind, …', chinese: '为了让大家了解相同进度，……' }, { german: 'Ich spreche Unklarheiten direkt an.', chinese: '我会直接指出不清楚的地方。' }],
    answers: {
      A2: { german: 'Ich arbeite gern im Team. Wenn eine Information fehlt, frage ich nach. Bei einer Übergabe schreibe ich die wichtigsten Punkte auf.', chinese: '我喜欢团队合作。如果缺少信息，我会询问。交接时我会写下重点。' },
      B1: { german: 'In meinem letzten Team haben wir Fälle täglich übergeben. Ich habe offene Punkte kurz dokumentiert und bei Unklarheiten direkt nachgefragt. So konnten wir Doppelarbeit vermeiden.', chinese: '在上一支团队中，我们每天交接案例。我会简要记录未解决事项，并在有疑问时直接询问，因此避免了重复工作。' },
      B2: { german: 'Mir ist wichtig, unterschiedliche Sichtweisen früh zusammenzubringen. Bei einer Meinungsverschiedenheit kläre ich zunächst das gemeinsame Ziel und bespreche dann die Optionen anhand nachvollziehbarer Kriterien.', chinese: '我认为尽早协调不同观点很重要。出现分歧时，我会先确认共同目标，再依据清晰标准讨论不同方案。' },
    },
  },
  {
    id: 'ziele', title: 'Zukunft und Karriereziele', zh: '未来与职业目标', focus: '现实目标与持续发展',
    question: { german: 'Wie möchten Sie sich beruflich in den nächsten Jahren entwickeln?', chinese: '未来几年，您希望如何发展自己的职业？' },
    vocabulary: [
      { german: 'das Karriereziel', chinese: '职业目标', article: 'das', plural: 'Karriereziele' },
      { german: 'die Weiterbildung', chinese: '继续教育；进修', article: 'die', plural: 'Weiterbildungen' },
      { german: 'die Verantwortung', chinese: '责任', article: 'die', plural: 'Verantwortungen' },
    ],
    expressions: [{ german: 'In den nächsten Jahren möchte ich …', chinese: '未来几年，我希望……' }, { german: 'Schritt für Schritt mehr Verantwortung übernehmen', chinese: '逐步承担更多责任' }],
    answers: {
      A2: { german: 'In den nächsten Jahren möchte ich meine Fachkenntnisse verbessern. Ich möchte mehr Aufgaben übernehmen und mich im Team weiterentwickeln.', chinese: '未来几年我希望提升专业知识，承担更多任务，并在团队中继续成长。' },
      B1: { german: 'Kurzfristig möchte ich mich gründlich in die Abläufe einarbeiten. Danach möchte ich Verantwortung für eigene Serviceprojekte übernehmen und mich fachlich weiterbilden.', chinese: '短期内我希望深入熟悉工作流程。之后，我想负责自己的服务项目并继续进修。' },
      B2: { german: 'Ich möchte zunächst fachlich ankommen und verlässliche Ergebnisse liefern. Mittelfristig kann ich mir vorstellen, komplexere Projekte zu koordinieren und mein Wissen gezielt an neue Kolleginnen und Kollegen weiterzugeben.', chinese: '我希望先熟悉专业工作并稳定交付成果。中期来看，我愿意协调更复杂的项目，并有针对性地向新同事分享经验。' },
    },
  },
  {
    id: 'eigene_fragen', title: 'Eigene Fragen an den Arbeitgeber', zh: '向雇主提问', focus: '了解岗位与团队的具体问题',
    question: { german: 'Welche Fragen haben Sie an uns?', chinese: '您有什么问题想问我们？' },
    vocabulary: [
      { german: 'der Aufgabenbereich', chinese: '职责范围', article: 'der', plural: 'Aufgabenbereiche' },
      { german: 'die Einarbeitung', chinese: '入职培训；熟悉工作', article: 'die', plural: 'Einarbeitungen' },
      { german: 'die Erwartung', chinese: '期待；要求', article: 'die', plural: 'Erwartungen' },
    ],
    expressions: [{ german: 'Wie ist die Einarbeitung organisiert?', chinese: '入职培训是如何安排的？' }, { german: 'Woran würden Sie nach den ersten Monaten erkennen, dass ich erfolgreich bin?', chinese: '您如何判断我在前几个月做得成功？' }],
    answers: {
      A2: { german: 'Wie sieht ein typischer Arbeitstag in dieser Position aus? Mit wem arbeite ich im Team zusammen?', chinese: '这个职位典型的一天是怎样的？我会和团队中的哪些人合作？' },
      B1: { german: 'Welche Aufgaben haben in den ersten drei Monaten Priorität? Wie ist die Einarbeitung im Team organisiert?', chinese: '入职前三个月哪些任务最优先？团队如何安排入职培训？' },
      B2: { german: 'Woran würden Sie nach den ersten sechs Monaten erkennen, dass die Person in dieser Rolle erfolgreich ist? Und welche Schnittstellen sind für die Zusammenarbeit besonders wichtig?', chinese: '六个月后，您会依据哪些表现判断这位员工胜任岗位？此外，哪些跨部门协作关系尤其重要？' },
    },
  },
]

const levelObjectives: Record<InterviewLevel, string> = {
  A2: '用简短、清楚的句子回答常见面试问题，并给出一个相关细节。',
  B1: '用连贯的句子说明背景、行动和结果，并解释自己的选择。',
  B2: '有条理地组织回答，突出相关证据，并自然处理追问。',
}

const grammarByLevel: Record<InterviewLevel, InterviewLesson['grammar']> = {
  A2: { title: 'Hauptsätze klar verbinden', explanation: 'Im Hauptsatz steht das konjugierte Verb an zweiter Stelle. Mit „und“, „aber“ und „weil“ verbinden Sie kurze Aussagen.', explanationZh: '陈述句中的变位动词通常位于第二位。可用 und、aber、weil 连接简短表达；weil 从句动词放句末。', example: 'Ich habe praktische Erfahrung und arbeite gern im Team.', exampleZh: '我有实际经验，也喜欢团队合作。' },
  B1: { title: 'Erfahrungen mit Nebensätzen erklären', explanation: '„Weil“ nennt einen Grund, „dass“ ergänzt eine Aussage. In beiden Nebensätzen steht das konjugierte Verb am Ende.', explanationZh: 'weil 说明原因，dass 补充陈述内容；两种从句的变位动词都放在句末。', example: 'Ich habe gelernt, dass klare Absprachen wichtig sind.', exampleZh: '我认识到，清晰的约定很重要。' },
  B2: { title: 'Höflich und präzise formulieren', explanation: 'Der Konjunktiv II („könnte“, „würde“) klingt höflich. Präzise Beispiele und passende Konnektoren machen Antworten nachvollziehbar.', explanationZh: '第二虚拟式（könnte、würde）表达更礼貌。具体例子和恰当的连接词能让回答更有条理。', example: 'Könnten Sie mir erläutern, welche Erwartungen Sie an die Rolle haben?', exampleZh: '您能否向我说明对这个岗位有哪些期待？' },
}

const mistakesByLevel: Record<InterviewLevel, InterviewLesson['mistake']> = {
  A2: { wrong: 'Ich bin arbeiten in einer Werkstatt.', corrected: 'Ich arbeite in einer Werkstatt.', explanation: '描述当前工作时用动词 arbeiten 的变位形式，不要直接使用原形。' },
  B1: { wrong: 'Weil ich habe Erfahrung, passt die Stelle.', corrected: 'Weil ich Erfahrung habe, passt die Stelle.', explanation: 'weil 从句中的变位动词 habe 放在句末。' },
  B2: { wrong: 'Ich bin perfekt für diese Stelle.', corrected: 'Meine Erfahrung passt gut zu den Anforderungen dieser Stelle.', explanation: '避免绝对化自夸；用相关经验说明岗位匹配度。' },
}

export const interviewLessons: InterviewLesson[] = seeds.flatMap(seed => interviewLevels.map((level): InterviewLesson => {
  const qa = seed.answers[level]
  const weakAnswer = level === 'A2' ? 'Ich weiß nicht. Vielleicht.' : 'Ich bin motiviert und kann alles.'
  return {
    id: `${seed.id}-${level.toLowerCase()}`, topicId: seed.id, level, topic: seed.title, topicZh: seed.zh,
    objectives: [levelObjectives[level], `围绕“${seed.focus}”选择与岗位相关的信息。`],
    vocabulary: seed.vocabulary, expressions: seed.expressions,
    question: seed.question,
    modelAnswer: qa, grammar: grammarByLevel[level], mistake: mistakesByLevel[level],
    exercises: [
      { id: `${seed.id}-${level.toLowerCase()}-choice`, kind: 'choice', prompt: '选择更具体、适合面试的回答开头。', choices: [qa.german, weakAnswer, 'Das kann ich nicht sagen.'], correctIndex: 0, answer: qa.german, explanation: `好的回答要直接回应问题，并提供相关信息。示例：${qa.chinese}` },
      { id: `${seed.id}-${level.toLowerCase()}-reflection`, kind: 'reflection', prompt: `用自己的经历回答：“${seed.question.german}”`, answer: qa.german, explanation: `参考表达：${qa.chinese}。请替换成符合你真实经历的信息。` },
    ],
  }
}))

export interface InterviewScenario {
  id: string; title: string; chinese: string; context: string; vocabulary: InterviewVocabulary[]
  question: Record<InterviewLevel, InterviewPair>; answer: Record<InterviewLevel, InterviewPair>; followUpTopicIds: [InterviewTopicId, InterviewTopicId]
}

export const interviewScenarios: InterviewScenario[] = [
  {
    id: 'e-scooter-service', title: 'Technischer Service · E-Scooter', chinese: '技术服务 · 电动滑板车售后', context: '客户反馈车辆无法充电。关注安全、初步诊断、保修和清楚的客户沟通。',
    vocabulary: [
      { german: 'der E-Scooter', chinese: '电动滑板车', article: 'der', plural: 'E-Scooter' }, { german: 'der Akku', chinese: '电池', article: 'der', plural: 'Akkus' }, { german: 'der Gewährleistungsfall', chinese: '法定保修案例', article: 'der', plural: 'Gewährleistungsfälle' },
    ], followUpTopicIds: ['berufserfahrung', 'herausforderungen'],
    question: {
      A2: { german: 'Ein Kunde sagt, dass sein E-Scooter nicht lädt. Was tun Sie zuerst?', chinese: '客户说电动滑板车无法充电。您首先会怎么做？' },
      B1: { german: 'Wie gehen Sie vor, wenn ein E-Scooter während der Garantiezeit wiederholt Ladeprobleme hat?', chinese: '如果保修期内的电动滑板车反复出现充电问题，您会如何处理？' },
      B2: { german: 'Wie verbinden Sie eine sichere Fehlerdiagnose am Akku mit einer verständlichen Rückmeldung an den Kunden?', chinese: '您如何把安全的电池故障诊断与客户易懂的反馈结合起来？' },
    },
    answer: {
      A2: { german: 'Ich frage zuerst, welches Ladegerät der Kunde benutzt. Dann prüfe ich Anschluss und Ladegerät nach Anleitung. Bei einem Akkuproblem hole ich eine Fachkraft dazu.', chinese: '我会先询问客户使用的充电器，然后按照说明检查接口和充电器。如果是电池问题，我会请专业人员协助。' },
      B1: { german: 'Ich nehme das Fehlerbild genau auf und prüfe Ladegerät, Anschluss und Fehlermeldungen nach dem vorgesehenen Ablauf. Bei Hinweisen auf einen Akkudefekt sichere ich den Vorgang ab und kläre Garantie und weitere Schritte mit der Fachabteilung.', chinese: '我会详细记录故障现象，并按规定流程检查充电器、接口和错误提示。如果有电池故障迹象，我会确保流程安全，并与专业部门确认保修和后续步骤。' },
      B2: { german: 'Zuerst grenze ich den Fehler anhand der Symptome und der bisherigen Reparaturhistorie ein. Arbeiten am Akku erfolgen ausschließlich nach Sicherheitsvorgaben. Danach dokumentiere ich Befund und Gewährleistungsstatus und erkläre dem Kunden transparent die nächsten Schritte.', chinese: '我会先根据症状和以往维修记录缩小故障范围。涉及电池的操作严格遵循安全规范。之后我会记录检查结果和保修状态，并向客户清楚说明后续步骤。' },
    },
  },
  {
    id: 'technical-operations', title: 'Technischer Betrieb · Reparatur', chinese: '技术运营 · 维修', context: '生产设备出现间歇性故障。需要遵守安全步骤、记录维修并与运营团队协调。',
    vocabulary: [
      { german: 'die Wartung', chinese: '维护；保养', article: 'die', plural: 'Wartungen' }, { german: 'der Stillstand', chinese: '停机', article: 'der', plural: 'Stillstände' }, { german: 'das Ersatzteil', chinese: '备件', article: 'das', plural: 'Ersatzteile' },
    ], followUpTopicIds: ['kompetenzen', 'teamarbeit'],
    question: {
      A2: { german: 'Eine Maschine funktioniert nicht richtig. Wie beginnen Sie mit der Prüfung?', chinese: '一台机器运行不正常。您会如何开始检查？' },
      B1: { german: 'Wie dokumentieren Sie eine Reparatur, damit die nächste Schicht sicher weiterarbeiten kann?', chinese: '您如何记录维修，以便下一班组能安全地继续工作？' },
      B2: { german: 'Wie priorisieren Sie eine dringende Reparatur, ohne Sicherheits- und Wartungsstandards zu umgehen?', chinese: '您如何优先处理紧急维修，同时不绕过安全与维护标准？' },
    },
    answer: {
      A2: { german: 'Ich sichere zuerst den Arbeitsbereich und lese die Fehlermeldung. Dann prüfe ich die Maschine nach der Checkliste und informiere die Schichtleitung.', chinese: '我先确保工作区域安全并查看错误提示，然后按检查表检查设备并通知班组长。' },
      B1: { german: 'Ich sichere die Anlage nach den geltenden Vorgaben, prüfe die dokumentierten Symptome und suche systematisch nach der Ursache. Nach der Reparatur teste ich die Funktion und übergebe den Befund an die nächste Schicht.', chinese: '我按现行要求确保设备安全，检查已记录的症状并系统排查原因。维修后我会测试功能，并向下一班组交接检查结果。' },
      B2: { german: 'Ich bewerte zuerst Sicherheitsrisiko und Auswirkungen auf den Betrieb. Anschließend stimme ich Priorität und Stillstandszeit mit der Schichtleitung ab, dokumentiere Diagnose und Maßnahme und gebe die Anlage erst nach der vorgesehenen Funktionsprüfung frei.', chinese: '我会先评估安全风险和对运营的影响，再与班组长协调优先级和停机时间，记录诊断和措施，并在完成规定的功能测试后才放行设备。' },
    },
  },
  {
    id: 'data-analysis', title: 'Datenanalyse · Business Analytics', chinese: '数据分析 · 商业分析', context: '销售仪表盘显示异常变化。需要验证数据、选择指标并向非技术团队解释发现。',
    vocabulary: [
      { german: 'der Datensatz', chinese: '数据集；记录', article: 'der', plural: 'Datensätze' }, { german: 'die Kennzahl', chinese: '指标', article: 'die', plural: 'Kennzahlen' }, { german: 'das Dashboard', chinese: '仪表盘', article: 'das', plural: 'Dashboards' },
    ], followUpTopicIds: ['kompetenzen', 'herausforderungen'],
    question: {
      A2: { german: 'Eine Kennzahl verändert sich plötzlich. Was prüfen Sie zuerst?', chinese: '一个指标突然变化。您首先检查什么？' },
      B1: { german: 'Wie erklären Sie einem Fachbereich, warum die Daten vor einer Entscheidung geprüft werden müssen?', chinese: '您如何向业务部门解释为什么做决策前必须检查数据？' },
      B2: { german: 'Wie würden Sie vorgehen, wenn zwei Datenquellen für dieselbe Kennzahl unterschiedliche Ergebnisse liefern?', chinese: '如果两个数据源对同一指标给出不同结果，您会如何处理？' },
    },
    answer: {
      A2: { german: 'Ich prüfe zuerst, ob beide Tabellen denselben Zeitraum und dieselben Einheiten verwenden. Danach vergleiche ich einige Werte und frage bei Unklarheiten nach.', chinese: '我会先检查两张表是否使用相同时间段和单位，然后比较一些数据；有疑问时会进一步确认。' },
      B1: { german: 'Ich prüfe Definition, Zeitraum und Aktualität der Quellen und vergleiche die Berechnung an einer kleinen Stichprobe. Danach dokumentiere ich die Abweichung und kläre mit dem Fachbereich, welche Quelle für die Kennzahl maßgeblich ist.', chinese: '我会检查数据定义、时间段和更新情况，并用小样本比较计算结果。之后记录差异，并与业务部门确认哪个数据源是该指标的依据。' },
      B2: { german: 'Zunächst gleiche ich Definition, Granularität und Aktualisierungszeitpunkt ab. Dann verfolge ich die Abweichung bis zur Quelle zurück und prüfe Transformationen sowie Dubletten. Bis zur Klärung kennzeichne ich die Kennzahl transparent, statt einen Wert ungeprüft zu bevorzugen.', chinese: '我会先核对定义、数据粒度和更新时间，再追溯差异来源并检查数据转换和重复项。在问题查清前，我会明确标注该指标的不确定性，而不会未经核实就选定某个数值。' },
    },
  },
  {
    id: 'sustainability-lca', title: 'Nachhaltigkeit · CO₂-Bilanz und LCA', chinese: '可持续发展 · 碳足迹与生命周期评估', context: '团队比较产品方案的生命周期影响。需要说明功能单位、系统边界、数据质量和减排权衡。',
    vocabulary: [
      { german: 'die Lebenszyklusanalyse', chinese: '生命周期评估（LCA）', article: 'die', plural: 'Lebenszyklusanalysen' }, { german: 'der CO₂-Fußabdruck', chinese: '碳足迹', article: 'der', plural: 'CO₂-Fußabdrücke' }, { german: 'die Systemgrenze', chinese: '系统边界', article: 'die', plural: 'Systemgrenzen' },
    ], followUpTopicIds: ['kompetenzen', 'motivation'],
    question: {
      A2: { german: 'Was verstehen Sie unter dem CO₂-Fußabdruck eines Produkts?', chinese: '您如何理解产品的碳足迹？' },
      B1: { german: 'Wie würden Sie bei einem LCA-Projekt die Systemgrenze und die wichtigsten Datenquellen klären?', chinese: '在 LCA 项目中，您如何确定系统边界和主要数据来源？' },
      B2: { german: 'Wie kommunizieren Sie Unsicherheiten in einer CO₂-Bilanz, ohne die Aussagekraft der Ergebnisse zu übertreiben?', chinese: '您如何说明碳核算中的不确定性，同时避免夸大结果的可靠性？' },
    },
    answer: {
      A2: { german: 'Ich schaue, welche Materialien und Schritte in der Berechnung enthalten sind. Wenn Daten fehlen, sage ich das klar und frage nach weiteren Informationen.', chinese: '我会查看计算中包含哪些材料和步骤。如果缺少数据，我会明确说明并询问更多信息。' },
      B1: { german: 'Zuerst kläre ich die funktionelle Einheit und die Systemgrenze. Ich dokumentiere die Datenquellen und kennzeichne Annahmen, damit das Team die Ergebnisse richtig einordnen kann.', chinese: '我会先确认功能单位和系统边界，记录数据来源并标出假设，以便团队正确理解结果。' },
      B2: { german: 'Ich mache funktionelle Einheit, Systemgrenzen und Datenqualität transparent und führe eine Sensitivitätsprüfung für wesentliche Annahmen durch. In der Kommunikation trenne ich belastbare Ergebnisse von Unsicherheiten und benenne, welche zusätzlichen Daten die Aussage verbessern würden.', chinese: '我会明确说明功能单位、系统边界和数据质量，并对重要假设进行敏感性分析。沟通时区分可靠结论与不确定性，同时指出哪些补充数据能提高结果可信度。' },
    },
  },
]

export function getInterviewLesson(topicId: InterviewTopicId, level: InterviewLevel) {
  return interviewLessons.find(lesson => lesson.topicId === topicId && lesson.level === level)!
}
