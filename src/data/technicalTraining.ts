export type TechnicalLevel = 'A2' | 'B1' | 'B2'
export type TechnicalSectionId = 'wortschatz' | 'diagnose' | 'reparatur' | 'dokumentation' | 'kommunikation'

export interface TechnicalVocabulary { german: string; chinese: string; article: 'der' | 'die' | 'das'; plural: string }
export interface TechnicalExample { german: string; chinese: string }
export interface TechnicalExercise {
  id: string; kind: 'choice' | 'write'; prompt: string; choices?: string[]; correctIndex?: number
  answer: string; explanation: string
}
export interface TechnicalLesson {
  id: string; section: TechnicalSectionId; level: TechnicalLevel; title: string
  objectives: string[]; scenario: TechnicalExample; vocabulary: TechnicalVocabulary[]
  expressions: TechnicalExample[]; examples: TechnicalExample[]
  dialogue: { speaker: string; german: string; chinese: string }[]
  grammar: { title: string; german: string; chinese: string; example: string; exampleZh: string }
  mistakes: { wrong: string; correct: string; explanation: string }[]
  exercises: TechnicalExercise[]
  documentation?: { title: string; fields: { label: string; example: string; chinese: string }[] }
}

export const technicalLevels: TechnicalLevel[] = ['A2', 'B1', 'B2']
export const technicalSections: { id: TechnicalSectionId; title: string; chinese: string; description: string }[] = [
  { id: 'wortschatz', title: 'Technischer Wortschatz', chinese: '技术词汇', description: '认识部件、工具、测量值和维修用语。' },
  { id: 'diagnose', title: 'Fehlerdiagnose', chinese: '故障诊断', description: '清楚描述故障、测量结果和待确认信息。' },
  { id: 'reparatur', title: 'Reparatur und Wartung', chinese: '维修与维护', description: '讨论更换、保养、功能测试和质量检查。' },
  { id: 'dokumentation', title: 'Technische Dokumentation', chinese: '技术记录', description: '练习 Werkstattbericht、措施记录与维修建议。' },
  { id: 'kommunikation', title: 'Kommunikation im technischen Beruf', chinese: '技术岗位沟通', description: '与客户、同事和仓库清楚协调技术工作。' },
]

type LessonSeed = Omit<TechnicalLesson, 'id' | 'section' | 'level'>
type SectionSeed = { id: TechnicalSectionId; title: string; levels: Record<TechnicalLevel, LessonSeed> }

const sections: SectionSeed[] = [
  {
    id: 'wortschatz', title: 'Technischer Wortschatz', levels: {
      A2: {
        title: 'Bauteile am E-Scooter benennen', objectives: ['Benennen Sie zentrale Bauteile und beschreiben Sie ihre Position.', 'Fragen Sie nach einem Teil, ohne Funktion und Bauteil zu verwechseln.'],
        scenario: { german: 'Bei der Annahme eines E-Scooters zeigen Sie einer Kollegin Display, Ladebuchse, Bremshebel und Reifen.', chinese: '接收一辆电动滑板车时，您向同事指出显示屏、充电接口、刹车手柄和轮胎。' },
        vocabulary: [
          { german: 'das Display', chinese: '显示屏', article: 'das', plural: 'Displays' }, { german: 'der Motor', chinese: '电机', article: 'der', plural: 'Motoren' },
          { german: 'der Akku', chinese: '电池', article: 'der', plural: 'Akkus' }, { german: 'der Reifen', chinese: '轮胎', article: 'der', plural: 'Reifen' },
          { german: 'das Ladegerät', chinese: '充电器', article: 'das', plural: 'Ladegeräte' },
        ],
        expressions: [{ german: 'Das Display sitzt am Lenker.', chinese: '显示屏位于车把上。' }, { german: 'Der Reifen ist stark abgenutzt.', chinese: '轮胎磨损严重。' }, { german: 'Können Sie mir das passende Ersatzteil zeigen?', chinese: '您能给我看一下匹配的备件吗？' }],
        examples: [{ german: 'Der Akku lässt sich herausnehmen.', chinese: '电池可以取出。' }, { german: 'Bitte prüfen Sie, ob das Ladegerät zum Fahrzeug gehört.', chinese: '请检查这个充电器是否属于这辆车。' }],
        dialogue: [{ speaker: 'Technikerin', german: 'Welches Teil funktioniert nicht?', chinese: '哪个部件无法正常工作？' }, { speaker: 'Techniker', german: 'Das Display bleibt dunkel, aber das Rücklicht leuchtet.', chinese: '显示屏一直黑着，但尾灯亮着。' }, { speaker: 'Technikerin', german: 'Dann notieren wir beide Beobachtungen getrennt.', chinese: '那我们把这两项观察分别记录下来。' }],
        grammar: { title: 'Lokale Angaben mit „am“, „im“ und „am“', german: 'Für Positionen am Fahrzeug verwendet man häufig „am Lenker“ oder „im Rahmen“. Die Präposition bestimmt den Kasus.', chinese: '说明部件位置常用 am Lenker（在车把处）、im Rahmen（在车架内）。介词决定格。', example: 'Der Controller sitzt im Rahmen.', exampleZh: '控制器位于车架内。' },
        mistakes: [{ wrong: 'Der Reifen ist kaputt gegangen Luft.', correct: 'Der Reifen hat Luft verloren.', explanation: '固定表达是 Luft verlieren（漏气），不要把“坏了”和“漏气”混在一起。' }],
        exercises: [
          { id: 'wortschatz-a2-choice', kind: 'choice', prompt: 'Welches Bauteil zeigt Geschwindigkeit und Akkustand an?', choices: ['das Display','der Reifen','der Bremshebel'], correctIndex: 0, answer: 'das Display', explanation: 'Display 表示显示屏，通常显示速度或电量等信息。' },
          { id: 'wortschatz-a2-write', kind: 'write', prompt: '写一句德语，说明轮胎磨损严重。', answer: 'Der Reifen ist stark abgenutzt.', explanation: '参考：Der Reifen ist stark abgenutzt. abgenutzt 表示“磨损的”。' },
        ],
      },
      B1: {
        title: 'Elektrische Komponenten und Leitungen', objectives: ['区分控制器、电机、BMS 和线束等部件名称。', '用介词和功能描述说明部件之间的连接。'],
        scenario: { german: 'Bei einer Sichtprüfung beschreiben Sie Controller, Motoranschluss, Kabelbaum und BMS, ohne eine Funktion allein aus dem Fehlercode abzuleiten.', chinese: '目视检查时，您描述控制器、电机接口、线束和 BMS，不会仅凭错误代码推断功能或故障。' },
        vocabulary: [
          { german: 'der Controller', chinese: '控制器', article: 'der', plural: 'Controller' }, { german: 'der Kabelbaum', chinese: '线束', article: 'der', plural: 'Kabelbäume' },
          { german: 'das Batteriemanagementsystem (BMS)', chinese: '电池管理系统', article: 'das', plural: 'Batteriemanagementsysteme' }, { german: 'der Anschluss', chinese: '接口；连接点', article: 'der', plural: 'Anschlüsse' },
          { german: 'die Leitung', chinese: '导线；线路', article: 'die', plural: 'Leitungen' },
        ],
        expressions: [{ german: 'Der Kabelbaum verbindet den Controller mit den angeschlossenen Komponenten.', chinese: '线束连接控制器和相连部件。' }, { german: 'Die genaue Belegung entnehmen Sie bitte dem Schaltplan des Modells.', chinese: '具体针脚定义请查阅该型号的电路图。' }, { german: 'Am Stecker sind keine sichtbaren Schäden erkennbar.', chinese: '接头处未见明显损坏。' }],
        examples: [{ german: 'Das BMS überwacht je nach System verschiedene Zustände des Akkupacks.', chinese: '根据系统设计，BMS 会监测电池组的不同状态。' }, { german: 'Die Leitungen sind im Plan eindeutig gekennzeichnet.', chinese: '线路在图纸中有明确标注。' }],
        dialogue: [{ speaker: 'Kollege', german: 'Ist der Motor direkt mit dem Display verbunden?', chinese: '电机是直接连接显示屏的吗？' }, { speaker: 'Technikerin', german: 'Das lässt sich nicht allgemein sagen. Wir prüfen den Schaltplan für dieses Modell.', chinese: '不能一概而论。我们需要查看该型号的电路图。' }, { speaker: 'Kollege', german: 'Gut, dann dokumentiere ich zuerst die sichtbaren Anschlüsse.', chinese: '好，那我先记录可见的接口。' }],
        grammar: { title: 'Relativsätze zur Bauteilbeschreibung', german: 'Ein Relativsatz ergänzt Informationen zu einem Nomen. Das Verb steht im Relativsatz am Ende.', chinese: '关系从句补充说明名词；从句中的变位动词放在句末。', example: 'Der Stecker, der zum Controller führt, ist unbeschädigt.', exampleZh: '连接到控制器的插头没有损坏。' },
        mistakes: [{ wrong: 'Die Kabel, der zum Controller führt, …', correct: 'Das Kabel, das zum Controller führt, …', explanation: '关系代词与先行词性、数一致：das Kabel → das。' }],
        exercises: [
          { id: 'wortschatz-b1-choice', kind: 'choice', prompt: 'Wie heißt „线束“ auf Deutsch?', choices: ['der Kabelbaum','die Zellspannung','der Bremsbelag'], correctIndex: 0, answer: 'der Kabelbaum', explanation: 'Kabelbaum 指由多条线路组成的线束。' },
          { id: 'wortschatz-b1-write', kind: 'write', prompt: '用德语说明：具体连接方式需要查该型号的电路图。', answer: 'Die genaue Verbindung muss im Schaltplan des Modells geprüft werden.', explanation: '参考答案使用被动态，说明需要通过电路图核实。' },
        ],
      },
      B2: {
        title: 'Messgrößen und elektrische Verbindungen präzise benennen', objectives: ['准确区分电压、电流、电阻、通断和单体电压差。', '对测量条件和结果作审慎、可复核的描述。'],
        scenario: { german: 'Sie protokollieren Messwerte an einem freigegebenen Prüfaufbau. Messbereiche und Sollwerte richten sich nach den Unterlagen des jeweiligen Modells.', chinese: '您在获准的测试装置上记录测量值。量程和目标值依据相应型号的技术资料确定。' },
        vocabulary: [
          { german: 'die Spannung', chinese: '电压', article: 'die', plural: 'Spannungen' }, { german: 'der Strom', chinese: '电流', article: 'der', plural: 'Ströme' },
          { german: 'der Widerstand', chinese: '电阻', article: 'der', plural: 'Widerstände' }, { german: 'die Durchgängigkeit', chinese: '导通性；通断', article: 'die', plural: 'Durchgängigkeiten' },
          { german: 'die Zellspannungsdifferenz', chinese: '单体电压差', article: 'die', plural: 'Zellspannungsdifferenzen' },
        ],
        expressions: [{ german: 'Die Zellspannungsdifferenz ist unter den dokumentierten Bedingungen auffällig.', chinese: '在已记录的条件下，单体电压差值得进一步关注。' }, { german: 'Der Messwert ist mit dem vorgesehenen Messbereich zu wiederholen.', chinese: '应使用规定的量程重新测量该数值。' }, { german: 'Aus diesem Einzelwert lässt sich noch keine eindeutige Ursache ableiten.', chinese: '仅凭这一单项数值还不能明确判断原因。' }],
        examples: [{ german: 'Spannung, Strom und Widerstand sind unterschiedliche Messgrößen.', chinese: '电压、电流和电阻是不同的测量量。' }, { german: 'Die Durchgängigkeit wurde nur am freigegebenen, spannungsfreien Prüfaufbau geprüft.', chinese: '仅在获准且断电的测试装置上检查了导通性。' }],
        dialogue: [{ speaker: 'Techniker', german: 'Die Zellspannungen unterscheiden sich stärker als beim letzten protokollierten Test.', chinese: '与上次记录的测试相比，单体电压差异更大。' }, { speaker: 'Teamleitung', german: 'Bitte vergleichen Sie die Werte nur mit der modellspezifischen Vorgabe.', chinese: '请只依据该型号的要求比较数值。' }, { speaker: 'Techniker', german: 'Verstanden. Ich dokumentiere Messgerät, Messbereich und Betriebszustand.', chinese: '明白。我会记录仪表、量程和设备状态。' }],
        grammar: { title: 'Einschränkungen mit „unter … Bedingungen“', german: 'Präpositionalgruppen wie „unter den dokumentierten Bedingungen“ begrenzen eine Aussage und machen Messergebnisse nachvollziehbar.', chinese: '“在已记录的条件下”这类介词短语可以限定结论，使测量结果更可复核。', example: 'Unter den dokumentierten Bedingungen ist die Abweichung reproduzierbar.', exampleZh: '在已记录的条件下，该偏差可以重复测得。' },
        mistakes: [{ wrong: 'Die Spannung ist der Strom.', correct: 'Spannung und Strom sind unterschiedliche Messgrößen.', explanation: '电压和电流是不同的物理量，不能互换使用。' }],
        exercises: [
          { id: 'wortschatz-b2-choice', kind: 'choice', prompt: 'Welche Aussage ist fachlich und sprachlich am vorsichtigsten?', choices: ['Der Fehlercode bedeutet immer, dass der Controller defekt ist.','Die Abweichung ist dokumentiert; die Bewertung erfolgt anhand der Modellunterlagen.','Der Akku ist sicher kaputt.'], correctIndex: 1, answer: 'Die Abweichung ist dokumentiert; die Bewertung erfolgt anhand der Modellunterlagen.', explanation: 'Fehlercode-Bedeutungen sind modellspezifisch; Ergebnisse werden mit passender Dokumentation eingeordnet.' },
          { id: 'wortschatz-b2-write', kind: 'write', prompt: '写一句话，说明仅凭单一测量值无法确定原因。', answer: 'Aus diesem Einzelmesswert lässt sich die Ursache nicht eindeutig ableiten.', explanation: '这句话准确限制了结论，避免把单一读数说成确定诊断。' },
        ],
      },
    },
  },
  {
    id: 'diagnose', title: 'Fehlerdiagnose', levels: {
      A2: {
        title: 'Der E-Scooter lädt nicht', objectives: ['描述“无法充电”的现象并询问基本信息。', '用先后顺序说明一般检查步骤，不猜测根因。'],
        scenario: { german: 'Ein Kunde meldet: Der E-Scooter lädt nicht. Sie nehmen das Symptom auf und fragen, seit wann es auftritt.', chinese: '客户反馈电动滑板车无法充电。您记录症状并询问问题从何时开始。' },
        vocabulary: [
          { german: 'der Ladevorgang', chinese: '充电过程', article: 'der', plural: 'Ladevorgänge' }, { german: 'die Ladebuchse', chinese: '充电接口', article: 'die', plural: 'Ladebuchsen' },
          { german: 'das Ladekabel', chinese: '充电线', article: 'das', plural: 'Ladekabel' }, { german: 'die Kontrollleuchte', chinese: '指示灯', article: 'die', plural: 'Kontrollleuchten' },
        ],
        expressions: [{ german: 'Seit wann tritt das Problem auf?', chinese: '这个问题从什么时候开始出现？' }, { german: 'Die Kontrollleuchte am Ladegerät bleibt aus.', chinese: '充电器上的指示灯不亮。' }, { german: 'Bitte verwenden Sie nur das für dieses Modell vorgesehene Ladegerät.', chinese: '请只使用适用于该型号的充电器。' }],
        examples: [{ german: 'Der Kunde berichtet, dass der Akku nicht geladen wird.', chinese: '客户反映电池无法充电。' }, { german: 'Wir prüfen zuerst den sichtbaren Zustand von Stecker und Kabel.', chinese: '我们先检查插头和线缆的可见状态。' }],
        dialogue: [{ speaker: 'Kunde', german: 'Mein E-Scooter lädt seit gestern nicht mehr.', chinese: '我的电动滑板车从昨天起就无法充电。' }, { speaker: 'Servicekraft', german: 'Leuchtet eine Anzeige am Ladegerät?', chinese: '充电器上有指示灯亮吗？' }, { speaker: 'Kunde', german: 'Nein, die Kontrollleuchte bleibt aus.', chinese: '没有，指示灯一直不亮。' }, { speaker: 'Servicekraft', german: 'Danke. Wir nehmen das Gerät zur Prüfung an.', chinese: '谢谢。我们接收设备进行检查。' }],
        grammar: { title: 'Zeitliche Reihenfolge mit „zuerst“ und „danach“', german: 'Adverbien wie „zuerst“ und „danach“ ordnen Arbeitsschritte. Das Verb bleibt im Hauptsatz an zweiter Stelle.', chinese: 'zuerst、danach 用来排列步骤；主句变位动词仍位于第二位。', example: 'Zuerst prüfen wir das Kabel. Danach dokumentieren wir den Befund.', exampleZh: '我们先检查线缆，然后记录检查结果。' },
        mistakes: [{ wrong: 'Der Scooter lädt nicht seit gestern.', correct: 'Der Scooter lädt seit gestern nicht mehr.', explanation: 'seit gestern 放在动词短语后更自然；nicht mehr 表示“已经不再”。' }],
        exercises: [
          { id: 'diagnose-a2-choice', kind: 'choice', prompt: '客户说充电器指示灯不亮。哪种记录最中性？', choices: ['Der Kunde berichtet, dass die Kontrollleuchte aus bleibt.','Der Kunde hat den Akku kaputt gemacht.','Der Controller ist sicher defekt.'], correctIndex: 0, answer: 'Der Kunde berichtet, dass die Kontrollleuchte aus bleibt.', explanation: '先记录可观察现象，不在未检查前推断责任或故障根因。' },
          { id: 'diagnose-a2-write', kind: 'write', prompt: '写一句话询问故障从什么时候开始。', answer: 'Seit wann tritt das Problem auf?', explanation: '这是询问故障起始时间的常用表达。' },
        ],
      },
      B1: {
        title: 'App- und Bluetooth-Verbindung prüfen', objectives: ['区分已观察到的连接问题与尚未确认的原因。', '询问手机、App 和设备信息，并记录测试条件。'],
        scenario: { german: 'Die App findet den E-Scooter nicht. Sie erfassen Smartphone-Modell, App-Version und den Zeitpunkt des letzten erfolgreichen Verbindungsaufbaus.', chinese: 'App 找不到电动滑板车。您记录手机型号、App 版本和上次成功连接的时间。' },
        vocabulary: [
          { german: 'die Bluetooth-Verbindung', chinese: '蓝牙连接', article: 'die', plural: 'Bluetooth-Verbindungen' }, { german: 'die App-Version', chinese: 'App 版本', article: 'die', plural: 'App-Versionen' },
          { german: 'das Betriebssystem', chinese: '操作系统', article: 'das', plural: 'Betriebssysteme' }, { german: 'der Verbindungsaufbau', chinese: '建立连接', article: 'der', plural: 'Verbindungsaufbauten' },
        ],
        expressions: [{ german: 'Die App erkennt das Fahrzeug derzeit nicht.', chinese: '目前 App 无法识别车辆。' }, { german: 'Mit welcher App-Version wurde der Test durchgeführt?', chinese: '测试时使用的是哪个 App 版本？' }, { german: 'Wir prüfen die Verbindung nach den Hinweisen für dieses Modell.', chinese: '我们会依据该型号的说明检查连接。' }],
        examples: [{ german: 'Das Problem tritt seit dem letzten App-Update auf.', chinese: '问题从上次 App 更新后开始出现。' }, { german: 'Nach einem Neustart konnte die Verbindung einmal hergestellt werden.', chinese: '重启后曾成功建立过一次连接。' }],
        dialogue: [{ speaker: 'Kundin', german: 'Seit dem Update findet meine App den Scooter nicht mehr.', chinese: '更新后，我的 App 就找不到滑板车了。' }, { speaker: 'Techniker', german: 'Welche App-Version und welches Smartphone verwenden Sie?', chinese: '您使用的 App 和手机分别是什么版本/型号？' }, { speaker: 'Kundin', german: 'Die App-Version ist 4.2. Das Smartphone nutzt Android.', chinese: 'App 版本是 4.2，手机使用 Android。' }, { speaker: 'Techniker', german: 'Danke. Wir vergleichen die Angaben mit der Kompatibilitätsinformation des Modells.', chinese: '谢谢。我们会将这些信息与该型号的兼容性说明核对。' }],
        grammar: { title: 'Indirekte Fragen mit „welche“', german: 'In einer indirekten Frage steht das Verb am Ende: „Können Sie sagen, welche Version installiert ist?“', chinese: '间接问句中的变位动词放句末，例如“您能说一下安装的是哪个版本吗？”', example: 'Können Sie sagen, welche App-Version installiert ist?', exampleZh: '您能说一下安装的是哪个 App 版本吗？' },
        mistakes: [{ wrong: 'Die App verbindet sich nicht mit das Fahrzeug.', correct: 'Die App verbindet sich nicht mit dem Fahrzeug.', explanation: '介词 mit 后接第三格：das Fahrzeug → dem Fahrzeug。' }],
        exercises: [
          { id: 'diagnose-b1-choice', kind: 'choice', prompt: '未查阅该型号资料时，如何描述错误代码更合适？', choices: ['Der Fehlercode bedeutet bei allen Modellen dasselbe.','Der Code wird dokumentiert; seine Bedeutung prüfen wir in den Modellunterlagen.','Der Code beweist einen Motorschaden.'], correctIndex: 1, answer: 'Der Code wird dokumentiert; seine Bedeutung prüfen wir in den Modellunterlagen.', explanation: '错误代码没有可默认通用的含义，应按型号资料确认。' },
          { id: 'diagnose-b1-write', kind: 'write', prompt: '写一句间接问句，询问安装了哪个 App 版本。', answer: 'Können Sie sagen, welche App-Version installiert ist?', explanation: '间接问句中 ist 放在从句末尾。' },
        ],
      },
      B2: {
        title: 'Messwerte und Zellspannungsdifferenzen einordnen', objectives: ['审慎地描述电芯电压差和测量条件。', '区分测量结果、可能原因和需要进一步确认的事项。'],
        scenario: { german: 'Im freigegebenen Diagnoseablauf fällt eine Zellspannungsdifferenz auf. Sie vergleichen nur mit den Herstellervorgaben des Akkupacks und geben keine allgemeine Grenzschwelle an.', chinese: '在获准的诊断流程中发现单体电压差值得关注。您只依据该电池组的制造商要求比较，不提供所谓通用阈值。' },
        vocabulary: [
          { german: 'die Zellspannung', chinese: '单体电压', article: 'die', plural: 'Zellspannungen' }, { german: 'die Zellspannungsdifferenz', chinese: '单体电压差', article: 'die', plural: 'Zellspannungsdifferenzen' },
          { german: 'der Messbereich', chinese: '测量量程', article: 'der', plural: 'Messbereiche' }, { german: 'die Abweichung', chinese: '偏差', article: 'die', plural: 'Abweichungen' },
        ],
        expressions: [{ german: 'Die Messwerte liegen außerhalb der modellspezifischen Vorgabe.', chinese: '测量值超出该型号的规定范围。' }, { german: 'Die Bewertung hängt vom Betriebszustand und vom Messverfahren ab.', chinese: '判断结果取决于设备状态和测量方法。' }, { german: 'Eine Ursache ist mit den vorliegenden Daten noch nicht bestätigt.', chinese: '现有数据尚不足以确认原因。' }],
        examples: [{ german: 'Wir haben die Zellspannungen unter den dokumentierten Bedingungen erneut erfasst.', chinese: '我们在已记录的条件下重新测量了单体电压。' }, { german: 'Für die weitere Bewertung benötigen wir die Akkudaten und die freigegebene Prüfanweisung.', chinese: '后续评估需要电池数据和获准的检测说明。' }],
        dialogue: [{ speaker: 'Technikerin', german: 'Die Differenz ist erneut auffällig, aber die Ursache ist noch offen.', chinese: '差值再次值得关注，但原因仍未确定。' }, { speaker: 'Fachverantwortlicher', german: 'Wurden Messbereich und Betriebszustand dokumentiert?', chinese: '量程和设备状态是否已经记录？' }, { speaker: 'Technikerin', german: 'Ja. Ich gleiche die Werte jetzt mit der Vorgabe für genau dieses Akkupack ab.', chinese: '是的。我现在会把数值与这个电池组的具体要求核对。' }, { speaker: 'Fachverantwortlicher', german: 'Bitte geben Sie den Akku bis zur Bewertung nicht für den Betrieb frei.', chinese: '评估完成前，请不要放行该电池投入使用。' }],
        grammar: { title: 'Konjunktiv und vorsichtige Schlussfolgerungen', german: 'Formulierungen wie „könnte darauf hindeuten“ markieren eine Hypothese. Eine bestätigte Ursache verlangt einen Nachweis.', chinese: '“可能提示……”用于标记假设；只有证据充分时才应表述为已确认原因。', example: 'Die Abweichung könnte auf einen Zellfehler hindeuten, ist aber noch nicht bestätigt.', exampleZh: '该偏差可能提示电芯异常，但尚未确认。' },
        mistakes: [{ wrong: 'Die Zelle ist bei jeder Differenz defekt.', correct: 'Die Differenz muss anhand der Vorgaben dieses Akkupacks bewertet werden.', explanation: '不要使用通用阈值或仅凭差值宣布电芯故障。' }],
        exercises: [
          { id: 'diagnose-b2-choice', kind: 'choice', prompt: 'Wie dokumentieren Sie eine auffällige Zellspannungsdifferenz korrekt?', choices: ['Als bestätigten Zellschaden, ohne weitere Prüfung.','Mit Messbedingungen und Verweis auf die modellspezifischen Vorgaben.','Mit einer selbst gewählten allgemeinen Grenzschwelle.'], correctIndex: 1, answer: 'Mit Messbedingungen und Verweis auf die modellspezifischen Vorgaben.', explanation: 'Messbedingungen und modellbezogene Kriterien ermöglichen eine sachgerechte Bewertung.' },
          { id: 'diagnose-b2-write', kind: 'write', prompt: '写一句谨慎表述，说明偏差可能提示异常但尚未确认。', answer: 'Die Abweichung könnte auf eine Unregelmäßigkeit hindeuten, ist aber noch nicht bestätigt.', explanation: 'könnte ... hindeuten 标记可能性；ist noch nicht bestätigt 表明尚无结论。' },
        ],
      },
    },
  },
  {
    id: 'reparatur', title: 'Reparatur und Wartung', levels: {
      A2: {
        title: 'Das Dashboard nach Anleitung ersetzen', objectives: ['描述仪表板更换任务并询问匹配的备件。', '用简单顺序表达说明维修前后步骤。'],
        scenario: { german: 'Ein Dashboard soll ersetzt werden. Die konkrete Demontage und Steckerverriegelung richten sich nach der Serviceanleitung des Modells.', chinese: '需要更换仪表板。具体拆卸和插头锁扣操作以该型号的维修说明为准。' },
        vocabulary: [
          { german: 'das Dashboard', chinese: '仪表板', article: 'das', plural: 'Dashboards' }, { german: 'das Ersatzteil', chinese: '备件', article: 'das', plural: 'Ersatzteile' },
          { german: 'der Stecker', chinese: '插头；接头', article: 'der', plural: 'Stecker' }, { german: 'die Schraube', chinese: '螺丝', article: 'die', plural: 'Schrauben' },
        ],
        expressions: [{ german: 'Das Dashboard muss ersetzt werden.', chinese: '需要更换仪表板。' }, { german: 'Das passende Ersatzteil ist noch nicht geliefert worden.', chinese: '匹配的备件尚未送达。' }, { german: 'Nach dem Einbau prüfen wir die Anzeige.', chinese: '安装后我们会检查显示情况。' }],
        examples: [{ german: 'Vor dem Austausch vergleichen wir die Teilenummer.', chinese: '更换前我们会核对零件编号。' }, { german: 'Das alte Teil wird für die Dokumentation aufbewahrt.', chinese: '旧部件会保留以便记录。' }],
        dialogue: [{ speaker: 'Techniker', german: 'Ist das Dashboard für dieses Modell verfügbar?', chinese: '这个型号的仪表板有货吗？' }, { speaker: 'Lager', german: 'Ja. Ich prüfe noch die Teilenummer.', chinese: '有。我再核对一下零件编号。' }, { speaker: 'Techniker', german: 'Danke. Der Austausch erfolgt nach der Serviceanleitung.', chinese: '谢谢。更换会按照维修说明进行。' }],
        grammar: { title: 'Modalverb und Infinitiv mit „müssen“', german: '„Müssen“ steht auf Position zwei; der Infinitiv folgt am Satzende.', chinese: 'müssen 位于第二位，动词原形放在句末。', example: 'Wir müssen das Ersatzteil vor dem Einbau prüfen.', exampleZh: '安装前我们必须检查备件。' },
        mistakes: [{ wrong: 'Wir müssen ersetzen das Dashboard.', correct: 'Wir müssen das Dashboard ersetzen.', explanation: '情态动词句中，动词原形放在句末。' }],
        exercises: [
          { id: 'reparatur-a2-choice', kind: 'choice', prompt: '更换仪表板前应如何确定备件匹配？', choices: ['Die Teilenummer mit den Modellunterlagen vergleichen.','Ein ähnliches Teil ohne Prüfung verwenden.','Den Fehlercode als Teilenummer behandeln.'], correctIndex: 0, answer: 'Die Teilenummer mit den Modellunterlagen vergleichen.', explanation: '零件匹配应核对具体型号和零件编号。' },
          { id: 'reparatur-a2-write', kind: 'write', prompt: '用德语写出：安装后我们检查显示情况。', answer: 'Nach dem Einbau prüfen wir die Anzeige.', explanation: 'Nach dem Einbau 表示“安装之后”。' },
        ],
      },
      B1: {
        title: 'Motor- und Controllerfehler bearbeiten', objectives: ['描述检修、更换部件和维修后的功能测试。', '区分检查发现与维修决定，并说明所依据的工作指引。'],
        scenario: { german: 'Ein Motor- oder Controllerfehler wird geprüft. Ein Austausch erfolgt erst nach Abgleich mit der freigegebenen Diagnose und den Modellunterlagen.', chinese: '正在检查电机或控制器故障。只有依据获准诊断流程和型号资料后，才决定是否更换。' },
        vocabulary: [
          { german: 'der Antrieb', chinese: '驱动系统', article: 'der', plural: 'Antriebe' }, { german: 'der Controller', chinese: '控制器', article: 'der', plural: 'Controller' },
          { german: 'der Funktionstest', chinese: '功能测试', article: 'der', plural: 'Funktionstests' }, { german: 'die Freigabe', chinese: '放行；批准', article: 'die', plural: 'Freigaben' },
        ],
        expressions: [{ german: 'Der Motor wurde gemäß der freigegebenen Arbeitsanweisung geprüft.', chinese: '电机按照获准的作业指导完成检查。' }, { german: 'Ein Austausch ist erst nach der Diagnose vorgesehen.', chinese: '计划在完成诊断后再进行更换。' }, { german: 'Nach dem Austausch ist ein Funktionstest erforderlich.', chinese: '更换后需要进行功能测试。' }],
        examples: [{ german: 'Die Verbindung wurde kontrolliert, bevor der Controller ersetzt wurde.', chinese: '更换控制器前先检查了连接。' }, { german: 'Der Funktionstest wurde dokumentiert und die Reparatur danach freigegeben.', chinese: '功能测试已记录，之后维修获得放行。' }],
        dialogue: [{ speaker: 'Kollege', german: 'Sollen wir den Controller direkt ersetzen?', chinese: '我们要直接更换控制器吗？' }, { speaker: 'Technikerin', german: 'Noch nicht. Zuerst vergleichen wir die Diagnose mit der modellspezifischen Anleitung.', chinese: '还不行。我们先将诊断结果与该型号的说明核对。' }, { speaker: 'Kollege', german: 'Und nach einem möglichen Austausch?', chinese: '如果更换了呢？' }, { speaker: 'Technikerin', german: 'Dann führen wir den vorgesehenen Funktionstest durch und dokumentieren das Ergebnis.', chinese: '然后按照规定进行功能测试并记录结果。' }],
        grammar: { title: 'Passiv für dokumentierte Arbeitsschritte', german: 'Das Passiv betont den Vorgang: werden + Partizip II. Die handelnde Person kann weggelassen werden.', chinese: '被动态强调操作过程：werden + 第二分词；执行者可以不提。', example: 'Der Controller wurde nach der Prüfung ersetzt.', exampleZh: '检查后更换了控制器。' },
        mistakes: [{ wrong: 'Nach die Reparatur testen wir den Scooter.', correct: 'Nach der Reparatur testen wir den Scooter.', explanation: 'nach 支配第三格：die Reparatur → der Reparatur。' }],
        exercises: [
          { id: 'reparatur-b1-choice', kind: 'choice', prompt: '更换控制器后，维修记录还应包含什么？', choices: ['结果明确的功能测试记录。','只写“已修好”，不记录测试。','与维修无关的个人意见。'], correctIndex: 0, answer: 'Ergebnis des Funktionstests dokumentieren.', explanation: '更换部件后，应按规定完成并记录功能测试。' },
          { id: 'reparatur-b1-write', kind: 'write', prompt: '写一句被动态记录：控制器检查后被更换。', answer: 'Der Controller wurde nach der Prüfung ersetzt.', explanation: 'wurde + ersetzt 构成过去时被动态。' },
        ],
      },
      B2: {
        title: 'Bremsensensor, Qualität und Freigabe', objectives: ['说明制动传感器或机械制动部件检修后的验证范围。', '表达质量控制、未完成事项和放行条件。'],
        scenario: { german: 'Nach Arbeiten am Bremssensor wird der E-Scooter nur nach den vorgeschriebenen Prüfungen und der dokumentierten Freigabe zurückgegeben.', chinese: '制动传感器维修后，只有完成规定检查并记录放行，才交还电动滑板车。' },
        vocabulary: [
          { german: 'der Bremsensensor', chinese: '制动传感器', article: 'der', plural: 'Bremsensensoren' }, { german: 'der Bremshebel', chinese: '刹车手柄', article: 'der', plural: 'Bremshebel' },
          { german: 'die Qualitätskontrolle', chinese: '质量检查', article: 'die', plural: 'Qualitätskontrollen' }, { german: 'das Prüfergebnis', chinese: '检测结果', article: 'das', plural: 'Prüfergebnisse' },
        ],
        expressions: [{ german: 'Die Sicherheitsfunktion wurde nach dem Eingriff gemäß Prüfplan kontrolliert.', chinese: '操作后，安全功能已按照测试计划检查。' }, { german: 'Die Freigabe erfolgt erst, wenn alle Prüfschritte dokumentiert sind.', chinese: '只有所有检查步骤都记录完成后才会放行。' }, { german: 'Die Rückgabe wird bis zur Klärung des offenen Befunds zurückgestellt.', chinese: '在未解决的检查结果明确前，暂缓归还。' }],
        examples: [{ german: 'Der Sensor wurde ersetzt; die abschließende Prüfung steht noch aus.', chinese: '传感器已更换；最终检查尚未完成。' }, { german: 'Das Fahrzeug wurde erst nach dokumentierter Qualitätskontrolle freigegeben.', chinese: '车辆在记录质量检查后才获准放行。' }],
        dialogue: [{ speaker: 'Serviceleitung', german: 'Ist die Reparatur am Bremssensor abgeschlossen?', chinese: '制动传感器维修完成了吗？' }, { speaker: 'Techniker', german: 'Der Sensor ist ersetzt. Die Prüfung nach dem Prüfplan steht noch aus.', chinese: '传感器已更换，但测试计划中的检查尚未完成。' }, { speaker: 'Serviceleitung', german: 'Dann bleibt das Fahrzeug bis zur dokumentierten Freigabe in der Werkstatt.', chinese: '那车辆要留在车间，直到完成记录并放行。' }],
        grammar: { title: 'Bedingungen mit „erst wenn“', german: '„Erst wenn“ betont eine notwendige Voraussetzung. Im Nebensatz steht das Verb am Ende.', chinese: 'erst wenn 强调必要前提；从句变位动词放句末。', example: 'Erst wenn alle Prüfschritte dokumentiert sind, wird das Fahrzeug freigegeben.', exampleZh: '只有记录完所有测试步骤后，车辆才会放行。' },
        mistakes: [{ wrong: 'Das Fahrzeug ist freigegeben, obwohl der Funktionstest ist offen.', correct: 'Das Fahrzeug ist noch nicht freigegeben, weil der Funktionstest noch aussteht.', explanation: '用 weil 解释未放行原因，从句变位动词放末尾。' }],
        exercises: [
          { id: 'reparatur-b2-choice', kind: 'choice', prompt: '功能测试尚未完成时，工作记录应如何表述？', choices: ['Das Fahrzeug ist vollständig freigegeben.','Der Funktionstest steht noch aus; die Freigabe erfolgt danach.','Die Prüfung kann grundsätzlich entfallen.'], correctIndex: 1, answer: 'Der Funktionstest steht noch aus; die Freigabe erfolgt danach.', explanation: '清楚说明未完成测试和后续放行条件。' },
          { id: 'reparatur-b2-write', kind: 'write', prompt: '用 erst wenn 说明：全部检查记录完成后才放行车辆。', answer: 'Erst wenn alle Prüfschritte dokumentiert sind, wird das Fahrzeug freigegeben.', explanation: 'erst wenn 从句说明必要条件；主句被动态动词 wird 位于第二位。' },
        ],
      },
    },
  },
  {
    id: 'dokumentation', title: 'Technische Dokumentation', levels: {
      A2: {
        title: 'Einen kurzen Werkstattbericht schreiben', objectives: ['按栏目记录客户描述、检查和已完成措施。', '使用短句区分客户说法与自己的观察。'],
        scenario: { german: 'Ein Werkstattbericht hält Auftrag, Fehlerbeschreibung und erste Maßnahme kurz und nachvollziehbar fest.', chinese: '维修报告简要、可追溯地记录工单、故障描述和初步措施。' },
        vocabulary: [
          { german: 'der Werkstattbericht', chinese: '维修报告', article: 'der', plural: 'Werkstattberichte' }, { german: 'die Fehlerbeschreibung', chinese: '故障描述', article: 'die', plural: 'Fehlerbeschreibungen' },
          { german: 'die Maßnahme', chinese: '措施', article: 'die', plural: 'Maßnahmen' }, { german: 'der Auftrag', chinese: '工单；任务', article: 'der', plural: 'Aufträge' },
        ],
        expressions: [{ german: 'Kundenangabe: Der Scooter lädt nicht.', chinese: '客户描述：滑板车无法充电。' }, { german: 'Bei der Sichtprüfung wurde … festgestellt.', chinese: '目视检查中发现……' }, { german: 'Folgende Maßnahme wurde durchgeführt: …', chinese: '已采取以下措施：……' }],
        examples: [{ german: 'Fehlerbeschreibung: Die Ladeanzeige bleibt beim Anschließen aus.', chinese: '故障描述：接上充电器后，充电指示灯不亮。' }, { german: 'Maßnahme: Ladegerät und Anschluss äußerlich geprüft.', chinese: '措施：对充电器和接口进行了外观检查。' }],
        dialogue: [{ speaker: 'Teamleiterin', german: 'Ist klar, was der Kunde berichtet hat und was Sie selbst beobachtet haben?', chinese: '客户的描述和您自己观察到的情况是否分开写清楚了？' }, { speaker: 'Techniker', german: 'Ja. Ich habe beides in getrennten Zeilen notiert.', chinese: '是的，我分别记录在两行中。' }, { speaker: 'Teamleiterin', german: 'Gut. Ergänzen Sie noch die durchgeführte Maßnahme.', chinese: '很好。再补上已采取的措施。' }],
        grammar: { title: 'Nomen und kurze Berichtssätze', german: 'Überschriften wie „Fehlerbeschreibung“ strukturieren Berichte. Kurze Hauptsätze halten Beobachtungen klar.', chinese: '“故障描述”等名词标题能组织报告；简短主句可清楚记录观察。', example: 'Bei der Sichtprüfung wurde ein beschädigter Stecker festgestellt.', exampleZh: '目视检查时发现一个损坏的插头。' },
        mistakes: [{ wrong: 'Der Kunde sagt, und es ist kaputt.', correct: 'Kundenangabe: Der Scooter lädt nicht. Sichtprüfung: Stecker beschädigt.', explanation: '把客户描述与检查结果分开记录，避免信息混淆。' }],
        documentation: { title: 'Werkstattbericht · Kurzvorlage', fields: [
          { label: 'Fehlerbeschreibung', example: 'Kunde meldet: Der Scooter lädt nicht.', chinese: '故障描述：客户反馈滑板车无法充电。' },
          { label: 'Durchgeführte Maßnahmen', example: 'Ladegerät und Anschluss äußerlich geprüft.', chinese: '已采取措施：外观检查充电器和接口。' },
          { label: 'Prüfergebnis', example: 'Kontrollleuchte bleibt aus; Ursache offen.', chinese: '检查结果：指示灯不亮；原因尚未确定。' },
        ] },
        exercises: [
          { id: 'dokumentation-a2-choice', kind: 'choice', prompt: '哪一条明确标注了客户提供的信息？', choices: ['Kundenangabe: Der Scooter lädt nicht.','Controller defekt.','Reparatur abgeschlossen.'], correctIndex: 0, answer: 'Kundenangabe: Der Scooter lädt nicht.', explanation: 'Kundenangabe 标明这是客户的描述，不是维修人员确认的原因。' },
          { id: 'dokumentation-a2-write', kind: 'write', prompt: '写一条简短记录：目视检查发现插头损坏。', answer: 'Sichtprüfung: Stecker beschädigt.', explanation: '参考记录简洁明确，并标出检查方式和发现。' },
        ],
      },
      B1: {
        title: 'Maßnahmen und Prüfergebnis dokumentieren', objectives: ['记录采取的措施、零件消耗和功能测试结果。', '用完成时或被动态简明说明已完成的工作。'],
        scenario: { german: 'Nach einem Displaytausch dokumentieren Sie Teilenummer, Maßnahme, Funktionstest und das Ergebnis der abschließenden Qualitätskontrolle.', chinese: '更换显示屏后，记录零件编号、措施、功能测试和最终质量检查结果。' },
        vocabulary: [
          { german: 'das Prüfergebnis', chinese: '检测结果', article: 'das', plural: 'Prüfergebnisse' }, { german: 'der Ersatzteilverbrauch', chinese: '备件消耗', article: 'der', plural: 'Ersatzteilverbräuche' },
          { german: 'die Teilenummer', chinese: '零件编号', article: 'die', plural: 'Teilenummern' }, { german: 'die Qualitätskontrolle', chinese: '质量检查', article: 'die', plural: 'Qualitätskontrollen' },
        ],
        expressions: [{ german: 'Das Ersatzteil mit der Teilenummer … wurde verbaut.', chinese: '已安装零件编号为……的备件。' }, { german: 'Der Funktionstest verlief ohne Auffälligkeiten.', chinese: '功能测试未发现异常。' }, { german: 'Weitere Maßnahmen sind derzeit nicht erforderlich.', chinese: '目前不需要进一步措施。' }],
        examples: [{ german: 'Durchgeführte Maßnahmen: Dashboard ersetzt und Steckverbindung geprüft.', chinese: '已采取措施：更换仪表板并检查插头连接。' }, { german: 'Prüfergebnis: Anzeige und Bedientasten reagieren im vorgesehenen Test.', chinese: '检测结果：在规定测试中，显示和按键均有响应。' }],
        dialogue: [{ speaker: 'Kollegin', german: 'Haben Sie den Ersatzteilverbrauch eingetragen?', chinese: '您记录备件消耗了吗？' }, { speaker: 'Techniker', german: 'Ja, Teilenummer und Menge sind im Bericht vermerkt.', chinese: '记了，零件编号和数量都写在报告里。' }, { speaker: 'Kollegin', german: 'Und wie war das Prüfergebnis?', chinese: '检测结果怎么样？' }, { speaker: 'Techniker', german: 'Der Funktionstest verlief ohne Auffälligkeiten.', chinese: '功能测试未发现异常。' }],
        grammar: { title: 'Passiv und Partizip II im Bericht', german: 'Das Passiv („wurde geprüft“) stellt die Maßnahme in den Mittelpunkt. Partizipien können knappe Prüfergebnisse beschreiben.', chinese: '被动态“wurde geprüft”突出措施；分词可简洁描述检查结果。', example: 'Das Dashboard wurde ersetzt und die Anzeige anschließend geprüft.', exampleZh: '仪表板已更换，随后检查了显示情况。' },
        mistakes: [{ wrong: 'Wir haben gewechselt das Display.', correct: 'Wir haben das Display gewechselt.', explanation: '完成时中，变位助动词在第二位，第二分词放句末。' }],
        documentation: { title: 'Werkstattbericht · Maßnahmen und Prüfergebnis', fields: [
          { label: 'Durchgeführte Maßnahmen', example: 'Dashboard nach Serviceanleitung ersetzt; Steckverbindung geprüft.', chinese: '已采取措施：依维修说明更换仪表板并检查连接。' },
          { label: 'Prüfergebnis', example: 'Anzeige und Bedientasten im vorgesehenen Test ohne Auffälligkeiten.', chinese: '检测结果：规定测试中显示和按键未发现异常。' },
          { label: 'Ersatzteilverbrauch', example: '1 × Dashboard, Teilenummer laut Auftrag …', chinese: '备件消耗：1 个仪表板，零件编号见工单……' },
        ] },
        exercises: [
          { id: 'dokumentation-b1-choice', kind: 'choice', prompt: '哪条记录最适合说明维修后检查结果？', choices: ['Alles gut.','Prüfergebnis: Anzeige und Bedientasten reagierten im vorgesehenen Test ohne Auffälligkeiten.','Scooter fährt bestimmt wieder.'], correctIndex: 1, answer: 'Prüfergebnis: Anzeige und Bedientasten reagierten im vorgesehenen Test ohne Auffälligkeiten.', explanation: '具体写出测试范围和观察结果，比笼统评价更可追溯。' },
          { id: 'dokumentation-b1-write', kind: 'write', prompt: '写一条措施记录：更换仪表板并检查插头连接。', answer: 'Dashboard ersetzt und Steckverbindung geprüft.', explanation: '用两个过去分词短语简洁记录已完成的措施。' },
        ],
      },
      B2: {
        title: 'Befund, mögliche Ursache und Empfehlungen trennen', objectives: ['分别记录客观发现、可能原因和建议的后续措施。', '给出范围明确、可追溯且不夸大的维修报告。'],
        scenario: { german: 'Ein Fehler tritt bei der Abschlussprüfung erneut auf. Sie dokumentieren den Befund, benennen eine mögliche Ursache als Hypothese und empfehlen die nächste Prüfung.', chinese: '最终检查中故障再次出现。您记录发现，将可能原因标为假设，并建议下一步检查。' },
        vocabulary: [
          { german: 'der Befund', chinese: '检查发现；诊断结果', article: 'der', plural: 'Befunde' }, { german: 'die Ursache', chinese: '原因', article: 'die', plural: 'Ursachen' },
          { german: 'die Folgemaßnahme', chinese: '后续措施', article: 'die', plural: 'Folgemaßnahmen' }, { german: 'die Ersatzteilposition', chinese: '备件项目', article: 'die', plural: 'Ersatzteilpositionen' },
        ],
        expressions: [{ german: 'Als mögliche, bislang nicht bestätigte Ursache kommt … infrage.', chinese: '……可能是尚未确认的原因之一。' }, { german: 'Zur Eingrenzung wird eine Prüfung gemäß Modellunterlagen empfohlen.', chinese: '建议依型号资料进行检查以缩小原因范围。' }, { german: 'Der Ersatzteilverbrauch ist dem Auftrag eindeutig zugeordnet.', chinese: '备件消耗已明确关联到该工单。' }],
        examples: [{ german: 'Befund: Der Fehler trat im dokumentierten Abschlusstest erneut auf.', chinese: '发现：在记录的最终测试中故障再次出现。' }, { german: 'Mögliche Ursache: Eine Kontaktunterbrechung kann nicht ausgeschlossen werden.', chinese: '可能原因：不能排除接触中断。' }, { german: 'Empfehlung: Steckverbindung gemäß freigegebener Prüfanweisung weiter untersuchen.', chinese: '建议：依获准的检测说明进一步检查连接器。' }],
        dialogue: [{ speaker: 'Qualitätssicherung', german: 'Ist der Controller als Ursache bestätigt?', chinese: '控制器故障已经确认了吗？' }, { speaker: 'Technikerin', german: 'Nein. Der Befund ist reproduzierbar, die Ursache aber noch offen.', chinese: '还没有。现象可以复现，但原因仍未确定。' }, { speaker: 'Qualitätssicherung', german: 'Bitte führen Sie die empfohlene Folgemaßnahme getrennt vom Befund auf.', chinese: '请把建议的后续措施与检查发现分开列出。' }],
        grammar: { title: 'Modalität für Hypothesen und Empfehlungen', german: '„Könnte“, „möglicherweise“ und „wird empfohlen“ unterscheiden Vermutung, Befund und Empfehlung.', chinese: 'könnte、möglicherweise 和 wird empfohlen 用于区分可能性、检查发现和建议。', example: 'Als mögliche Ursache könnte eine Kontaktunterbrechung infrage kommen.', exampleZh: '接触中断可能是原因之一。' },
        mistakes: [{ wrong: 'Ursache ist Controller, wahrscheinlich.', correct: 'Mögliche Ursache: Ein Controllerfehler kann derzeit nicht ausgeschlossen werden.', explanation: '把假设明确标为可能原因，并避免写成已确认结论。' }],
        documentation: { title: 'Werkstattbericht · Befund und Folgemaßnahmen', fields: [
          { label: 'Fehlerbeschreibung', example: 'Kunde meldet sporadischen Ausfall der Anzeige während der Fahrt.', chinese: '故障描述：客户反馈行驶中显示屏偶发失灵。' },
          { label: 'Durchgeführte Maßnahmen', example: 'Steckverbindung nach freigegebener Prüfanweisung kontrolliert.', chinese: '已采取措施：依获准的检测说明检查连接器。' },
          { label: 'Prüfergebnis', example: 'Fehler trat im dokumentierten Abschlusstest erneut auf.', chinese: '检测结果：记录的最终测试中故障再次出现。' },
          { label: 'Mögliche Ursache', example: 'Kontaktunterbrechung kann nicht ausgeschlossen werden; nicht bestätigt.', chinese: '可能原因：不能排除接触中断；尚未确认。' },
          { label: 'Weitere empfohlene Maßnahmen', example: 'Stecker und Leitung gemäß Modellunterlagen weiter untersuchen.', chinese: '建议的后续措施：依据型号资料进一步检查插头和线路。' },
          { label: 'Ersatzteilverbrauch', example: 'Kein Ersatzteil verbaut; Verbrauch: 0 Stück.', chinese: '备件消耗：未安装备件；消耗数量为 0。' },
        ] },
        exercises: [
          { id: 'dokumentation-b2-choice', kind: 'choice', prompt: '哪种记录清楚区分了发现、假设和建议？', choices: ['Controller defekt. Controller wechseln.','Befund: Fehler erneut aufgetreten. Mögliche Ursache: Kontaktunterbrechung, nicht bestätigt. Empfehlung: Leitung nach Modellvorgabe prüfen.','Reparatur ohne Ergebnis abgeschlossen.'], correctIndex: 1, answer: 'Befund, mögliche Ursache und Empfehlung werden getrennt aufgeführt.', explanation: '报告应分别写客观结果、尚未确认的假设和建议措施。' },
          { id: 'dokumentation-b2-write', kind: 'write', prompt: '写一条简洁维修记录：故障复现，接触问题尚未确认，建议依型号资料继续检查。', answer: 'Befund: Fehler erneut aufgetreten. Mögliche Ursache: Kontaktproblem, nicht bestätigt. Empfehlung: weitere Prüfung gemäß Modellunterlagen.', explanation: '用栏目标签区分发现、假设和建议，并明确原因未确认。' },
        ],
      },
    },
  },
  {
    id: 'kommunikation', title: 'Kommunikation im technischen Beruf', levels: {
      A2: {
        title: 'Kunden und Kolleginnen verständlich informieren', objectives: ['礼貌询问客户症状并复述重点。', '用易懂语言说明目前进展，不承诺未经确认的维修时间。'],
        scenario: { german: 'Ein Kunde fragt, wann sein Scooter fertig ist. Sie erklären, dass die Prüfung noch läuft und Sie sich nach dem Ergebnis melden.', chinese: '客户询问滑板车何时修好。您说明检查仍在进行，并将在有结果后联系。' },
        vocabulary: [
          { german: 'die Rückfrage', chinese: '追问；补充询问', article: 'die', plural: 'Rückfragen' }, { german: 'der Kostenvoranschlag', chinese: '维修报价', article: 'der', plural: 'Kostenvoranschläge' },
          { german: 'die Rückmeldung', chinese: '反馈；回复', article: 'die', plural: 'Rückmeldungen' }, { german: 'die Ersatzteilbestellung', chinese: '备件订购', article: 'die', plural: 'Ersatzteilbestellungen' },
        ],
        expressions: [{ german: 'Die Prüfung ist noch nicht abgeschlossen.', chinese: '检查还没有完成。' }, { german: 'Sobald wir mehr wissen, melden wir uns bei Ihnen.', chinese: '一旦有更多消息，我们会联系您。' }, { german: 'Das Ersatzteil ist bestellt, aber noch nicht eingetroffen.', chinese: '备件已订购，但还没有到货。' }],
        examples: [{ german: 'Ich fasse kurz zusammen, was bisher geprüft wurde.', chinese: '我简单总结一下目前已检查的内容。' }, { german: 'Vor einer Reparatur mit zusätzlichen Kosten fragen wir Sie zuerst.', chinese: '如果维修会产生额外费用，我们会先征求您的同意。' }],
        dialogue: [{ speaker: 'Kunde', german: 'Kann ich den Scooter morgen abholen?', chinese: '我明天可以来取滑板车吗？' }, { speaker: 'Servicekraft', german: 'Das kann ich noch nicht bestätigen. Die Prüfung läuft noch.', chinese: '我现在还不能确认，检查仍在进行。' }, { speaker: 'Kunde', german: 'Wann bekomme ich Bescheid?', chinese: '我什么时候能收到消息？' }, { speaker: 'Servicekraft', german: 'Wir melden uns, sobald das Ergebnis vorliegt.', chinese: '有结果后我们会联系您。' }],
        grammar: { title: 'Zeitangaben mit „sobald“', german: '„Sobald“ beschreibt, dass eine Handlung direkt nach einem Ereignis erfolgt. Das Verb steht im Nebensatz am Ende.', chinese: 'sobald 表示一件事发生后立即进行另一件事；从句动词放句末。', example: 'Sobald das Ersatzteil da ist, informieren wir Sie.', exampleZh: '备件一到，我们就通知您。' },
        mistakes: [{ wrong: 'Wir melden uns, sobald das Teil kommt an.', correct: 'Wir melden uns, sobald das Teil ankommt.', explanation: '从句中可分动词前缀与变位动词合并，并放在句末。' }],
        exercises: [
          { id: 'kommunikation-a2-choice', kind: 'choice', prompt: '检查尚未完成时，哪种回复最合适？', choices: ['Ihr Scooter ist morgen sicher fertig.','Die Prüfung läuft noch. Sobald das Ergebnis vorliegt, melden wir uns.','Wir wissen nichts.'], correctIndex: 1, answer: 'Die Prüfung läuft noch. Sobald das Ergebnis vorliegt, melden wir uns.', explanation: '清楚说明进度，并避免承诺尚未确认的完成时间。' },
          { id: 'kommunikation-a2-write', kind: 'write', prompt: '告诉客户：备件已订购，但尚未到货。', answer: 'Das Ersatzteil ist bestellt, aber noch nicht eingetroffen.', explanation: 'eingetroffen 表示“已到达/到货”。' },
        ],
      },
      B1: {
        title: 'Ersatzteile und Werkstattabläufe koordinieren', objectives: ['向仓库提供零件编号、数量和所需时间。', '协调工单优先级、库存状态和交接信息。'],
        scenario: { german: 'Für einen Reparaturauftrag fehlt ein Bremsensensor. Sie fragen im Lager nach Bestand und voraussichtlichem Liefertermin.', chinese: '一个维修工单缺少制动传感器。您向仓库询问库存和预计交货日期。' },
        vocabulary: [
          { german: 'der Lagerbestand', chinese: '库存量', article: 'der', plural: 'Lagerbestände' }, { german: 'die Teilenummer', chinese: '零件编号', article: 'die', plural: 'Teilenummern' },
          { german: 'der Liefertermin', chinese: '交货日期', article: 'der', plural: 'Liefertermine' }, { german: 'die Übergabe', chinese: '交接', article: 'die', plural: 'Übergaben' },
        ],
        expressions: [{ german: 'Bitte prüfen Sie den Lagerbestand anhand der Teilenummer.', chinese: '请依据零件编号核对库存。' }, { german: 'Für den Auftrag benötigen wir zwei Stück bis Donnerstag.', chinese: '该工单需要两件，最迟周四到。' }, { german: 'Der Auftrag wird an die nächste Schicht übergeben.', chinese: '工单将交给下一班组。' }],
        examples: [{ german: 'Das benötigte Ersatzteil ist derzeit nicht auf Lager.', chinese: '所需备件目前没有库存。' }, { german: 'Die offene Bestellung und der Liefertermin sind im Auftrag vermerkt.', chinese: '未完成的订购和交货日期已记入工单。' }],
        dialogue: [{ speaker: 'Techniker', german: 'Haben wir den Bremsensensor mit der Teilenummer 83-14 auf Lager?', chinese: '库存里有零件编号 83-14 的制动传感器吗？' }, { speaker: 'Lagerist', german: 'Ein Stück ist verfügbar. Ein weiteres kommt voraussichtlich Donnerstag.', chinese: '有一件。另一件预计周四到货。' }, { speaker: 'Techniker', german: 'Bitte reservieren Sie das verfügbare Teil für Auftrag 271.', chinese: '请把现有部件留给工单 271。' }],
        grammar: { title: 'Infinitivkonstruktion mit „um … zu“', german: '„Um … zu“ erklärt den Zweck einer Handlung. Das Subjekt des Haupt- und Infinitivsatzes ist gleich.', chinese: 'um … zu 用来说明目的，主句和不定式短语的主语相同。', example: 'Ich prüfe den Lagerbestand, um den Termin zu bestätigen.', exampleZh: '我核对库存，以便确认日期。' },
        mistakes: [{ wrong: 'Ich reserviere das Teil für den Auftrag, um die Reparatur kann planen.', correct: 'Ich reserviere das Teil, um die Reparatur planen zu können.', explanation: 'um … zu 结构中不能再使用变位情态动词 kann。' }],
        exercises: [
          { id: 'kommunikation-b1-choice', kind: 'choice', prompt: '向仓库询问备件时，哪条信息最便于准确查找？', choices: ['„Haben wir das Teil?“','Teilenummer, benötigte Menge und gewünschter Termin.','Scooterfarbe und Kundenvorname.'], correctIndex: 1, answer: 'Teilenummer, benötigte Menge und gewünschter Termin.', explanation: '零件编号、数量和所需日期能帮助仓库准确核对和安排。' },
          { id: 'kommunikation-b1-write', kind: 'write', prompt: '写一句请求仓库依据零件编号核对库存。', answer: 'Bitte prüfen Sie den Lagerbestand anhand der Teilenummer.', explanation: 'anhand + Genitiv 表示“依据……”。' },
        ],
      },
      B2: {
        title: 'Befunde adressatengerecht übergeben', objectives: ['向客户解释技术发现、限制条件和下一步。', '向同事交接风险、未完成检查与质量放行状态。'],
        scenario: { german: 'Ein Kunde benötigt eine verständliche Erklärung zu einem nicht bestätigten Fehler. Gleichzeitig muss die Werkstatt intern offene Prüfschritte eindeutig übergeben.', chinese: '客户需要理解尚未确认的故障判断；同时，车间内部必须清楚交接未完成的检查步骤。' },
        vocabulary: [
          { german: 'die Fehlerursache', chinese: '故障原因', article: 'die', plural: 'Fehlerursachen' }, { german: 'die Einschränkung', chinese: '限制条件', article: 'die', plural: 'Einschränkungen' },
          { german: 'der Übergabevermerk', chinese: '交接记录', article: 'der', plural: 'Übergabevermerke' }, { german: 'die Rücksprache', chinese: '沟通确认；商议', article: 'die', plural: 'Rücksprachen' },
        ],
        expressions: [{ german: 'Der Befund ist eindeutig; die Fehlerursache ist jedoch noch nicht bestätigt.', chinese: '检查发现明确，但故障原因尚未确认。' }, { german: 'Vor der Freigabe ist noch eine Prüfung gemäß Arbeitsanweisung erforderlich.', chinese: '放行前仍需依作业指导完成一项检查。' }, { german: 'Ich übergebe den Vorgang mit den offenen Punkten an die nächste Schicht.', chinese: '我会将该事项及未完成内容交接给下一班组。' }],
        examples: [{ german: 'Für eine belastbare Aussage benötigen wir zunächst die modellspezifischen Prüfdaten.', chinese: '要作出可靠判断，我们首先需要该型号的检测数据。' }, { german: 'Die Kundin wurde über den Zwischenstand und den nächsten Rückmeldetermin informiert.', chinese: '已告知客户当前进展和下次反馈时间。' }],
        dialogue: [{ speaker: 'Kunde', german: 'Ist der Controller also definitiv defekt?', chinese: '所以控制器肯定坏了吗？' }, { speaker: 'Serviceberaterin', german: 'Das ist noch nicht bestätigt. Wir haben einen auffälligen Befund und prüfen die Verbindung gemäß den Unterlagen Ihres Modells.', chinese: '目前还未确认。我们发现一项异常，正在依据您这款设备的资料检查连接。' }, { speaker: 'Kunde', german: 'Wann erhalte ich eine Rückmeldung?', chinese: '我什么时候能收到回复？' }, { speaker: 'Serviceberaterin', german: 'Wir melden uns, sobald die Prüfung abgeschlossen ist, spätestens am vereinbarten Termin.', chinese: '检查完成后我们会联系您，最迟不超过约定时间。' }],
        grammar: { title: 'Konzessive und einschränkende Formulierungen', german: '„Zwar …, aber …“ oder „noch nicht bestätigt“ grenzt eine Aussage ein, ohne den Befund zu verschweigen.', chinese: 'zwar … aber … 或 noch nicht bestätigt 可限定结论，同时保留已观察到的事实。', example: 'Der Befund ist zwar auffällig, die Ursache ist aber noch nicht bestätigt.', exampleZh: '虽然检查结果异常，但原因尚未确认。' },
        mistakes: [{ wrong: 'Der Controller ist kaputt, vielleicht.', correct: 'Ein Controllerfehler ist möglich, aber noch nicht bestätigt.', explanation: '把可能性与确认结果分开，避免前后矛盾。' }],
        exercises: [
          { id: 'kommunikation-b2-choice', kind: 'choice', prompt: '哪种说明既透明又没有把可能原因说成定论？', choices: ['Der Controller ist sicher defekt.','Der Befund ist auffällig; ein Controllerfehler ist möglich, aber noch nicht bestätigt.','Wir sagen dem Kunden nichts.'], correctIndex: 1, answer: 'Der Befund ist auffällig; ein Controllerfehler ist möglich, aber noch nicht bestätigt.', explanation: '清楚区分观察结果和未确认假设，并说明当前沟通状态。' },
          { id: 'kommunikation-b2-write', kind: 'write', prompt: '写一句交接语：将未完成检查交给下一班组。', answer: 'Ich übergebe den Vorgang mit den offenen Prüfpunkten an die nächste Schicht.', explanation: 'offene Prüfpunkte 准确指出尚未完成的检查项目。' },
        ],
      },
    },
  },
]

export const technicalLessons: TechnicalLesson[] = sections.flatMap(section => technicalLevels.map((level): TechnicalLesson => ({
  ...section.levels[level], id: `${section.id}-${level.toLowerCase()}`, section: section.id, level,
})))
