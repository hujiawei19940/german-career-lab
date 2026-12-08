import type { LearningLevel, LearningSentence } from '../types'

export const sentenceCategories = ['Alltag', 'Selbstlernen', 'Karriere & Job', 'Vorstellungsgespräch', 'Technisches Deutsch', 'Nachhaltigkeit'] as const
export type SentenceCategory = (typeof sentenceCategories)[number]

const library: LearningSentence[] = []
function add(category: SentenceCategory, rows: Array<[LearningLevel, string, string, string[], string, string?, string?]>) {
  rows.forEach(([level, german, chinese, tags, grammar, usageExample, usageTranslation], index) => {
    library.push({ id: `${category.toLowerCase().replace(/[^a-z]+/g, '-')}-${String(index + 1).padStart(2, '0')}`, german, chinese, level, category, tags, grammar, ...(usageExample ? { usageExample, usageTranslation } : {}) })
  })
}

add('Alltag', [
  ['A1','Ich nehme einen Tee und ein Stück Apfelkuchen, bitte.','请给我一杯茶和一块苹果蛋糕。',['咖啡馆','点餐'],'nehmen 在点餐语境中表示“要”；bitte 使请求更礼貌。','Was darf es sein? – Ich nehme einen Tee.','您要点什么？——我要一杯茶。'],
  ['A1','Entschuldigung, ist dieser Platz noch frei?','不好意思，这个座位还空着吗？',['公共场所','礼貌提问'],'一般疑问句中，变位动词 ist 位于主语前。'],
  ['A1','Meine Wohnung liegt direkt neben dem Park.','我的公寓就在公园旁边。',['住房','方位'],'liegen 表示位置；neben 在这里支配第三格 dem Park。'],
  ['A1','Heute kaufe ich Brot, Käse und Tomaten.','今天我买面包、奶酪和西红柿。',['购物','食物'],'陈述句中变位动词位于第二位；时间状语 heute 占据句首位置。'],
  ['A1','Der Bus kommt in fünf Minuten.','公交车五分钟后到。',['交通','时间'],'in 加时间段表示“……之后”；kommt 是 kommen 的第三人称单数。'],
  ['A1','Ich suche eine Apotheke in der Nähe.','我在附近找一家药店。',['问路','城市'],'suchen 后接第四格；eine Apotheke 是阴性第四格。'],
  ['A1','Am Samstag besuchen wir unsere Nachbarn.','星期六我们去拜访邻居。',['周末','社交'],'时间状语 am Samstag 放在句首时，变位动词 besuchen 仍在第二位。'],
  ['A1','Kann ich mit Karte bezahlen?','我可以刷卡付款吗？',['购物','付款'],'情态动词 können 变位后位于第二位，实义动词 bezahlen 放在句末。'],
  ['A1','Das Wasser ist kalt, aber sehr erfrischend.','水是凉的，不过很清爽。',['饮食','形容词'],'aber 连接两个主句成分时，语序不变。'],
  ['A1','Wir treffen uns um sechs Uhr vor dem Kino.','我们六点在电影院前见面。',['约会','时间'],'sich treffen 是反身动词；vor dem Kino 表示地点，vor 后接第三格。'],
  ['A2','Könnten Sie mir sagen, wie ich zum Bahnhof komme?','您能告诉我去火车站怎么走吗？',['问路','礼貌表达'],'间接问句由 wie 引导，变位动词 komme 放在从句末尾。','Der Bahnhof ist nicht weit. – Könnten Sie mir sagen, wie ich dorthin komme?','火车站不远。——您能告诉我怎么去那里吗？'],
  ['A2','Weil es heute regnet, bleiben wir lieber zu Hause.','因为今天下雨，我们还是待在家里吧。',['天气','原因'],'weil 从句中变位动词 regnet 置于句末；主句动词紧跟逗号后。'],
  ['A2','Ich habe den Schlüssel auf dem Küchentisch liegen lassen.','我把钥匙落在厨房桌上了。',['住房','完成时'],'lassen 的完成时用 haben；liegen lassen 表示“把……放着/遗忘在某处”。'],
  ['A2','Seit dem Umzug fahre ich jeden Tag mit dem Rad zur Arbeit.','搬家以后，我每天骑自行车上班。',['通勤','习惯'],'seit 后接第三格 dem Umzug；表示从过去持续至今的情况用现在时。'],
  ['A2','Wenn du möchtest, können wir nach dem Essen spazieren gehen.','如果你愿意，我们吃完饭可以去散步。',['休闲','邀请'],'wenn 从句中 möchtest 位于句末；情态动词 können 使 spazieren gehen 位于主句末尾。'],
  ['A2','Die Jacke, die ich gestern gekauft habe, passt mir sehr gut.','我昨天买的那件夹克很合身。',['购物','关系从句'],'关系从句由 die 引导，变位动词 habe 放在从句末尾；passen 后接第三格 mir。'],
  ['A2','Ich hole die Kinder ab, bevor ich zum Supermarkt fahre.','我先去接孩子，然后再开车去超市。',['家庭','日程'],'bevor 从句中的变位动词 fahre 放句末；abholen 是可分动词。'],
  ['B1','Obwohl der Weg länger ist, nehmen wir die ruhigere Straße.','虽然这条路更远，我们还是走更安静的那条街。',['出行','让步'],'obwohl 从句中的变位动词 ist 位于句末；比较级 länger 表示“更远”。'],
  ['B1','Damit wir den Anschluss nicht verpassen, sollten wir früher losfahren.','为了不错过换乘，我们应该早点出发。',['交通','目的'],'damit 引导目的从句，变位动词 verpassen 在句末；情态动词 sollten 与不定式构成句框。'],
  ['B1','Was mir an diesem Viertel besonders gefällt, sind die vielen kleinen Läden.','这个街区最让我喜欢的是这里有很多小店。',['城市','关系表达'],'was 引导的关系从句整体占据句首，主句变位动词 sind 紧接其后。'],
  ['B1','Nachdem wir die Rechnung geprüft hatten, bemerkten wir einen Fehler.','我们核对完账单后，发现了一处错误。',['消费','过去完成时'],'先发生的核对用过去完成时 hatten geprüft；主句用过去时 bemerkten。'],
  ['B1','Ich würde gern wissen, ob die Bibliothek auch sonntags geöffnet ist.','我想知道图书馆周日是否也开放。',['公共服务','间接问句'],'ob 引导是非间接问句，变位动词 ist 放句末；würde gern 表达委婉意愿。'],
  ['B1','Je früher wir einkaufen, desto weniger müssen wir an der Kasse warten.','我们越早去购物，在收银台等的时间就越少。',['购物','比较句'],'je … desto … 表示“越……就越……”；desto 从句中动词紧随比较成分。'],
  ['B2','Auch wenn die Innenstadt voll ist, lässt sich vieles bequem mit der Straßenbahn erreichen.','即使市中心很拥挤，很多地方仍然可以方便地乘有轨电车到达。',['城市','让步'],'auch wenn 引导让步从句；lassen + sich + 不定式构成被动态含义。'],
  ['B2','Wer regelmäßig auf dem Wochenmarkt einkauft, unterstützt zugleich die Betriebe aus der Region.','经常在周末集市购物的人，也是在支持本地区的商家。',['购物','关系代词'],'wer 引导泛指关系从句，整句谓语为 unterstützt。'],
])

add('Selbstlernen', [
  ['A1','Ich lerne jeden Abend zehn neue Wörter.','我每天晚上学十个新单词。',['词汇','学习习惯'],'jeden Abend 是第四格时间状语；变位动词 lerne 位于第二位。'],
  ['A1','Das Wörterbuch liegt neben meinem Heft.','词典在我的笔记本旁边。',['学习用品','方位'],'liegen 描述静态位置；neben 在此支配第三格 meinem Heft。'],
  ['A1','Bitte wiederholen Sie den Satz noch einmal.','请您再重复一遍这个句子。',['课堂表达','礼貌请求'],'Sie 的命令式形式与动词原形相同；noch einmal 表示“再一次”。'],
  ['A1','Am Dienstag habe ich einen Deutschkurs.','星期二我有一节德语课。',['课程','时间'],'am Dienstag 作时间状语；haben 在第一人称单数中变为 habe。'],
  ['A1','Ich verstehe die Aufgabe, aber ich brauche mehr Zeit.','我明白这道题，但我需要更多时间。',['课堂表达','学习'],'aber 连接两个主句，两个变位动词各自位于句子的第二位。'],
  ['A2','Beim Lesen markiere ich unbekannte Wörter mit einem Bleistift.','阅读时，我会用铅笔标出不认识的单词。',['阅读','学习方法'],'beim 是 bei dem 的缩合形式，后接名词化动词 Lesen；bei 支配第三格。'],
  ['A2','Ich schreibe mir Beispiele auf, damit ich mir die Regel besser merke.','我会把例句记下来，这样能更好地记住规则。',['笔记','目的'],'damit 从句变位动词 merke 放句末；sich etwas merken 是反身搭配。'],
  ['A2','Wenn ich laut vorlese, fällt mir die Aussprache leichter.','大声朗读时，我会觉得发音更容易。',['发音','练习'],'wenn 从句中 vorlese 放句末；etwas fällt jemandem leicht 中人用第三格 mir。'],
  ['A2','Die Übungen sind schwieriger geworden, seit wir mit Nebensätzen arbeiten.','自从开始练习从句，练习题就变难了。',['语法','从句'],'werden 的完成时表示变化结果；seit 从句中 arbeiten 位于句末。'],
  ['A2','Ich habe die Vokabeln wiederholt, bevor ich den Test gemacht habe.','测验前我复习了词汇。',['复习','考试'],'bevor 从句动词放句末；主从句均使用 haben 完成时。'],
  ['A2','Für den Hörtext brauche ich Kopfhörer, weil es im Raum laut ist.','听力材料我需要耳机，因为教室里很吵。',['听力','原因'],'weil 从句变位动词 ist 位于句末；für 后接第四格。'],
  ['B1','Obwohl ich die Regel kannte, habe ich sie in der Prüfung falsch angewendet.','虽然我知道这条规则，但在考试中还是用错了。',['语法','考试'],'obwohl 从句动词 kannte 放在末尾；完成时由 habe 与 angewendet 构成。'],
  ['B1','Damit ich meinen Fortschritt besser einschätzen kann, führe ich ein Lerntagebuch.','为了更好地评估自己的进步，我会写学习日志。',['学习规划','目的'],'damit 从句中情态动词 kann 放末尾；主句动词 führe 位于第二位。'],
  ['B1','Die Lehrerin empfahl mir, täglich kurze Texte zu lesen.','老师建议我每天读一些短文。',['学习建议','不定式'],'empfehlen 要求第三格受事 mir；带 zu 的不定式补充说明建议内容。'],
  ['B1','Sobald ich die Aufnahme beendet habe, höre ich sie mir noch einmal an.','录音一结束，我就会再听一遍。',['听力','时间从句'],'sobald 从句中 habe 放在句末；anhören 是可分反身动词。'],
  ['B1','Ich lerne neue Ausdrücke leichter, wenn ich sie in eigenen Sätzen verwende.','把新表达放进自己造的句子里时，我更容易记住它们。',['词汇','条件句'],'wenn 从句变位动词 verwende 放句末；sie 指代复数 Ausdrücke。'],
  ['B1','Während ich auf den Bus wartete, wiederholte ich die wichtigsten Verben.','等公交车的时候，我复习了最重要的动词。',['复习','过去时'],'während 从句动词 wartete 位于句末；叙述过去习惯时使用 Präteritum。'],
  ['B2','Anstatt jede Vokabel isoliert auswendig zu lernen, notiere ich sie im Zusammenhang.','我不会孤立地背每个单词，而是把它们放在语境中记下来。',['词汇','学习策略'],'anstatt … zu 引导替代性不定式结构；auswendig lernen 表示“背诵”。'],
  ['B2','Je regelmäßiger ich kurze Texte verfasse, desto sicherer werde ich im schriftlichen Ausdruck.','我越规律地写短文，书面表达就越自如。',['写作','比较句'],'je … desto … 表示关联比较；第二部分变位动词 werde 位于第二位。'],
  ['B2','Die Rückmeldung war hilfreich, insofern sie konkrete Hinweise zur Überarbeitung enthielt.','这条反馈很有帮助，因为其中包含了具体的修改建议。',['反馈','书面表达'],'insofern 引导原因或限定说明从句，变位动词 enthielt 放句末。'],
])

add('Karriere & Job', [
  ['A1','Ich arbeite seit Montag in einem neuen Team.','我从星期一开始在一个新团队工作。',['团队','工作'],'seit 表示从过去持续到现在，后接第三格 Montag。'],
  ['A1','Meine Kollegin zeigt mir heute das Büro.','我的女同事今天带我看看办公室。',['同事','办公室'],'zeigen 可带第三格人称 mir 和第四格事物 das Büro。'],
  ['A1','Um neun Uhr beginnt unsere Besprechung.','我们的会议九点开始。',['会议','时间'],'时间状语 um neun Uhr 位于句首时，变位动词 beginnt 仍在第二位。'],
  ['A1','Können Sie mir bitte die Datei schicken?','您能把文件发给我吗？',['邮件','礼貌请求'],'情态动词 können 变位后位于第二位，schicken 放在句末。'],
  ['A2','Ich bin heute für die Präsentation verantwortlich.','今天我负责这场演示。',['职责','演示'],'verantwortlich sein für 是固定搭配，für 后接第四格。'],
  ['A2','Bevor wir die Kundin anrufen, sollten wir die Zahlen prüfen.','给客户打电话之前，我们应该先核对数据。',['客户沟通','准备'],'bevor 从句中变位动词 anrufen 放句末；sollten 是 sollen 的虚拟式，语气较委婉。'],
  ['A2','Ich habe meinem Vorgesetzten den aktuellen Entwurf geschickt.','我把最新草稿发给了上司。',['沟通','完成时'],'schicken 可带第三格接收者 meinem Vorgesetzten 和第四格物 den Entwurf。'],
  ['A2','Die neue Kollegin kennt sich mit der Buchhaltungssoftware gut aus.','这位新同事很熟悉这款会计软件。',['软件','能力'],'sich mit etwas auskennen 是固定反身搭配；mit 支配第三格。'],
  ['A2','Wenn Sie morgen Zeit haben, können wir das Angebot gemeinsam besprechen.','如果您明天有时间，我们可以一起讨论这份报价。',['客户沟通','条件句'],'wenn 从句中 haben 位于句末；können 与不定式 besprechen 构成句框。'],
  ['B1','Da die Lieferung verspätet eintrifft, informieren wir den Kunden noch heute.','由于货物会延迟送达，我们今天就通知客户。',['物流','客户服务'],'da 引导原因从句，变位动词 eintrifft 放句末；可分动词前缀与动词连写于从句末。'],
  ['B1','Ich würde den Vorschlag gern mit Ihnen abstimmen, bevor ich ihn weiterleite.','我想先和您商定这个提议，再把它转发出去。',['协作','委婉表达'],'würde gern 表达礼貌意愿；bevor 从句变位动词 weiterleite 放句末。'],
  ['B2','Die Abteilung sucht eine Lösung, die sich kurzfristig umsetzen lässt.','部门正在寻找一个短期内可以落实的方案。',['项目','关系从句'],'关系从句中 lassen 放句末；sich umsetzen lassen 表示“可以实施”。'],
  ['B1','Nachdem die Geschäftsführung zugestimmt hatte, konnten wir den Auftrag bestätigen.','管理层同意之后，我们得以确认订单。',['决策','过去完成时'],'先发生的同意用过去完成时 hatte zugestimmt；主句用过去时 konnten。'],
  ['B1','Falls Sie weitere Unterlagen benötigen, sende ich sie Ihnen gern zu.','如果您还需要其他材料，我很乐意发给您。',['邮件','条件句'],'falls 从句动词 benötigen 位于末尾；zusenden 是可分动词，前缀 zu 放主句句末。'],
  ['B1','Die Besprechung wurde verschoben, damit alle Beteiligten teilnehmen können.','会议被改期了，以便所有相关人员都能参加。',['会议','目的'],'被动态用 wurde + Partizip II；damit 从句中的情态动词 können 放末尾。'],
  ['B2','Je früher wir die Freigabe erhalten, desto eher können wir mit der Umsetzung beginnen.','我们越早拿到批准，就越早能开始实施。',['项目管理','比较句'],'je … desto … 构成关联比较；mit der Umsetzung 开始于 mit 支配的第三格。'],
  ['B1','Bitte geben Sie mir Bescheid, sobald die Rückmeldung vom Lieferanten vorliegt.','供应商一有回复，请您告诉我一声。',['邮件','时间从句'],'sobald 从句中动词 vorliegt 放末尾；Bescheid geben 是固定表达。'],
  ['B1','Obwohl das Budget knapp ist, halten wir an den vereinbarten Qualitätsstandards fest.','虽然预算紧张，我们仍坚持约定的质量标准。',['预算','让步'],'obwohl 从句变位动词 ist 放句末；festhalten an 后接第三格。'],
  ['B1','Die neue Arbeitszeitregelung gilt ab dem ersten April für alle Standorte.','新的工作时间规定从四月一日起适用于所有办公地点。',['人事','规定'],'gelten für 表示“适用于”；ab dem ersten April 中日期用第三格。'],
  ['B2','Um Doppelarbeit zu vermeiden, sollten die Zuständigkeiten vor Projektbeginn eindeutig festgelegt werden.','为避免重复劳动，应在项目开始前明确划分职责。',['项目管理','被动态'],'um … zu 表示目的；被动态不定式 werden 与 Partizip II festgelegt 构成句框。'],
  ['B2','Die Kennzahlen deuten darauf hin, dass sich die Kundenzufriedenheit trotz längerer Lieferzeiten verbessert hat.','这些指标表明，尽管交货时间变长，客户满意度仍有所提高。',['数据分析','从句'],'darauf hinweisen 引出 dass 从句；完成时 hat verbessert steht am Satzende。'],
  ['B2','Sofern keine Einwände bestehen, würde ich den Vertrag zur Unterzeichnung weiterleiten.','如果没有异议，我会把合同转交签署。',['合同','委婉表达'],'sofern 引导条件从句；würde 表示委婉建议，zur 是 zu der 的缩合。'],
  ['B2','Die Verantwortung für die Umsetzung liegt bei der Projektleitung, während die Fachabteilung die Ergebnisse überprüft.','实施工作由项目管理负责，专业部门则负责审核结果。',['职责','对比'],'während 在此连接对比主句；liegen bei 表示“由……负责”。'],
  ['B2','Sollten sich die Rahmenbedingungen ändern, stimmen wir den Zeitplan mit Ihnen erneut ab.','如果条件发生变化，我们会再次与您协调时间表。',['客户沟通','条件句'],'倒装的 sollten 从句表达假设条件；sich ändern 是反身动词。'],
  ['B2','Die Maßnahme wurde eingeführt, nachdem die Belegschaft in einer Befragung ihre Zustimmung signalisiert hatte.','员工在调查中表示同意后，这项措施才得以实施。',['变更管理','过去完成时'],'nachdem 从句中更早发生的行为用过去完成时 hatte signalisiert；主句用被动态。'],
])

add('Vorstellungsgespräch', [
  ['A1','Ich heiße Mei und komme aus Shanghai.','我叫梅，来自上海。',['自我介绍','个人信息'],'heißen 和 kommen 分别描述姓名和来源；两个动词由 und 连接。'],
  ['A1','Ich habe in China Betriebswirtschaft studiert.','我在中国学过企业管理。',['教育背景','自我介绍'],'haben + Partizip II studiert 构成现在完成时；地点状语 in China 不改变语序。'],
  ['A1','Ich suche eine Stelle im Kundenservice.','我在找一份客户服务方面的工作。',['求职','岗位'],'suchen 后接第四格；im 是 in dem 的缩合，表示领域。'],
  ['A2','Ich habe mich auf Ihre Stellenausschreibung beworben.','我申请了贵公司的招聘职位。',['申请','礼貌表达'],'sich bewerben auf 支配第四格；完成时用 haben + beworben。'],
  ['A2','In meiner letzten Position war ich für die Terminplanung zuständig.','我在上一份工作中负责安排日程。',['工作经验','职责'],'zuständig sein für 是固定搭配；war 是 sein 的过去时。'],
  ['A2','Was mir an dieser Stelle besonders gefällt, ist die Verbindung aus Technik und Beratung.','我尤其喜欢这个岗位的一点，是它结合了技术与咨询。',['岗位动机','表达观点'],'was 引导的关系从句整体作主语；ist 后接表语。'],
  ['A2','Ich möchte meine Erfahrung gern in Ihr Team einbringen.','我希望把自己的经验贡献给贵团队。',['岗位动机','礼貌表达'],'情态动词 möchte 位于第二位，实义动词 einbringen 放句末。'],
  ['A2','Könnten Sie mir bitte mehr über die Einarbeitung erzählen?','您能给我介绍一下入职培训吗？',['反问面试官','礼貌请求'],'情态动词 könnten 构成礼貌问句；erzählen 后可接 über 短语。'],
  ['B1','In meinem letzten Projekt habe ich die Abstimmung zwischen drei Abteilungen koordiniert.','在上一个项目中，我协调了三个部门之间的沟通。',['项目经验','职责'],'完成时由 habe 和 Partizip II koordiniert 构成；zwischen 在此支配第三格。'],
  ['B1','Eine meiner Stärken ist, komplexe Sachverhalte verständlich zu erklären.','我的优势之一是能把复杂情况解释清楚。',['优势','表达能力'],'eine meiner Stärken 使用复数属格；带 zu 的不定式说明优势内容。'],
  ['B1','Wenn mehrere Aufgaben gleichzeitig anstehen, priorisiere ich nach Dringlichkeit und Wirkung.','如果多项任务同时出现，我会按紧急程度和影响来排序。',['工作方式','优先级'],'wenn 从句动词 anstehen 位于句末；主句动词 priorisiere 位于第二位。'],
  ['B1','Ich habe aus der Rückmeldung gelernt, früher nachzufragen, wenn Anforderungen unklar sind.','我从反馈中学到，需求不明确时要尽早询问。',['反思','沟通'],'lernen 后可接不定式 zu；wenn 从句中变位动词 sind 放句末。'],
  ['B1','Besonders reizt mich an der Position, dass ich eigenständig arbeiten und Verantwortung übernehmen kann.','这个职位尤其吸引我的地方，是我可以独立工作并承担责任。',['岗位动机','从句'],'dass 从句中情态动词 kann 位于句末；并列不定式共用情态动词。'],
  ['B1','Damit die Übergabe reibungslos verlief, habe ich alle offenen Punkte dokumentiert.','为了让交接顺利进行，我记录了所有未解决事项。',['项目经验','目的'],'damit 从句用于表示目的；主句完成时由 habe dokumentiert 构成。'],
  ['B1','Auch unter Zeitdruck achte ich darauf, sorgfältig und nachvollziehbar zu arbeiten.','即使时间紧迫，我也会注意工作细致且有据可查。',['工作方式','抗压'],'darauf achten, etwas zu tun 是固定结构；zu arbeiten 作补足语。'],
  ['B2','Sollte ein Konflikt entstehen, suche ich zunächst das direkte Gespräch mit den Beteiligten.','如果出现冲突，我会先与相关人员直接沟通。',['冲突处理','条件句'],'省略 wenn 的倒装条件句以 sollte 开头，语气较正式。'],
  ['B2','Die Rückmeldung, die ich damals erhielt, hat meine Vorgehensweise nachhaltig verändert.','我当时收到的反馈，长期改变了我的做事方式。',['反思','关系从句'],'关系从句修饰 Rückmeldung；完成时由 hat 与 verändert 构成。'],
  ['B2','Damit Entscheidungen nicht unnötig verzögert werden, kläre ich offene Fragen frühzeitig.','为了避免决策被不必要地拖延，我会尽早澄清未决问题。',['决策','被动态'],'damit 引导目的从句；werden + Partizip II verzögert 构成被动态。'],
  ['B2','Was mich von anderen Bewerbenden unterscheidet, ist die Kombination aus analytischem Denken und praktischer Erfahrung.','我与其他求职者不同之处，在于兼具分析思维与实践经验。',['个人优势','表达观点'],'was 引导的关系从句整体作主语；aus 在 Kombination aus 中支配第三格。'],
  ['B2','Unabhängig davon, wie sich das Aufgabengebiet entwickelt, arbeite ich mich strukturiert in neue Themen ein.','无论职责范围如何发展，我都会有条理地熟悉新主题。',['适应能力','间接问句'],'davon, wie 引出间接问句；反身可分动词 sich einarbeiten 的前缀放句末。'],
])

add('Technisches Deutsch', [
  ['A1','Der Computer ist eingeschaltet, aber der Bildschirm bleibt schwarz.','电脑已经打开了，但屏幕还是黑的。',['设备','故障'],'einschalten 的 Partizip II 是 eingeschaltet；bleiben 表示状态持续。'],
  ['A1','Drücken Sie bitte diese Taste, um das Gerät zu starten.','请按这个按钮启动设备。',['操作说明','设备'],'正式命令式使用动词原形；um … zu 表示目的。'],
  ['A1','Das Kabel liegt unter dem Tisch neben dem Drucker.','电缆在桌子下面，打印机旁边。',['设备','方位'],'静态位置用第三格；unter dem Tisch 和 neben dem Drucker 均描述位置。'],
  ['A2','Die Maschine schaltet sich automatisch ab, wenn die Temperatur zu hoch ist.','温度过高时，机器会自动关闭。',['设备','条件'],'wenn 从句中变位动词 ist 放句末；sich abschalten 是可分反身动词。'],
  ['A2','Bitte prüfen Sie zuerst, ob alle Anschlüsse fest sitzen.','请先检查所有接口是否连接牢固。',['维护','检查'],'ob 引导间接是非问句，变位动词 sitzen 放句末。'],
  ['A2','Wir speichern die Messwerte in einer Tabelle, damit sie später verglichen werden können.','我们把测量值存入表格，以便之后进行比较。',['数据','目的'],'damit 从句中的被动态与情态动词 können 共同置于句末。'],
  ['A2','Das Bauteil passt nicht in die Halterung, weil es zu breit ist.','这个部件装不进支架，因为它太宽了。',['部件','原因'],'weil 从句中 ist 放句末；zu + 形容词表示“过于……”。'],
  ['B1','Bevor Sie die Anlage warten, muss die Stromversorgung unterbrochen werden.','维护设备之前，必须切断电源。',['安全','维护'],'bevor 从句动词 warten 放句末；主句用情态动词加被动态不定式。'],
  ['B1','Die Software zeigt eine Warnung an, sobald ein Grenzwert überschritten wird.','一旦超过限值，软件就会显示警告。',['软件','警告'],'sobald 从句中被动态 wird überschritten 放句末；anzeigen 是可分动词。'],
  ['B1','Wir haben den Fehler eingegrenzt, indem wir die Protokolldatei ausgewertet haben.','我们通过分析日志文件缩小了故障范围。',['故障排查','方法'],'indem 引导方式从句，变位动词放句末；eingegrenzt 是 trennbar 的 Partizip II 形式。'],
  ['B1','Das Gehäuse muss ersetzt werden, obwohl der Sensor noch einwandfrei funktioniert.','尽管传感器仍正常工作，外壳仍必须更换。',['维修','让步'],'obwohl 从句中 funktioniert 放句末；muss ersetzt werden 构成被动态情态结构。'],
  ['B1','Die Messung lässt sich wiederholen, ohne dass das Gerät neu gestartet werden muss.','这项测量可以重复进行，而不必重新启动设备。',['测量','操作'],'sich lassen + 不定式表示可行性；ohne dass 从句中情态被动态置于句末。'],
  ['B2','Damit die Anlage stabil läuft, müssen sämtliche Sensoren regelmäßig kalibriert werden.','为了确保设备稳定运行，所有传感器都必须定期校准。',['维护','被动态'],'damit 引导目的从句；主句用情态动词 müssen 加被动态不定式。'],
  ['B2','Die Daten, anhand derer wir den Fehler lokalisiert haben, stammen aus dem letzten Systemtest.','我们据以定位故障的数据来自上一次系统测试。',['数据分析','关系从句'],'anhand 支配属格；复数关系代词 deren 与前置词合并为 derer。'],
  ['B2','Sollte der Druck unerwartet abfallen, wird das Ventil automatisch geschlossen.','如果压力意外下降，阀门会自动关闭。',['安全','条件句'],'省略 wenn 的倒装条件句；wird geschlossen 是被动态现在时。'],
])

add('Nachhaltigkeit', [
  ['A1','Wir trennen Papier, Glas und Bioabfall zu Hause.','我们在家里把纸张、玻璃和厨余垃圾分类。',['垃圾分类','家庭'],'trennen 在此表示分类；Papier、Glas 和 Bioabfall 是第四格宾语。'],
  ['A1','Ich fahre mit dem Fahrrad zum Markt.','我骑自行车去市场。',['出行','低碳生活'],'mit 支配第三格 dem Fahrrad；zum 是 zu dem 的缩合。'],
  ['A1','Bitte nehmen Sie eine Stofftasche statt einer Plastiktüte.','请您带一个布袋，不要用塑料袋。',['购物','减少塑料'],'statt 在这里支配第二格 einer Plastiktüte；nehmen Sie 是正式命令式。'],
  ['A1','Die Solaranlage auf dem Dach macht warmes Wasser.','屋顶上的太阳能设备可以提供热水。',['能源','住房'],'machen 表示“使……产生”；形容词 warmes 随中性第四格 Wasser 变化。'],
  ['A1','Im Winter heizen wir weniger und ziehen einen warmen Pullover an.','冬天我们少开暖气，多穿一件暖和的毛衣。',['节能','季节'],'anziehen 是可分动词；第二个并列分句中前缀 an 放句末。'],
  ['A2','Weil die Bahn heute zuverlässig fährt, lasse ich das Auto stehen.','因为今天火车运行可靠，我就不开车了。',['公共交通','原因'],'weil 从句变位动词 fährt 放句末；stehen lassen 表示“把……留着不开”。'],
  ['A2','Der Verein organisiert eine Reparaturwerkstatt, in der alte Geräte wieder nutzbar gemacht werden.','协会组织了一个维修工坊，让旧设备重新变得可用。',['维修','循环利用'],'关系从句中 in der 指代阴性 Werkstatt；werden gemacht 构成被动态。'],
  ['A2','Wenn wir den Verbrauch senken, sparen wir Energie und Kosten.','如果我们降低消耗，就能节省能源和成本。',['节能','条件句'],'wenn 从句中 senken 放句末；主句变位动词 sparen 位于第二位。'],
  ['B1','Obwohl Mehrwegflaschen zunächst mehr kosten, sind sie langfristig oft die bessere Wahl.','虽然可重复使用的瓶子起初更贵，但从长远看往往是更好的选择。',['循环利用','比较'],'obwohl 从句动词 kosten 位于末尾；比较级 mehr 修饰 kosten 的数量。'],
  ['B1','Die Stadt fördert den Ausbau von Radwegen, damit mehr Menschen sicher pendeln können.','市政府支持扩建自行车道，以便更多人可以安全通勤。',['城市规划','交通'],'damit 从句表示目的，情态动词 können 放末尾；den Ausbau 为第四格。'],
  ['B1','Wer Lebensmittel richtig lagert, muss weniger wegwerfen.','妥善储存食物的人，就能少扔掉一些。',['减少浪费','关系代词'],'wer 引导泛指关系从句；主句用情态动词 müssen 加不定式。'],
  ['B2','Damit klimafreundliche Angebote im Alltag genutzt werden, müssen sie bezahlbar und zuverlässig sein.','要让低碳服务在日常生活中得到使用，它们就必须价格合理且可靠。',['气候','被动态'],'damit 引导目的从句；genutzt werden 是被动态不定式结构。'],
  ['B2','Je länger ein Produkt repariert werden kann, desto geringer fällt sein ökologischer Fußabdruck aus.','一件产品可维修使用的时间越长，它的生态足迹就越小。',['循环经济','比较句'],'je … desto … 构成关联比较；ausfallen 是可分动词，前缀 aus 放句末。'],
  ['B2','Die Umstellung auf erneuerbare Energien gelingt nur, wenn Netze und Speicher rechtzeitig ausgebaut werden.','只有及时扩建电网和储能设施，向可再生能源转型才能成功。',['能源转型','条件句'],'wenn 从句动词被动态 ausgebaut werden 放句末；gelingen 后接第三格隐含受事。'],
  ['B2','Anstatt lediglich den Energieverbrauch zu senken, sollte die Kommune auch Anreize für klimafreundliche Mobilität schaffen.','市政当局除了降低能耗，也应为低碳出行创造激励条件。',['城市政策','不定式'],'anstatt … zu 引导补充性不定式结构；sollte 表达建议，情态动词框住 schaffen。'],
])

export const sentenceLibrary: LearningSentence[] = library
