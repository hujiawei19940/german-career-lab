import type { CourseExampleSentence, CourseExercise, CourseLesson, CourseVocabularyItem } from '../types/course'

type VocabularyRow = [string, string, CourseVocabularyItem['partOfSpeech'], string, string, CourseVocabularyItem['article']?, string?]
type ExampleRow = [string, string, string]

function words(prefix: string, rows: VocabularyRow[]): CourseVocabularyItem[] {
  return rows.map(([german,chinese,partOfSpeech,exampleGerman,exampleChinese,article,plural],index)=>({id:prefix+'-v'+String(index+1).padStart(2,'0'),german,chinese,partOfSpeech,exampleGerman,exampleChinese,...(article?{article}:{}),...(plural?{plural}:{})}))
}
function examples(prefix: string, rows: ExampleRow[]): CourseExampleSentence[] {
  return rows.map(([german,chinese,grammarNote],index)=>({id:prefix+'-ex'+(index+1),german,chinese,grammarNote}))
}
function mc(id:string,prompt:string,choices:string[],correctIndex:number,choiceExplanations:string[],explanation:string,answerGerman:string):CourseExercise {
  return {id,type:'multiple-choice',prompt,choices,correctIndex,choiceExplanations,explanation,answerGerman}
}
function fill(id:string,prompt:string,beforeBlank:string,afterBlank:string,acceptedAnswers:string[],hint:string,explanation:string,answerGerman:string):CourseExercise {
  return {id,type:'fill-blank',prompt,beforeBlank,afterBlank,acceptedAnswers,hint,explanation,answerGerman}
}
function order(id:string,prompt:string,tokens:{id:string;text:string}[],answerTokenIds:string[],explanation:string,answerGerman:string):CourseExercise {
  return {id,type:'sentence-order',prompt,tokens,answerTokenIds,explanation,answerGerman}
}

export const a2Lessons: CourseLesson[] = [
  {
    id:'a2-alltag-tagesablauf',title:'Alltag und Tagesablauf',subtitle:'日常生活与一天的安排',estimatedMinutes:28,level:'A2',
    goals:{understand:['描述日常作息的常见时间表达。','掌握可分动词在主句、问句和从句中的词序。'],canDo:['按时间顺序介绍自己的一天。','询问他人的日程并谈论固定习惯。']},
    grammar:[
      {heading:'可分动词的构成与主句位置',explanation:'可分动词由一个可分前缀和动词组成，例如 aufstehen（起床）、einkaufen（购物）。在现在时主句中，变位动词放在第二位，可分前缀移到句末：Ich stehe früh auf. 前缀和变位动词之间可以放入时间、地点等句子成分。',formula:'主语 + 变位动词 + … + 可分前缀',table:{headers:['不定式','主语','变位动词','句末前缀'],rows:[['aufstehen','Ich','stehe','auf.'],['einkaufen','Wir','kaufen','ein.'],['anrufen','Sie','ruft','an.'],['anfangen','Der Kurs','fängt','an.']]},note:'部分前缀通常可分，如 auf-, an-, ein-, mit-, ab-, vor-。本课先掌握这些常见动词。'},
      {heading:'时间表达与句子框架',explanation:'表示“几点”常用 um + 时间，如 um sieben Uhr；表示某个时段可用 am Morgen、am Nachmittag。时间短语放在句首时，仍遵循动词第二位：Am Morgen stehe ich früh auf.。',formula:'时间 + 变位动词 + 主语 + … + 前缀。'},
      {heading:'从句和不定式中的前缀',explanation:'在由 weil、dass 等引导的从句中，可分动词的变位形式移到从句末尾，前缀与动词重新合在一起：…, weil ich früh aufstehe.。带情态动词时，可分动词用不定式并保持合写：Ich muss früh aufstehen.。',note:'不要把主句的“句末前缀”规则套到 weil 从句里；从句末尾写成完整动词 aufstehe。'},
    ],
    commonMistakes:[
      {incorrect:'Ich aufstehe um sechs Uhr.',correct:'Ich stehe um sechs Uhr auf.',explanation:'现在时主句中，变位部分 stehe 放第二位，前缀 auf 放句末。'},
      {incorrect:'Morgen ich rufe meine Kollegin an.',correct:'Morgen rufe ich meine Kollegin an.',explanation:'Morgen 占句首位置后，变位动词 rufe 紧接着放在第二位。'},
      {incorrect:'…, weil ich stehe früh auf.',correct:'…, weil ich früh aufstehe.',explanation:'weil 从句中变位动词移到末尾，前缀与动词合写。'},
    ],
    vocabulary:words('a2-tagesablauf',[
      ['aufstehen','起床','verb','Ich stehe an Werktagen um sieben Uhr auf.','工作日我七点起床。'],
      ['aufwachen','醒来','verb','Am Sonntag wache ich später auf.','星期天我醒得晚一些。'],
      ['sich anziehen','穿衣服','verb','Nach dem Duschen zieht sich Tom an.','洗完澡后，汤姆穿上衣服。'],
      ['anfangen','开始','verb','Der Deutschkurs fängt um neun Uhr an.','德语课九点开始。'],
      ['einkaufen','购物','verb','Auf dem Heimweg kaufe ich noch ein.','回家路上我还要去买些东西。'],
      ['der Wecker','闹钟','noun','Mein Wecker klingelt jeden Morgen um sechs.','我的闹钟每天早上六点响。','der','die Wecker'],
      ['das Frühstück','早餐','noun','Zum Frühstück esse ich Brot und Obst.','早餐我吃面包和水果。','das','die Frühstücke'],
      ['die Pause','休息时间','noun','In der Mittagspause gehe ich kurz spazieren.','午休时我会短暂散步。','die','die Pausen'],
      ['der Feierabend','下班后的休息时间','noun','Nach Feierabend treffe ich oft Freunde.','下班后我常和朋友见面。','der','die Feierabende'],
      ['der Tagesablauf','日常作息','noun','Mein Tagesablauf ist unter der Woche ziemlich regelmäßig.','工作日我的作息相当规律。','der','die Tagesabläufe'],
      ['vormittags','上午','phrase','Vormittags arbeite ich meistens im Büro.','上午我通常在办公室工作。'],
      ['pünktlich','准时的','adjective','Der Bus kommt heute pünktlich an.','公交车今天准时到达。'],
    ]),
    examples:examples('a2-tagesablauf',[
      ['Jeden Morgen stehe ich um Viertel nach sechs auf.','我每天早上六点一刻起床。','时间短语置于句首；变位动词 stehe 在第二位，前缀 auf 在句末。'],
      ['Nach dem Frühstück zieht meine Tochter ihre Jacke an.','早餐后，我女儿穿上她的夹克。','可分动词 anziehen 变位为 zieht，前缀 an 放到句末。'],
      ['Der Sprachkurs fängt nächste Woche am Montag an.','语言课下周一开始。','anfangen 的第三人称单数是 fängt an，词干元音 a 变为 ä。'],
      ['Rufst du deine Mutter heute Abend an?','你今晚给妈妈打电话吗？','是非问句变位动词 Rufst 放句首；可分前缀 an 仍在句末。'],
      ['Ich gehe früh schlafen, weil ich morgen um fünf Uhr aufstehen muss.','我早早去睡，因为明天五点必须起床。','weil 从句中 muss 在末尾；情态动词前的可分动词以完整不定式 aufstehen 出现。'],
    ]),
    exercises:[
      mc('a2-l1-q1','选择词序正确的句子：',['Ich stehe um sieben Uhr auf.','Ich aufstehe um sieben Uhr.','Ich stehe auf um sieben Uhr.'],0,['正确。stehe 在第二位，前缀 auf 在句末。','主句不能把完整不定式 aufstehe 放在主语后。','前缀不能放在时间短语之前；应放主句末尾。'],'可分动词在主句中拆开：变位部分在第二位，前缀在句末。','Ich stehe um sieben Uhr auf.'),
      mc('a2-l1-q2','用 Morgen 开头时，选择正确语序：',['Morgen ich rufe den Arzt an.','Morgen rufe ich den Arzt an.','Morgen anrufe ich den Arzt.'],1,['Morgen 后面应立即接变位动词。','正确。Morgen 为第一成分，rufe 为第二位，an 在句末。','主句中不可把可分前缀提前与变位动词合写。'],'句首时间成分不改变动词第二位规则。','Morgen rufe ich den Arzt an.'),
      fill('a2-l1-q3','补全“课程八点开始”：','Der Kurs ',' um acht Uhr an.',['fängt','faengt'],'anfangen 的第三人称单数会发生 a → ä。','anfangen 的变位是 fängt；可分前缀 an 放在主句句末。','Der Kurs fängt um acht Uhr an.'),
      fill('a2-l1-q4','补全 weil 从句：','…, weil ich früh ','.',['aufstehe'],'从句中，可分动词要合写并放在末尾。','weil 从句的变位动词在句末；auf- 与 stehe 合写为 aufstehe。','…, weil ich früh aufstehe.'),
      order('a2-l1-q5','把词语排成一个关于日常作息的句子：',[{id:'a',text:'um sechs Uhr'},{id:'b',text:'Ich'},{id:'c',text:'auf.'},{id:'d',text:'stehe'}],['b','d','a','c'],'主句顺序为 Ich（第一成分）+ stehe（第二位）+ 时间 + 前缀 auf。','Ich stehe um sechs Uhr auf.'),
    ],
  },
  {
    id:'a2-perfekt',title:'Vergangenheit: Perfekt',subtitle:'过去时：完成时 Perfekt',estimatedMinutes:32,level:'A2',
    goals:{understand:['掌握口语叙述过去事情时常用的 Perfekt 结构。','理解 Partizip II 的常见构成方式，以及 haben/sein 的基本选择。'],canDo:['介绍昨天或周末做过的事情。','正确把助动词放在第二位、把 Partizip II 放句末。']},
    grammar:[
      {heading:'Perfekt 的基本结构',explanation:'Perfekt 由现在时助动词 haben 或 sein 加 Partizip II（第二分词）构成。口语中常用它叙述已经发生的事情。助动词随主语变位并处于主句第二位；Partizip II 通常放句末。',formula:'主语 + haben/sein（变位）+ … + Partizip II。',table:{headers:['主语','助动词','其他成分','Partizip II（句末）'],rows:[['Ich','habe','gestern lange','gearbeitet.'],['Wir','haben','einen Film','gesehen.'],['Sie','ist','nach Hause','gegangen.']]},note:'可分动词的过去分词通常把 ge 放在前缀和词干之间：einkaufen → eingekauft。'},
      {heading:'haben 还是 sein？',explanation:'大多数动词用 haben。常见用 sein 的情况包括：主语从一个地点移动到另一个地点（gehen、fahren、kommen），状态发生变化（aufwachen、einschlafen），以及 sein、bleiben、werden 本身。不能简单地把“所有移动动词”都归为 sein；具体动词和用法需要一起记忆。',table:{headers:['助动词','常见情况','例子'],rows:[['haben','多数及物动词；大多数活动','Ich habe eine E-Mail geschrieben.'],['sein','位移、状态变化；sein / bleiben / werden','Wir sind spät angekommen.'],['haben','有些强调活动本身的动词','Sie hat den ganzen Abend getanzt.']]},note:'tanzen 常用 haben；特定语境中也会见到 sein。初学阶段先记常用表达，不要只按是否“有运动”判断。'},
      {heading:'Partizip II 的构成',explanation:'规则动词常用 ge- + 词干 + -t：machen → gemacht；若词干以 -d 或 -t 结尾，常加 -et：arbeiten → gearbeitet；以 -ieren 结尾的动词通常不加 ge：studieren → studiert；不可分前缀 be-, ver-, er-, ent- 等后通常不加 ge：besuchen → besucht；不规则动词常以 -en 结尾并可能改变词干：sehen → gesehen。',formula:'规则：ge + 词干 + t · 不规则：常见 ge + 变化词干 + en · -ieren / 不可分前缀：通常无 ge。'},
    ],
    commonMistakes:[
      {incorrect:'Gestern ich habe lange gearbeitet.',correct:'Gestern habe ich lange gearbeitet.',explanation:'Gestern 占句首位置后，变位助动词 habe 应放第二位。'},
      {incorrect:'Wir haben nach Berlin gefahren.',correct:'Wir sind nach Berlin gefahren.',explanation:'fahren 表示从一处到另一处的移动时通常使用 sein。'},
      {incorrect:'Er hat seine Freundin angerufen gestern.',correct:'Er hat gestern seine Freundin angerufen.',explanation:'Partizip II 通常放在主句末尾；时间状语可以放在它前面。'},
    ],
    vocabulary:words('a2-perfekt',[
      ['arbeiten','工作','verb','Ich habe gestern bis fünf Uhr gearbeitet.','我昨天工作到五点。'],
      ['machen','做','verb','Was hast du am Wochenende gemacht?','你周末做了什么？'],
      ['besuchen','拜访 / 参观','verb','Wir haben unsere Freunde besucht.','我们拜访了朋友。'],
      ['fahren','乘车 / 驾车','verb','Sie ist mit dem Zug nach Bonn gefahren.','她乘火车去了波恩。'],
      ['bleiben','停留 / 留下','verb','Ich bin am Sonntag zu Hause geblieben.','我星期天待在家里。'],
      ['aufstehen','起床','verb','Er ist heute sehr früh aufgestanden.','他今天起得很早。'],
      ['schreiben','写','verb','Mina hat eine Nachricht geschrieben.','米娜写了一条消息。'],
      ['ankommen','到达','verb','Der Zug ist pünktlich angekommen.','火车准时到达了。'],
      ['der Ausflug','短途旅行','noun','Unser Ausflug hat viel Spaß gemacht.','我们的短途旅行很开心。','der','die Ausflüge'],
      ['die Nachricht','消息','noun','Ich habe deine Nachricht gelesen.','我读了你的消息。','die','die Nachrichten'],
      ['das Wochenende','周末','noun','Am Wochenende haben wir Freunde getroffen.','周末我们见了朋友。','das','die Wochenenden'],
      ['gestern','昨天','phrase','Gestern habe ich zu Hause gekocht.','昨天我在家做了饭。'],
    ]),
    examples:examples('a2-perfekt',[
      ['Ich habe gestern meine Großeltern angerufen.','我昨天给祖父母打了电话。','anrufen 的 Partizip II 是 angerufen；助动词 habe 在第二位，分词在句末。'],
      ['Am Samstag sind wir an den See gefahren.','星期六我们去了湖边。','fahren 表示前往某地时用 sein；时间短语在句首后，sind 位于第二位。'],
      ['Sie hat für die Prüfung viel gelernt.','她为考试学了很多。','规则动词 lernen 的 Partizip II 是 gelernt，Perfekt 中放在句末。'],
      ['Mein Bruder ist um Mitternacht eingeschlafen.','我弟弟半夜睡着了。','einschlafen 表示状态变化，使用 sein；可分动词的 ge 插在 ein 与词干之间。'],
      ['Wir haben den neuen Film gesehen und danach darüber gesprochen.','我们看了那部新电影，之后还谈了谈。','sehen 的不规则分词是 gesehen；sprechen 的分词是 gesprochen，两个分句共用助动词 haben。'],
    ]),
    exercises:[
      mc('a2-l2-q1','选择助动词正确的句子：',['Ich habe nach Hause gegangen.','Ich bin nach Hause gegangen.','Ich ist nach Hause gegangen.'],1,['gehen 表示移动到某处，这里通常用 sein。','正确。第一人称单数的 sein 是 bin。','ich 不能与 ist 搭配；ist 对应 er/sie/es。'],'gehen 描述从一处到另一处的移动，Perfekt 通常用 sein + gegangen。','Ich bin nach Hause gegangen.'),
      mc('a2-l2-q2','选择 besuchen 的正确 Partizip II：',['gebesucht','besucht','besuchen'],1,['不可分前缀 be- 后通常不加 ge。','正确。besuchen → besucht。','besuchen 是不定式，Perfekt 需要 Partizip II。'],'带不可分前缀 be- 的动词通常不加 ge：besuchen → besucht。','Wir haben unsere Freunde besucht.'),
      fill('a2-l2-q3','填入 arbeiten 的 Partizip II：','Wir haben gestern viel ','.',['gearbeitet'],'规则动词常见结构是 ge + 词干 + t。','arbeiten 的 Partizip II 为 gearbeitet；助动词 haben 已经给出。','Wir haben gestern viel gearbeitet.'),
      fill('a2-l2-q4','填入 fahren 的正确助动词：','Sie ',' gestern nach Leipzig gefahren.',['ist'],'这里 fahren 表示前往另一个城市。','表示去往某地时，fahren 通常与 sein 搭配；第三人称单数是 ist。','Sie ist gestern nach Leipzig gefahren.'),
      order('a2-l2-q5','排成正确的 Perfekt 句子：',[{id:'a',text:'geschrieben.'},{id:'b',text:'eine E-Mail'},{id:'c',text:'hat'},{id:'d',text:'Mara'}],['d','c','b','a'],'助动词 hat 在第二位；直接宾语在中间，Partizip II geschrieben 放句末。','Mara hat eine E-Mail geschrieben.'),
    ],
  },
  {
    id:'a2-modalverben',title:'Modalverben',subtitle:'情态动词与日常表达',estimatedMinutes:31,level:'A2',
    goals:{understand:['掌握六个常见情态动词的现在时形式。','理解能力、许可、义务、建议、意愿和喜好的语气差别。'],canDo:['礼貌地提出请求、说明规则和表达计划。','在情态动词句子中把主要动词放在句末不定式位置。']},
    grammar:[
      {heading:'六个情态动词的常见含义与变位',explanation:'情态动词与另一个动词搭配时，情态动词按主语变位，主要动词保持不定式并放在句末。六个动词的 ich 和 er/sie/es 形式通常没有 -e 或 -t 词尾，部分单数形式还会改变词干元音。',table:{headers:['主语','müssen','können','dürfen','sollen','wollen','mögen'],rows:[['ich','muss','kann','darf','soll','will','mag'],['du','musst','kannst','darfst','sollst','willst','magst'],['er/sie/es','muss','kann','darf','soll','will','mag'],['wir','müssen','können','dürfen','sollen','wollen','mögen'],['ihr','müsst','könnt','dürft','sollt','wollt','mögt'],['sie/Sie','müssen','können','dürfen','sollen','wollen','mögen']]},note:'mögen 常和名词搭配表示“喜欢”；möchte（mögen 的第二虚拟式）常用于礼貌表达“想要”，如 Ich möchte einen Tee.'},
      {heading:'句子结构：情态动词变位，主要动词在句末',explanation:'在陈述句中，变位的情态动词占第二位，主要动词以不定式放在句末。是非问句把情态动词移到句首；W-问句把疑问词放句首，情态动词紧跟其后。',formula:'主语 + 情态动词（变位）+ … + 主要动词（不定式）。'},
      {heading:'表达意思的差别',explanation:'müssen 表示必要或义务；nicht müssen 表示“不必”，不是“禁止”。dürfen 表示许可，dürfen nicht 表示“不允许”。können 表示能力或可能性；sollen 常表达建议、指示或他人要求；wollen 表达明确意愿；mögen 表达喜好。说礼貌请求或点单时常用 möchte。'},
    ],
    commonMistakes:[
      {incorrect:'Ich muss heute arbeiten muss.',correct:'Ich muss heute arbeiten.',explanation:'情态动词已经变位，主要动词用不定式放在句末，不再重复变位。'},
      {incorrect:'Du kann heute kommen.',correct:'Du kannst heute kommen.',explanation:'können 的 du 形式是不规则的 kannst。'},
      {incorrect:'Du darfst hier nicht parken.（想表达“你不必停车”）',correct:'Du musst hier nicht parken.',explanation:'dürfen nicht 是禁止；müssen nicht 才表示没有必要。'},
    ],
    vocabulary:words('a2-modalverben',[
      ['müssen','必须 / 不得不','verb','Ich muss morgen früh aufstehen.','我明天必须早起。'],
      ['können','能够 / 可以','verb','Können Sie mir bitte helfen?','您能帮我一下吗？'],
      ['dürfen','被允许 / 可以','verb','Darf ich hier kurz warten?','我可以在这里等一会儿吗？'],
      ['sollen','应该 / 据说','verb','Du sollst heute deine Ärztin anrufen.','你今天应该给医生打电话。'],
      ['wollen','想要 / 打算','verb','Wir wollen im Sommer nach Wien fahren.','我们打算夏天去维也纳。'],
      ['mögen','喜欢','verb','Meine Tochter mag klassische Musik.','我女儿喜欢古典音乐。'],
      ['die Erlaubnis','许可','noun','Haben wir die Erlaubnis, den Raum zu benutzen?','我们获准使用这个房间了吗？','die','die Erlaubnisse'],
      ['die Möglichkeit','可能性 / 机会','noun','Gibt es eine Möglichkeit, online zu bezahlen?','有网上付款的方式吗？','die','die Möglichkeiten'],
      ['der Termin','预约 / 约定时间','noun','Ich muss heute einen Termin vereinbaren.','我今天必须预约。','der','die Termine'],
      ['die Regel','规定 / 规则','noun','Im Zug darf man hier nicht rauchen.','在火车上这里不允许吸烟。','die','die Regeln'],
      ['möchten','想要（礼貌）','verb','Ich möchte einen Kaffee, bitte.','请给我一杯咖啡。'],
    ]),
    examples:examples('a2-modalverben',[
      ['Ich muss heute länger arbeiten.','我今天必须多工作一会儿。','muss 是变位情态动词；arbeiten 以不定式放句末。'],
      ['Darf ich das Fenster öffnen?','我可以打开窗户吗？','是非问句把情态动词 Darf 放在句首；öffnen 位于句末。'],
      ['Du kannst den Bus nehmen, wenn du möchtest.','如果你愿意，可以坐公交车。','主句中 kannst 在第二位，nehmen 放句末；wenn 从句中 möchtest 放句末。'],
      ['Die Ärztin sagt, ich soll mehr Wasser trinken.','医生说我应该多喝水。','sollen 表示他人的建议；主要动词 trinken 放在句末。'],
      ['Wir möchten am Wochenende unsere Freunde besuchen.','我们想在周末拜访朋友。','möchten 是礼貌表达意愿的常见形式；不定式 besuchen 位于句末。'],
    ]),
    exercises:[
      mc('a2-l3-q1','在图书馆表示“你们必须安静”，选哪句？',['Ihr dürft leise sein.','Ihr müsst leise sein.','Ihr wollt leise sein.'],1,['dürfen 表示许可，不表达必须。','正确。müssen 表示必要或规定。','wollen 表示意愿，不表示规则要求。'],'表示规则或必要性时用 müssen；ihr 的形式是 müsst。','Ihr müsst leise sein.'),
      mc('a2-l3-q2','选择“我不必今天工作”的正确表达：',['Ich darf heute nicht arbeiten.','Ich muss heute nicht arbeiten.','Ich kann heute nicht arbeiten.'],1,['dürfen nicht 表示不允许工作。','正确。müssen nicht 表示没有必要。','können nicht 表示不能工作或没有能力。'],'否定情态含义很重要：nicht müssen = 不必；nicht dürfen = 不允许。','Ich muss heute nicht arbeiten.'),
      fill('a2-l3-q3','填入 können 与 er 搭配的形式：','Er ',' heute länger bleiben.',['kann'],'情态动词的第三人称单数常与 ich 形式相同。','können 的 er 形式为 kann；主要动词 bleiben 放句末。','Er kann heute länger bleiben.'),
      fill('a2-l3-q4','填入句末的不定式：','Wir wollen am Samstag Tennis ','.',['spielen'],'情态动词后，主要动词用不定式。','wollen 已经变位；spielen 保持不定式并放在句末。','Wir wollen am Samstag Tennis spielen.'),
      order('a2-l3-q5','排成一个礼貌请求：',[{id:'a',text:'helfen?'},{id:'b',text:'Sie'},{id:'c',text:'Können'},{id:'d',text:'mir'}],['c','b','d','a'],'是非问句中情态动词 Können 放句首；helfen 用不定式放句末。','Können Sie mir helfen?'),
    ],
  },
  {
    id:'a2-dativ',title:'Dativ',subtitle:'第三格与间接宾语',estimatedMinutes:32,level:'A2',
    goals:{understand:['掌握第三格定冠词、不定冠词和人称代词的形式。','认识常见要求第三格的动词，并将第三格与第四格区分开。'],canDo:['谈论帮助、感谢、归属和喜好。','用第三格表达动作的接受者或受益者。']},
    grammar:[
      {heading:'第三格的用途',explanation:'第三格（Dativ）常表示动作的接受者或受益者，也由一些特定动词要求。用 wem?（给谁/对谁？）可帮助识别第三格。geben 等动词可同时带第三格接受者和第四格事物：Ich gebe dem Kind einen Apfel.。',formula:'主语 + 动词 + 第三格（给谁）+ 第四格（给什么），若两者都是名词。'},
      {heading:'定冠词与不定冠词的变化',explanation:'第三格定冠词形式为 dem（阳性/中性）、der（阴性）、den（复数）。复数名词若尚未以 -n 或 -s 结尾，通常在第三格再加 -n：mit den Kindern。定冠词之后的复数词尾变化要与名词形式一起学习。',table:{headers:['性 / 数','定冠词 + 名词','不定冠词 + 名词'],rows:[['阳性','dem Mann','einem Mann'],['阴性','der Frau','einer Frau'],['中性','dem Kind','einem Kind'],['复数','den Kindern','—']]}},
      {heading:'第三格人称代词',explanation:'当第三格对象是人称代词时，使用 mir、dir、ihm、ihr、uns、euch、ihnen 或 Ihnen。Ihnen（您/你们）要大写。动词 helfen、danken、gefallen、gehören 和 antworten 通常直接支配第三格。',table:{headers:['主格','第三格','例子'],rows:[['ich','mir','Kannst du mir helfen?'],['du','dir','Ich danke dir.'],['er / es','ihm','Das gehört ihm.'],['sie','ihr','Der Film gefällt ihr.'],['wir','uns','Die Lehrerin antwortet uns.'],['Sie','Ihnen','Das gefällt Ihnen.']]},note:'helfen 不用第四格：Ich helfe dem Nachbarn / Ich helfe ihm。'},
    ],
    commonMistakes:[
      {incorrect:'Ich helfe den Frau.',correct:'Ich helfe der Frau.',explanation:'helfen 支配第三格；阴性第三格定冠词是 der。'},
      {incorrect:'Das Geschenk gehört er.',correct:'Das Geschenk gehört ihm.',explanation:'gehören 的所属对象用第三格；er 的第三格是 ihm。'},
      {incorrect:'Ich spreche mit die Kollegin.',correct:'Ich spreche mit der Kollegin.',explanation:'mit 固定支配第三格；阴性 die 在第三格变为 der。'},
    ],
    vocabulary:words('a2-dativ',[
      ['helfen','帮助','verb','Kannst du mir bei der Aufgabe helfen?','你能帮我做这道题吗？'],
      ['danken','感谢','verb','Wir danken Ihnen für Ihre Geduld.','我们感谢您的耐心。'],
      ['gefallen','使……喜欢','verb','Die neue Wohnung gefällt meiner Schwester.','我姐姐喜欢这套新公寓。'],
      ['gehören','属于','verb','Wem gehört dieser Regenschirm?','这把雨伞是谁的？'],
      ['antworten','回答','verb','Der Kundenservice antwortet dem Mann sofort.','客服马上回复那位先生。'],
      ['der Nachbar','邻居（男）','noun','Ich helfe dem Nachbarn mit den Taschen.','我帮邻居拿袋子。','der','die Nachbarn'],
      ['die Kollegin','女同事','noun','Ich schreibe der Kollegin eine Nachricht.','我给女同事写了一条消息。','die','die Kolleginnen'],
      ['das Kind','孩子','noun','Die Jacke gehört dem Kind.','这件夹克是这个孩子的。','das','die Kinder'],
      ['Eltern','父母','noun','Wir schenken den Eltern Blumen.','我们送花给父母。','die','die Eltern'],
      ['der Schlüssel','钥匙','noun','Der Schlüssel gehört meinem Bruder.','这把钥匙是我哥哥的。','der','die Schlüssel'],
      ['mit','和 / 用','phrase','Ich fahre mit meiner Freundin zum Markt.','我和朋友一起去市场。'],
    ]),
    examples:examples('a2-dativ',[
      ['Der Arzt hilft dem Patienten.','医生帮助这位病人。','helfen 支配第三格；阳性 dem Patienten 是第三格形式。'],
      ['Kannst du mir bitte die Adresse schicken?','你能把地址发给我吗？','mir 是接收者，使用第三格；die Adresse 是第四格事物。'],
      ['Die Musik gefällt meiner Mutter sehr.','我妈妈很喜欢这段音乐。','gefallen 的喜欢者用第三格；meine Mutter 在第三格变为 meiner Mutter。'],
      ['Wir danken unseren Gästen für ihren Besuch.','我们感谢客人们的到来。','danken 要求第三格；复数 unseren Gästen 加 -n。'],
      ['Der Schlüssel gehört Ihnen, Frau Bauer.','这把钥匙是您的，鲍尔女士。','gehören 后的人用第三格；正式代词 Ihnen 要大写。'],
    ]),
    exercises:[
      mc('a2-l4-q1','选择第三格定冠词：Ich helfe ___ Frau.',['die','der','den'],1,['die 是阴性主格/第四格形式。','正确。阴性第三格为 der。','den 常用于阳性第四格或复数第三格。'],'helfen 支配第三格；Frau 是阴性，第三格定冠词为 der。','Ich helfe der Frau.'),
      mc('a2-l4-q2','“你能帮我吗？”选择正确的人称代词：',['Kannst du mich helfen?','Kannst du mir helfen?','Kannst du mein helfen?'],1,['mich 是第四格；helfen 不支配第四格。','正确。ich 的第三格是 mir。','mein 是物主限定词，不是这里需要的人称代词。'],'helfen 后使用第三格人称代词 mir。','Kannst du mir helfen?'),
      fill('a2-l4-q3','填入人称代词 er 的第三格：','Das Fahrrad gehört ','.',['ihm'],'gehören 后的所属人用第三格。','er 的第三格形式是 ihm。','Das Fahrrad gehört ihm.'),
      fill('a2-l4-q4','填入阴性名词 Kollegin 的第三格定冠词：','Ich spreche mit ',' Kollegin.',['der'],'介词 mit 支配第三格。','阴性名词的第三格定冠词是 der。','Ich spreche mit der Kollegin.'),
      order('a2-l4-q5','排成一个使用第三格和第四格的句子：',[{id:'a',text:'einen Kaffee.'},{id:'b',text:'dem Gast'},{id:'c',text:'Die Kellnerin gibt'}],['c','b','a'],'geben 可带第三格接受者（dem Gast）和第四格事物（einen Kaffee）。','Die Kellnerin gibt dem Gast einen Kaffee.'),
    ],
  },
  {
    id:'a2-wechselpraepositionen',title:'Wechselpräpositionen',subtitle:'双向介词与地点、方向',estimatedMinutes:34,level:'A2',
    goals:{understand:['认识九个常见 Wechselpräpositionen。','根据问题 Wo?（在哪里）和 Wohin?（到哪里）选择第三格或第四格。'],canDo:['描述家具、人物和物品所在的位置。','说明把物品放到哪里或前往何处。']},
    grammar:[
      {heading:'九个双向介词',explanation:'in、an、auf、unter、über、vor、hinter、neben、zwischen 可与第三格或第四格连用。问 Wo?（位置在哪里）时用第三格；问 Wohin?（目标到哪里）时用第四格。关键是句子表达位置，还是朝一个目标移动/放置，而不是物体有没有运动。',table:{headers:['介词','大致含义','位置：Wo? + Dativ','方向：Wohin? + Akkusativ'],rows:[['in','在……里 / 进入','im Zimmer','ins Zimmer'],['an','在边上 / 靠着','an der Wand','an die Wand'],['auf','在表面上 / 到表面上','auf dem Tisch','auf den Tisch'],['unter','在……下面','unter dem Bett','unter das Bett'],['über','在……上方','über dem Sofa','über das Sofa'],['vor','在……前面','vor der Tür','vor die Tür'],['hinter','在……后面','hinter dem Haus','hinter das Haus'],['neben','在……旁边','neben dem Fenster','neben das Fenster'],['zwischen','在两者之间','zwischen den Stühlen','zwischen die Stühle']]},note:'im = in dem；ins = in das；am = an dem；ans = an das。缩合形式仍保留原来的格。'},
      {heading:'位置和目的地的对比',explanation:'静态位置用第三格：Das Bild hängt an der Wand.（画挂在墙上）。把画挂到墙上的动作有明确目标，使用第四格：Ich hänge das Bild an die Wand.。同样，Ich laufe im Park 描述在公园里跑；Ich laufe in den Park 描述跑进公园。',formula:'Wo? + Dativ：Die Tasse steht auf dem Tisch.\nWohin? + Akkusativ：Ich stelle die Tasse auf den Tisch.'},
      {heading:'位置动词与放置动词',explanation:'stehen、liegen、sitzen 等常描述已经形成的位置，常与第三格地点短语搭配。stellen、legen、setzen 等表示把东西放到某处，通常与第四格目标短语搭配。介词的格仍由 Wo?/Wohin? 关系决定。',note:'方向并非一定要有“走路”动作：把书放到桌上 Ich lege das Buch auf den Tisch. 同样是 Wohin?，因此用第四格。'},
    ],
    commonMistakes:[
      {incorrect:'Das Buch liegt auf den Tisch.',correct:'Das Buch liegt auf dem Tisch.',explanation:'问 Wo liegt das Buch? 是位置描述，auf 后用第三格 dem。'},
      {incorrect:'Ich stelle die Lampe neben dem Bett.',correct:'Ich stelle die Lampe neben das Bett.',explanation:'stellen 表示把灯放到某处，目标回答 Wohin?，所以用第四格。'},
      {incorrect:'Die Kinder spielen in den Garten.',correct:'Die Kinder spielen im Garten.',explanation:'如果孩子已经在花园里玩，回答 Wo?，使用第三格 im Garten。'},
    ],
    vocabulary:words('a2-wechselpraepositionen',[
      ['in','在……里面 / 进入','phrase','Die Kinder spielen im Garten.','孩子们在花园里玩。'],
      ['an','在……边上 / 靠着','phrase','Das Poster hängt an der Tür.','海报挂在门上。'],
      ['auf','在……上 / 到……上','phrase','Die Zeitung liegt auf dem Tisch.','报纸在桌子上。'],
      ['unter','在……下面','phrase','Der Ball liegt unter dem Stuhl.','球在椅子下面。'],
      ['neben','在……旁边','phrase','Der Supermarkt ist neben der Bäckerei.','超市在面包店旁边。'],
      ['der Tisch','桌子','noun','Die Gläser stehen auf dem Tisch.','玻璃杯在桌子上。','der','die Tische'],
      ['die Wand','墙','noun','An der Wand hängt ein Kalender.','墙上挂着一份日历。','die','die Wände'],
      ['das Regal','架子 / 书架','noun','Die Bücher stehen im Regal.','书放在书架上。','das','die Regale'],
      ['der Park','公园','noun','Wir treffen uns vor dem Park.','我们在公园前面见。','der','die Parks'],
      ['die Tür','门','noun','Stell den Stuhl bitte hinter die Tür.','请把椅子放到门后面。','die','die Türen'],
      ['liegen','平放 / 位于','verb','Das Handy liegt neben dem Computer.','手机在电脑旁边。'],
      ['stellen','竖放 / 放置','verb','Ich stelle die Flasche in den Kühlschrank.','我把瓶子放进冰箱。'],
    ]),
    examples:examples('a2-wechselpraepositionen',[
      ['Die Schuhe stehen unter dem Bett.','鞋子在床底下。','stehen 描述现有位置；Wo? 要求第三格 dem。'],
      ['Leg bitte die Zeitung auf den Tisch.','请把报纸放到桌子上。','legen 表示放置到某个目标；Wohin? 使用第四格 den。'],
      ['Das Fahrrad steht neben der Haustür.','自行车停在家门旁边。','描述静态位置时 neben 后用第三格 der。'],
      ['Am Abend gehen wir in ein kleines Restaurant.','晚上我们去一家小餐馆。','gehen 表示前往某处；餐馆是目标，in 后用第四格 ein。'],
      ['Der Hund läuft im Garten, aber dann läuft er ins Haus.','狗在花园里跑，之后跑进屋里。','im Garten 回答 Wo? 用第三格；ins Haus 表示进入目标，用第四格。'],
    ]),
    exercises:[
      mc('a2-l5-q1','问“书在哪里？”选择正确表达：',['Das Buch liegt auf den Tisch.','Das Buch liegt auf dem Tisch.','Das Buch liegt auf der Tisch.'],1,['静态位置回答 Wo?，不能用阳性第四格 den。','正确。第三格阳性定冠词是 dem。','Tisch 是阳性名词，第三格形式不是 der。'],'liegen 表示书所在的位置；Wo? 使用第三格，因此是 auf dem Tisch。','Das Buch liegt auf dem Tisch.'),
      mc('a2-l5-q2','表示“把画挂到墙上”，选择正确表达：',['Ich hänge das Bild an der Wand.','Ich hänge das Bild an die Wand.','Ich hänge das Bild in der Wand.'],1,['an der Wand 表示画已经挂在墙上，回答 Wo?。','正确。动作有目标“到墙上”，回答 Wohin?，用第四格 die。','这里要表达墙面目标，介词应为 an，不是 in。'],'挂到墙上是方向目标，an 支配第四格 die Wand。','Ich hänge das Bild an die Wand.'),
      fill('a2-l5-q3','填入阳性第四格冠词：','Ich stelle die Tasse auf ',' Tisch.',['den'],'stellen 表示把物品放到目标位置。','Wohin? 表示目标；阳性第四格定冠词为 den。','Ich stelle die Tasse auf den Tisch.'),
      fill('a2-l5-q4','填入第三格定冠词：','Die Katze schläft unter ',' Bett.',['dem'],'问 Wo schläft die Katze? 是位置。','Bett 是中性名词，第三格定冠词为 dem。','Die Katze schläft unter dem Bett.'),
      order('a2-l5-q5','排成“我们把椅子放到窗户旁边”：',[{id:'a',text:'neben das Fenster.'},{id:'b',text:'Wir'},{id:'c',text:'den Stuhl'},{id:'d',text:'stellen'}],['b','d','c','a'],'stellen 表示放到目标位置；neben das Fenster 回答 Wohin?，使用第四格。','Wir stellen den Stuhl neben das Fenster.'),
    ],
  },
  {
    id:'a2-reflexive-verben',title:'Reflexive Verben',subtitle:'反身动词与日常活动',estimatedMinutes:32,level:'A2',
    goals:{understand:['认识反身代词与主语的人称对应关系。','区分反身代词作第四格和第三格时的使用条件。'],canDo:['描述早晨准备、休息和个人感受。','表达对某事感兴趣、期待或感到高兴。']},
    grammar:[
      {heading:'第四格反身代词',explanation:'反身动词的主语和动作承受者通常是同一个人。没有其他第四格宾语时，反身代词常用第四格：Ich wasche mich.。第一、二人称的形式与第四格人称代词相同；第三人称单复数都用 sich。',table:{headers:['主语','第四格反身代词','例子'],rows:[['ich','mich','Ich beeile mich.'],['du','dich','Du erinnerst dich.'],['er / sie / es','sich','Sie freut sich.'],['wir','uns','Wir setzen uns.'],['ihr','euch','Ihr ruht euch aus.'],['sie / Sie','sich','Sie fühlen sich wohl.']]}},
      {heading:'第三格反身代词：句中另有第四格宾语',explanation:'如果句子里已经有一个第四格物品，反身代词常改用第三格：Ich wasche mir die Hände.（我洗手）。die Hände 是第四格宾语，mir 表示动作与主语相关。第三格形式是 mir、dir、sich、uns、euch、sich。',table:{headers:['主语','第三格反身代词','例子'],rows:[['ich','mir','Ich wasche mir die Hände.'],['du','dir','Du putzt dir die Zähne.'],['er / sie / es','sich','Er kauft sich einen Kaffee.'],['wir','uns','Wir machen uns einen Tee.'],['ihr','euch','Ihr nehmt euch Zeit.'],['sie / Sie','sich','Sie wünschen sich eine Pause.']]},formula:'主语 + 动词 + 第三格反身代词 + 第四格事物。'},
      {heading:'带固定介词的反身动词',explanation:'部分动词要和固定介词一起记忆：sich interessieren für（对……感兴趣）、sich erinnern an（记得……）、sich freuen auf（期待未来的事）、sich freuen über（为已经发生或当前的事感到高兴）。介词后面的格也要一并记住。',note:'sich freuen auf 指向未来或尚未发生的事；sich freuen über 指向已经发生或正在发生的事情。'},
    ],
    commonMistakes:[
      {incorrect:'Ich wasche mich die Hände.',correct:'Ich wasche mir die Hände.',explanation:'die Hände 已经是第四格宾语，因此反身代词用第三格 mir。'},
      {incorrect:'Ich interessiere mich an Musik.',correct:'Ich interessiere mich für Musik.',explanation:'固定搭配是 sich interessieren für；für 后接第四格。'},
      {incorrect:'Wir freuen uns über den Urlaub nächste Woche.',correct:'Wir freuen uns auf den Urlaub nächste Woche.',explanation:'假期还在未来，用 sich freuen auf；über 常指当前或已经发生的事。'},
    ],
    vocabulary:words('a2-reflexive',[
      ['sich beeilen','赶快','verb','Wir müssen uns beeilen, sonst verpassen wir den Bus.','我们得快点儿，否则会错过公交车。'],
      ['sich ausruhen','休息','verb','Nach der Wanderung ruhe ich mich aus.','徒步之后我休息一下。'],
      ['sich fühlen','感觉','verb','Wie fühlst du dich heute?','你今天感觉怎么样？'],
      ['sich erinnern an','记得','verb','Er erinnert sich an seinen ersten Schultag.','他记得自己上学的第一天。'],
      ['sich interessieren für','对……感兴趣','verb','Sie interessiert sich für Fotografie.','她对摄影感兴趣。'],
      ['sich freuen auf','期待（未来）','verb','Ich freue mich auf das Konzert am Freitag.','我期待星期五的音乐会。'],
      ['sich freuen über','为……感到高兴','verb','Wir freuen uns über deine gute Nachricht.','我们为你的好消息感到高兴。'],
      ['sich anmelden','报名 / 登记','verb','Melde dich bitte bis Montag für den Kurs an.','请在星期一前报名参加课程。'],
      ['Hand','手','noun','Nach der Gartenarbeit wasche ich mir die Hände.','园艺工作后我洗手。','die','die Hände'],
      ['der Alltag','日常生活','noun','Im Alltag benutze ich oft das Fahrrad.','日常生活中我常骑自行车。','der','die Alltage'],
      ['die Dusche','淋浴','noun','Nach dem Sport nehme ich eine Dusche.','运动后我洗个澡。','die','die Duschen'],
      ['das Gefühl','感觉 / 感受','noun','Nach dem Gespräch hatte ich ein gutes Gefühl.','谈话之后我感觉不错。','das','die Gefühle'],
    ]),
    examples:examples('a2-reflexive',[
      ['Ich ziehe mich schnell an, weil ich spät dran bin.','我很快穿好衣服，因为我快迟到了。','anziehen 在这里作反身用法；mich 是第四格反身代词。'],
      ['Morgens putzt sich Leo die Zähne.','早上利奥刷牙。','die Zähne 是第四格宾语，因此反身代词用第三格 sich。'],
      ['Interessierst du dich für deutsche Musik?','你对德国音乐感兴趣吗？','固定结构 sich interessieren für；du 对应 dich。'],
      ['Wir freuen uns schon auf den Urlaub im August.','我们已经开始期待八月的假期了。','假期尚未开始，使用 sich freuen auf。'],
      ['Nach der Arbeit ruht sich Frau Chen eine Stunde aus.','下班后，陈女士休息一小时。','ausruhen 是可分反身动词；第三人称反身代词为 sich，前缀 aus 在句末。'],
    ]),
    exercises:[
      mc('a2-l6-q1','补全反身代词：Ich interessiere ___ für Sprachen.',['mich','mir','ich'],0,['正确。主语 ich 对应第四格反身代词 mich。','mir 是第三格，固定结构这里使用第四格。','ich 是主格，不能作反身宾语。'],'sich interessieren für 通常使用第四格反身代词：ich → mich。','Ich interessiere mich für Sprachen.'),
      mc('a2-l6-q2','选择正确的句子“我洗手”：',['Ich wasche mich die Hände.','Ich wasche mir die Hände.','Ich wasche mich Hände.'],1,['die Hände 已是第四格宾语，反身代词要用第三格。','正确。mir 是第三格反身代词，die Hände 是第四格宾语。','Hände 需要冠词；此句通常说 mir die Hände。'],'句中已经有第四格宾语 die Hände，因此反身代词用第三格 mir。','Ich wasche mir die Hände.'),
      fill('a2-l6-q3','填入 du 的第四格反身代词：','Beeil ',' bitte!',['dich'],'sich beeilen 中反身代词随主语变化。','du 对应第四格反身代词 dich。','Beeil dich bitte!'),
      fill('a2-l6-q4','填入期待未来事件的介词：','Ich freue mich ',' das Wochenende.',['auf'],'期待还未发生的周末。','表示期待未来事件使用 sich freuen auf。','Ich freue mich auf das Wochenende.'),
      order('a2-l6-q5','排成“她对艺术感兴趣”：',[{id:'a',text:'für Kunst.'},{id:'b',text:'Sie'},{id:'c',text:'interessiert'},{id:'d',text:'sich'}],['b','c','d','a'],'固定搭配 sich interessieren für；sie 对应 interessiert，反身代词为 sich。','Sie interessiert sich für Kunst.'),
    ],
  },
  {
    id:'a2-nebensaetze',title:'Nebensätze mit weil, dass und wenn',subtitle:'weil、dass、wenn 从句',estimatedMinutes:34,level:'A2',
    goals:{understand:['掌握 weil、dass、wenn 的基本含义和使用场景。','理解从句中变位动词移到句末，以及主从句之间的逗号规则。'],canDo:['说明原因、转述想法和表达条件。','把从句放在主句前或后，并保持正确语序。']},
    grammar:[
      {heading:'从属连词与句末动词',explanation:'weil（因为）、dass（……这件事）和 wenn（如果/每当）引导从句。从句的变位动词放在从句末尾。主句和从句之间用逗号隔开。',formula:'主句 + , + 连词 + … + 变位动词。',table:{headers:['连词','用途','例句'],rows:[['weil','说明原因','Ich bleibe zu Hause, weil ich krank bin.'],['dass','表达想法、事实或转述内容','Sie sagt, dass der Bus später kommt.'],['wenn','表达条件或重复发生的时间','Wenn es regnet, nehmen wir ein Taxi.']] }},
      {heading:'从句放在句首',explanation:'从句也可以放在主句前。此时从句结束后先加逗号，主句变位动词紧跟逗号，主语随后：Weil ich müde bin, gehe ich früh ins Bett.。从句整体占据主句的第一位置，因此主句仍保持动词第二位。',formula:'连词 + … + 变位动词, + 主句变位动词 + 主语 + …。'},
      {heading:'三种连词的使用差别',explanation:'weil 回答“为什么”；dass 常接在 sagen、denken、wissen、hoffen 等动词后，介绍所说或所想的内容；wenn 表示一个条件，或某事反复发生的时间。wenn 从句谈未来时，德语常用现在时表达条件，主句可使用现在时或将来表达。',note:'weil 从句中不要把变位动词放到主语后；直接说原因用 weil 从句，连接两个主句的 denn 则保持普通主句语序。'},
    ],
    commonMistakes:[
      {incorrect:'Ich bleibe zu Hause, weil ich bin krank.',correct:'Ich bleibe zu Hause, weil ich krank bin.',explanation:'weil 从句中变位动词 bin 放在从句末尾。'},
      {incorrect:'Wenn ich habe Zeit, rufe ich dich an.',correct:'Wenn ich Zeit habe, rufe ich dich an.',explanation:'wenn 从句中变位动词 habe 放句末；逗号后主句动词 rufe 在第二位。'},
      {incorrect:'Er sagt, dass er kommt morgen.',correct:'Er sagt, dass er morgen kommt.',explanation:'dass 从句的变位动词 kommt 放在从句末尾。'},
    ],
    vocabulary:words('a2-nebensaetze',[
      ['weil','因为','phrase','Ich nehme einen Schirm mit, weil es regnet.','因为下雨，我带上了雨伞。'],
      ['dass','……这件事 / ……','phrase','Ich glaube, dass der Laden noch offen ist.','我觉得商店还开着。'],
      ['wenn','如果 / 每当','phrase','Wenn ich frei habe, besuche ich meine Schwester.','如果我有空，就去看望姐姐。'],
      ['denn','因为（连接主句）','phrase','Ich gehe zu Fuß, denn der Bus kommt erst später.','我步行去，因为公交车要晚些才来。'],
      ['der Grund','原因','noun','Der Grund ist, dass der Zug heute ausfällt.','原因是今天火车停运。','der','die Gründe'],
      ['die Meinung','看法','noun','Meiner Meinung nach ist der Film sehr gut.','我觉得这部电影很好。','die','die Meinungen'],
      ['die Bedingung','条件','noun','Unter dieser Bedingung können wir anfangen.','在这个条件下，我们可以开始。','die','die Bedingungen'],
      ['hoffen','希望','verb','Ich hoffe, dass du bald gesund wirst.','我希望你很快康复。'],
      ['glauben','认为 / 相信','verb','Sie glaubt, dass der Termin morgen ist.','她认为预约在明天。'],
      ['absagen','取消','verb','Wenn du krank bist, kannst du den Termin absagen.','如果你生病了，可以取消预约。'],
      ['deshalb','因此','phrase','Der Zug hat Verspätung, deshalb warten wir hier.','火车晚点了，所以我们在这里等。'],
      ['die Nachricht','消息','noun','Er schreibt mir, dass er später kommt.','他给我发消息说会晚些到。','die','die Nachrichten'],
    ]),
    examples:examples('a2-nebensaetze',[
      ['Ich nehme einen Regenschirm mit, weil es draußen stark regnet.','我带上雨伞，因为外面雨下得很大。','weil 从句说明原因；变位动词 regnet 位于从句末尾。'],
      ['Mia sagt, dass sie heute länger arbeiten muss.','米娅说她今天必须多工作一会儿。','dass 从句中情态动词 muss 位于句末，arbeiten 放在它之前。'],
      ['Wenn du morgen Zeit hast, können wir zusammen kochen.','如果你明天有时间，我们可以一起做饭。','wenn 从句放句首，逗号后的主句变位情态动词 können 先于主语 wir。'],
      ['Ich weiß, dass der Supermarkt am Sonntag geschlossen ist.','我知道超市星期天关门。','dass 从句中变位动词 ist 放句末。'],
      ['Wenn ich nach Hause komme, rufe ich dich an.','我到家时会给你打电话。','wenn 表示将来某时；从句用现在时，主句动词 rufe 保持第二位。'],
    ]),
    exercises:[
      mc('a2-l7-q1','选择语序正确的 weil 从句：',['…, weil ich bin müde.','…, weil ich müde bin.','…, weil bin ich müde.'],1,['变位动词不能放在 weil 从句主语后马上出现。','正确。变位动词 bin 放在从句末尾。','从句不能采用直接问句的倒装语序。'],'weil 引导从句，变位动词移到从句末尾。','Ich gehe früh ins Bett, weil ich müde bin.'),
      mc('a2-l7-q2','用 dass 转述“她今天没时间”：',['Er sagt, dass sie hat heute keine Zeit.','Er sagt, dass sie heute keine Zeit hat.','Er sagt, sie dass heute keine Zeit hat.'],1,['dass 从句中 hat 要放在从句末尾。','正确。dass 引导从句，hat 位于末尾。','dass 应放在 sie 前，引导整个从句。'],'dass 从句语序是 dass + 主语 + 其他成分 + 变位动词。','Er sagt, dass sie heute keine Zeit hat.'),
      fill('a2-l7-q3','把变位动词移到 weil 从句末尾：','…, weil er heute zu Hause ','.',['bleibt'],'bleiben 与 er 搭配的变位形式是 bleibt。','从属连词 weil 要求变位动词放句末。','…, weil er heute zu Hause bleibt.'),
      fill('a2-l7-q4','补全条件从句：','Wenn du Hilfe ', ', ruf mich bitte an.',['brauchst'],'主语 du 对应 brauchen 的形式是 brauchst。','wenn 从句中变位动词放末尾；从句置前时逗号后主句 ruf 直接开始。','Wenn du Hilfe brauchst, ruf mich bitte an.'),
      order('a2-l7-q5','排成“因为她生病了，所以今天待在家”：',[{id:'a',text:'sie krank ist,'},{id:'b',text:'bleibt sie heute zu Hause.'},{id:'c',text:'Weil'}],['c','a','b'],'weil 从句以 ist 收尾，逗号之后主句变位动词 bleibt 放在主语 sie 之前。','Weil sie krank ist, bleibt sie heute zu Hause.'),
    ],
  },
  {
    id:'a2-vergleiche-zukunft',title:'Vergleiche und Zukunft',subtitle:'比较级、最高级与未来计划',estimatedMinutes:35,level:'A2',
    goals:{understand:['掌握形容词比较级、最高级以及 als / wie 的区别。','理解 werden + 不定式表达未来，以及现在时描述已安排计划的用法。'],canDo:['比较人、地点和事物。','谈论未来计划、预测和个人打算。']},
    grammar:[
      {heading:'比较级：-er 与 als',explanation:'比较两者在某方面不同时，常用形容词比较级 + als（比……）。多数短形容词加 -er；部分含 a、o、u 的形容词会变音，如 warm → wärmer。比较级修饰名词时还需要相应的形容词词尾，本课先练习作表语的基本形式。',formula:'主语 + sein + 比较级 + als + 比较对象。',table:{headers:['原级','比较级','例句'],rows:[['schnell','schneller','Der Zug ist schneller als der Bus.'],['warm','wärmer','Heute ist es wärmer als gestern.'],['teuer','teurer','Das Hotel ist teurer als die Pension.'],['gut','besser','Dieser Kaffee schmeckt besser.']]},note:'比较两者相同或相似时使用 so … wie：Der Weg ist so lang wie gestern。'},
      {heading:'最高级与不规则变化',explanation:'作表语或副词时，最高级常用 am + 形容词词干 + -sten：am schnellsten。以 -d、-t、-s、-ß、-sch、-z 结尾的形容词常加 -esten，便于发音，如 am ältesten。重要不规则形式要单独记：gut – besser – am besten；viel – mehr – am meisten；gern – lieber – am liebsten。'},
      {heading:'als 和 wie；werden 表示未来',explanation:'als 用于不相等的比较（schneller als）；wie 用于相同程度（so schnell wie）。werden + 不定式可以表达预测、承诺或较明确的未来陈述，变位的 werden 在第二位，不定式放句末。已安排的近期计划也常用现在时加时间词：Morgen fahre ich nach Köln。',formula:'主语 + werden（变位）+ … + 动词不定式。',table:{headers:['主语','werden','例句'],rows:[['ich','werde','Ich werde dich später anrufen.'],['du','wirst','Du wirst die Prüfung bestehen.'],['er / sie / es','wird','Es wird morgen regnen.'],['wir','werden','Wir werden im Herbst umziehen.']]},note:'will 在德语中主要是 wollen 的变位（想要），不是英语 will 的直接对应词。'},
    ],
    commonMistakes:[
      {incorrect:'Der Zug ist schneller wie der Bus.',correct:'Der Zug ist schneller als der Bus.',explanation:'不相等的比较级后用 als；wie 用于相同程度，如 so schnell wie。'},
      {incorrect:'Morgen ich werde dich anrufen.',correct:'Morgen werde ich dich anrufen.',explanation:'时间成分 Morgen 在句首时，变位动词 werde 仍要放第二位。'},
      {incorrect:'Ich will dich morgen anrufen.（想表达“我明天会给你打电话”）',correct:'Ich werde dich morgen anrufen.',explanation:'wollen 表达意愿；预测或承诺未来可用 werden + 不定式。'},
    ],
    vocabulary:words('a2-vergleiche-zukunft',[
      ['schnell','快的','adjective','Der neue Bus ist schneller als der alte.','新公交车比旧公交车快。'],
      ['langsam','慢的','adjective','Heute fährt der Zug langsamer.','今天火车开得更慢。'],
      ['teuer','贵的','adjective','Das Fahrrad ist teuer, aber sehr gut.','这辆自行车很贵，但很好。'],
      ['besser','更好','adjective','Mit dem Wörterbuch verstehe ich den Text besser.','有了词典，我更能理解这篇文章。'],
      ['am liebsten','最喜欢','phrase','Am liebsten verbringe ich den Urlaub am Meer.','我最喜欢在海边度假。'],
      ['werden','将 / 变得','verb','Wir werden nächstes Jahr nach Dresden ziehen.','我们明年将搬到德累斯顿。'],
      ['die Zukunft','未来','noun','In der Zukunft möchte ich in Deutschland arbeiten.','将来我想在德国工作。','die','—'],
      ['der Plan','计划','noun','Unser Plan ist, im Sommer eine Reise zu machen.','我们的计划是夏天去旅行。','der','die Pläne'],
      ['die Reise','旅行','noun','Die Reise mit dem Zug ist bequemer.','乘火车旅行更方便。','die','die Reisen'],
      ['bald','不久 / 很快','phrase','Bald werde ich eine neue Wohnung suchen.','我很快会找一套新公寓。'],
      ['später','稍后 / 以后','phrase','Ich werde dich später zurückrufen.','我稍后给你回电话。'],
      ['der Unterschied','区别','noun','Der Unterschied zwischen den Preisen ist klein.','价格之间的差别很小。','der','die Unterschiede'],
    ]),
    examples:examples('a2-vergleiche-zukunft',[
      ['Der Weg mit dem Fahrrad ist kürzer als der Weg mit dem Bus.','骑自行车的路程比坐公交车短。','比较两个不相等的路程，用比较级 kürzer + als。'],
      ['Heute ist es genauso warm wie gestern.','今天和昨天一样暖和。','表示相同程度时使用 genauso … wie。'],
      ['Von allen Cafés hier gefällt mir dieses am besten.','这里所有咖啡馆中，我最喜欢这家。','作表语的最高级用 am + besten；gut 的比较级和最高级是不规则形式。'],
      ['Im Herbst werden die Tage kürzer.','秋天白天会变短。','werden + 形容词表达状态变化；这里不是 werden + 不定式未来结构。'],
      ['Nächstes Jahr werde ich meine Familie in China besuchen.','明年我会去中国看望家人。','werden 变位后位于第二位，主要动词 besuchen 以不定式放句末。'],
    ]),
    exercises:[
      mc('a2-l8-q1','选择正确的“不相等比较”：',['Der Zug ist schneller wie der Bus.','Der Zug ist schneller als der Bus.','Der Zug ist so schneller als der Bus.'],1,['不相等的比较级后不能用 wie。','正确。比较级 schneller 后使用 als。','so … wie 表示相同程度，不能与比较级 schneller 这样组合。'],'比较级 + als 用来比较不同程度；so … wie 用于相同程度。','Der Zug ist schneller als der Bus.'),
      mc('a2-l8-q2','填入 gut 的正确比较级：Mein Deutsch ist heute ___ als letztes Jahr.',['guter','besser','am besten'],1,['gut 的比较级不是规则形式 guter。','正确。gut → besser。','am besten 是最高级，句中比较的是两年，用比较级。'],'gut 是不规则形容词：gut – besser – am besten。','Mein Deutsch ist heute besser als letztes Jahr.'),
      fill('a2-l8-q3','填入 werden 与 ich 搭配的形式：','Ich ',' dich morgen anrufen.',['werde'],'werden 的 ich 形式是 werde。','将来时用变位 werden + 不定式；anrufen 放在句末。','Ich werde dich morgen anrufen.'),
      fill('a2-l8-q4','填入表示“和昨天一样忙”的词：','Heute bin ich so beschäftigt ',' gestern.',['wie'],'比较相同程度用 so … wie。','so … wie 表示两者程度相同；这里不是比较级加 als。','Heute bin ich so beschäftigt wie gestern.'),
      order('a2-l8-q5','排成一个关于未来计划的句子：',[{id:'a',text:'besuchen.'},{id:'b',text:'meine Großeltern'},{id:'c',text:'werde'},{id:'d',text:'Ich'},{id:'e',text:'morgen'}],['d','c','e','b','a'],'变位 werden 占第二位，时间状语在中间，不定式 besuchen 位于句末。','Ich werde morgen meine Großeltern besuchen.'),
    ],
  },
]
