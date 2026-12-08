export type SustainabilityLevel = 'A2' | 'B1' | 'B2'
export type SustainabilitySectionId = 'klima' | 'bilanz' | 'lca' | 'energie' | 'bericht'
export type SustainabilityExercise =
  | { id: string; kind: 'choice'; prompt: string; choices: string[]; answer: string; correctIndex: number; explanation: string }
  | { id: string; kind: 'write'; prompt: string; answer: string; explanation: string }
export type SustainabilityLesson = {
  id: string; section: SustainabilitySectionId; level: SustainabilityLevel; title: string; objectives: string[]
  scenario: { german: string; chinese: string }
  vocabulary: { article: string; german: string; plural: string; chinese: string }[]
  expressions: { german: string; chinese: string }[]
  examples: { german: string; chinese: string }[]
  dialogue: { speaker: string; german: string; chinese: string }[]
  grammar: { title: string; german: string; chinese: string; example: string; exampleZh: string }
  mistakes: { wrong: string; correct: string; explanation: string }[]
  exercises: SustainabilityExercise[]
}
export const sustainabilityLevels: SustainabilityLevel[] = ['A2', 'B1', 'B2']
export const sustainabilitySections: { id: SustainabilitySectionId; title: string; chinese: string }[] = [
  { id: 'klima', title: 'Nachhaltigkeit und Klimawandel', chinese: '可持续发展与气候变化' },
  { id: 'bilanz', title: 'CO₂-Bilanz und Treibhausgasemissionen', chinese: '碳盘查与温室气体排放' },
  { id: 'lca', title: 'Lebenszyklusanalyse (LCA)', chinese: '生命周期评价' },
  { id: 'energie', title: 'Energie und Dekarbonisierung', chinese: '能源与脱碳' },
  { id: 'bericht', title: 'Nachhaltigkeitsberichterstattung und Kommunikation', chinese: '可持续发展报告与沟通' },
]
type Topic = Omit<SustainabilityLesson, 'id' | 'section' | 'level' | 'title' | 'objectives' | 'exercises' | 'grammar'> & {
  title: string; objectives: string[]; grammarByLevel: Record<SustainabilityLevel, SustainabilityLesson['grammar']>; choice: { prompt: string; choices: string[]; correctIndex: number; explanation: string }; write: { prompt: string; answer: string; explanation: string }
}
const topics: Record<SustainabilitySectionId, Topic> = {
 klima: {
  title: 'Nachhaltigkeit im Unternehmen erklären', objectives: ['Nachhaltigkeit und Klimaschutz im Arbeitsalltag erklären.', 'Ressourceneffizienz und Kreislaufwirtschaft an Mobilitätsbeispielen beschreiben.'],
  scenario: { german: 'Ein Mobilitätsunternehmen prüft, wie es Materialeinsatz, Energieverbrauch und Abfall bei der Herstellung und Nutzung seiner E-Scooter verringern kann.', chinese: '一家出行企业正在评估如何减少电动滑板车制造和使用过程中的材料消耗、能源使用与废弃物。' },
  vocabulary: [
   { article: 'die', german: 'Nachhaltigkeit', plural: '—', chinese: '可持续性' }, { article: 'der', german: 'Klimawandel', plural: '—', chinese: '气候变化' }, { article: 'das', german: 'Treibhausgas', plural: 'Treibhausgase', chinese: '温室气体' }, { article: 'die', german: 'Ressourceneffizienz', plural: '—', chinese: '资源利用效率' }, { article: 'die', german: 'Kreislaufwirtschaft', plural: 'Kreislaufwirtschaften (selten)', chinese: '循环经济' },
  ],
  expressions: [{ german: 'Wir möchten den Materialverbrauch senken.', chinese: '我们希望降低材料消耗。' }, { german: 'Die Maßnahme unterstützt den Klimaschutz.', chinese: '这项措施有助于气候保护。' }],
  examples: [{ german: 'Eine längere Nutzungsdauer kann den Ressourcenbedarf pro Nutzungsjahr verringern.', chinese: '延长使用寿命可以降低每个使用年度的资源需求。' }, { german: 'Wir prüfen, ob reparierbare Akkus die Kreislaufwirtschaft unterstützen.', chinese: '我们正在评估可维修电池是否有助于循环经济。' }],
  dialogue: [{ speaker: 'Kollegin', german: 'Welche Umweltmaßnahme hat derzeit Priorität?', chinese: '目前哪项环保措施最优先？' }, { speaker: 'Projektleiter', german: 'Wir verbessern zuerst die Reparierbarkeit und erfassen danach die Wirkung.', chinese: '我们先提高可维修性，然后再记录其效果。' }],
  grammarByLevel: {
   A2: { title: 'Modalverb „möchten“ + Infinitiv', german: 'Mit möchten beschreiben Sie ein Ziel oder einen Wunsch. Das Vollverb steht am Satzende im Infinitiv.', chinese: '用 möchten 表达目标或意愿；实义动词以原形放在句末。', example: 'Wir möchten weniger Material verwenden.', exampleZh: '我们希望减少材料使用。' },
   B1: { title: '„damit“ für Ziele', german: 'Ein damit-Satz nennt den Zweck; das konjugierte Verb steht am Ende.', chinese: 'damit 从句表示目的，变位动词放在从句末尾。', example: 'Wir verlängern die Nutzungsdauer, damit weniger Geräte ersetzt werden müssen.', exampleZh: '我们延长使用寿命，以减少设备更换。' },
   B2: { title: '„indem“ für Maßnahmen', german: 'Indem beschreibt, auf welche Weise ein Ziel erreicht wird. Das Verb steht im Nebensatz am Ende.', chinese: 'indem 从句说明实现目标的方式，变位动词置于从句末尾。', example: 'Das Unternehmen senkt den Ressourcenbedarf, indem es Bauteile reparierbar gestaltet.', exampleZh: '企业通过将部件设计为可维修来降低资源需求。' },
  },
  mistakes: [{ wrong: 'Wir schützen das Klima durch weniger Abfall machen.', correct: 'Wir schützen das Klima, indem wir weniger Abfall produzieren.', explanation: 'Nach indem folgt ein Nebensatz mit Verb am Ende; alternativ: „durch weniger Abfall“ als Nominalgruppe.' }],
  choice: { prompt: 'Welche Formulierung beschreibt eine Maßnahme grammatisch richtig?', choices: ['Wir senken Abfall, indem wir Verpackungen wiederverwenden.', 'Wir senken Abfall, indem wir Verpackungen wiederverwenden können wir.'], correctIndex: 0, explanation: 'Im indem-Satz steht das konjugierte Verb am Ende.' },
  write: { prompt: 'Schreiben Sie zwei Sätze über eine konkrete Nachhaltigkeitsmaßnahme für E-Scooter.', answer: 'Wir verlängern die Lebensdauer der E-Scooter, indem wir Akkus und Bauteile reparierbar gestalten. So benötigen wir weniger neue Materialien.', explanation: 'Eine gute Antwort nennt die Maßnahme und erklärt ihre erwartete Wirkung, ohne unbelegte Zahlen zu behaupten.' },
 },
 bilanz: {
  title: 'Unternehmens- und Produktfußabdruck beschreiben', objectives: ['Scope 1, Scope 2 und Scope 3 sprachlich unterscheiden.', 'Aktivitätsdaten, Emissionsfaktoren und CO₂-Äquivalente in einer Bilanz erklären.'],
  scenario: { german: 'Das Nachhaltigkeitsteam erstellt ein Treibhausgasinventar. Es sammelt Kraftstoffdaten der Firmenflotte, Stromdaten des Werks und Informationen zu eingekauften Batterien und Transporten.', chinese: '可持续发展团队正在编制温室气体清单，收集公司车队燃料、工厂电力，以及采购电池和运输的信息。' },
  vocabulary: [
   { article: 'die', german: 'Treibhausgasbilanz', plural: 'Treibhausgasbilanzen', chinese: '温室气体盘查' }, { article: 'die', german: 'Aktivitätsdaten', plural: 'Aktivitätsdaten', chinese: '活动数据' }, { article: 'der', german: 'Emissionsfaktor', plural: 'Emissionsfaktoren', chinese: '排放因子' }, { article: 'das', german: 'CO₂-Äquivalent', plural: 'CO₂-Äquivalente', chinese: '二氧化碳当量' }, { article: 'der', german: 'Produktfußabdruck', plural: 'Produktfußabdrücke', chinese: '产品碳足迹' },
  ],
  expressions: [{ german: 'Die Daten stammen aus dem Geschäftsjahr …', chinese: '数据来自……财年。' }, { german: 'Für diese Kategorie verwenden wir den dokumentierten Emissionsfaktor.', chinese: '我们为该类别使用有记录的排放因子。' }],
  examples: [{ german: 'Scope 1 umfasst direkte Emissionen aus Quellen, die das Unternehmen besitzt oder kontrolliert.', chinese: 'Scope 1 包括企业拥有或控制的排放源产生的直接排放。' }, { german: 'Eingekaufter Strom wird im Unternehmensinventar als Scope 2 erfasst; Emissionen der Lieferkette können Scope 3 zugeordnet werden.', chinese: '企业清单中的外购电力属于 Scope 2；供应链排放可归入 Scope 3。' }],
  dialogue: [{ speaker: 'Analystin', german: 'Uns fehlen noch die Transportdaten des Batterieherstellers.', chinese: '我们还缺电池制造商的运输数据。' }, { speaker: 'Einkauf', german: 'Ich frage die Aktivitätsdaten und die verwendete Berechnungsmethode an.', chinese: '我会询问活动数据和所采用的计算方法。' }],
  grammarByLevel: {
   A2: { title: '„kommen aus“ + Dativ', german: 'Mit „aus“ nennen Sie eine Quelle. Danach steht der Dativ.', chinese: '用 aus 表示数据来源，后接第三格。', example: 'Die Stromdaten kommen aus dem Werk.', exampleZh: '电力数据来自工厂。' },
   B1: { title: 'Passiv für Bilanzprozesse', german: 'Das Passiv stellt den Prozess oder das Ergebnis in den Mittelpunkt: werden + Partizip II.', chinese: '被动态突出流程或结果：werden + 第二分词。', example: 'Die Emissionen werden in CO₂-Äquivalenten angegeben.', exampleZh: '排放量以二氧化碳当量表示。' },
   B2: { title: 'Relativsätze zur Abgrenzung', german: 'Ein Relativsatz ergänzt eine Bezugsgröße; das Verb steht am Ende.', chinese: '关系从句补充说明先行词，变位动词位于从句末尾。', example: 'Scope 3 umfasst weitere indirekte Emissionen, die entlang der Wertschöpfungskette entstehen.', exampleZh: 'Scope 3 包括价值链上产生的其他间接排放。' },
  },
  mistakes: [{ wrong: 'Scope 2 ist der Strom, den wir selbst erzeugen.', correct: 'Scope 2 umfasst Emissionen aus der Erzeugung eingekaufter Energie, die das Unternehmen verbraucht.', explanation: 'Scope 2 bezieht sich auf Emissionen aus der Erzeugung eingekaufter Energie; selbst erzeugte Energie ist nicht pauschal Scope 2.' }],
  choice: { prompt: 'Welche Zuordnung ist im üblichen GHG-Protocol-Rahmen korrekt?', choices: ['Benzin in eigenen Lieferwagen: Scope 1', 'Eingekaufter Strom: immer Scope 1'], correctIndex: 0, explanation: 'Kraftstoffverbrennung in kontrollierten Firmenfahrzeugen ist ein typisches Scope-1-Beispiel; Scope 2 betrifft Emissionen aus eingekaufter Energie.' },
  write: { prompt: 'Formulieren Sie eine kurze Anfrage an einen Lieferanten zu fehlenden Aktivitätsdaten.', answer: 'Für unsere Treibhausgasbilanz fehlen noch die Transportdaten der gelieferten Batterien für das Geschäftsjahr 2025. Könnten Sie uns bitte die transportierte Menge, die Transportdistanz und die zugrunde liegende Datenquelle mitteilen?', explanation: 'Die Anfrage benennt Zeitraum, fehlende Daten und gewünschte Angaben. Anforderungen sollten zum Bilanzierungsansatz passen.' },
 },
 lca: {
  title: 'Eine Lebenszyklusanalyse verständlich erklären', objectives: ['Lebenszyklusphasen, funktionelle Einheit und Systemgrenzen benennen.', 'Ergebnisse mit Bezug auf Datenqualität und Annahmen vorsichtig erläutern.'],
  scenario: { german: 'Ein Team vergleicht zwei E-Scooter-Akkus über Herstellung, Transport, Nutzung und Behandlung am Lebensende. Die Ergebnisse beziehen sich auf dieselbe funktionelle Einheit.', chinese: '团队比较两种电动滑板车电池在制造、运输、使用和寿命终结处理阶段的影响，并使用相同的功能单位。' },
  vocabulary: [
   { article: 'die', german: 'Lebenszyklusanalyse', plural: 'Lebenszyklusanalysen', chinese: '生命周期评价' }, { article: 'die', german: 'funktionelle Einheit', plural: 'funktionelle Einheiten', chinese: '功能单位' }, { article: 'die', german: 'Systemgrenze', plural: 'Systemgrenzen', chinese: '系统边界' }, { article: 'die', german: 'Datenqualität', plural: '—', chinese: '数据质量' }, { article: 'die', german: 'Allokation', plural: 'Allokationen', chinese: '分配（过程）' }, { article: 'die', german: 'Lebenszyklusphase', plural: 'Lebenszyklusphasen', chinese: '生命周期阶段' }, { article: 'die', german: 'Sachbilanz', plural: 'Sachbilanzen', chinese: '生命周期清单分析' }, { article: 'die', german: 'Wirkungsabschätzung', plural: 'Wirkungsabschätzungen', chinese: '生命周期影响评价' }, { article: 'die', german: 'Interpretation', plural: 'Interpretationen', chinese: '结果解释' }, { article: 'die', german: 'Norm ISO 14040 / ISO 14044', plural: 'Normen ISO 14040 / ISO 14044', chinese: '生命周期评价原则框架 / 要求与指南标准' },
  ],
  expressions: [{ german: 'Die Ergebnisse beziehen sich auf …', chinese: '结果以……为依据。' }, { german: 'Außerhalb der Systemgrenze liegen …', chinese: '……位于系统边界之外。' }],
  examples: [{ german: 'Als funktionelle Einheit legen wir eine definierte Nutzung über eine festgelegte Distanz fest.', chinese: '我们将规定距离内的一定使用量定义为功能单位。' }, { german: 'Eine LCA umfasst Ziel- und Untersuchungsrahmen, Sachbilanz, Wirkungsabschätzung und Interpretation.', chinese: 'LCA 包括目标与范围界定、清单分析、影响评价和结果解释。' }, { german: 'Die Interpretation berücksichtigt Annahmen, Datenqualität und die gewählten Systemgrenzen.', chinese: '结果解释会考虑假设、数据质量和所选系统边界。' }, { german: 'ISO 14040 beschreibt Prinzipien und Rahmenwerk; ISO 14044 enthält Anforderungen und Leitlinien für LCA.', chinese: 'ISO 14040 说明原则与框架；ISO 14044 包含生命周期评价的要求与指南。' }],
  dialogue: [{ speaker: 'LCA-Analyst', german: 'Sind Reparaturen innerhalb der Systemgrenze berücksichtigt?', chinese: '系统边界内是否考虑了维修？' }, { speaker: 'Projektleitung', german: 'Ja. Wir haben die angenommene Zahl der Reparaturen dokumentiert und prüfen diese Annahme in der Sensitivitätsanalyse.', chinese: '是的。我们记录了假定维修次数，并在敏感性分析中检查这一假设。' }],
  grammarByLevel: {
   A2: { title: 'Zeitliche Reihenfolge mit „zuerst … dann …“', german: 'Diese Adverbien strukturieren Prozessschritte klar.', chinese: '用 zuerst…dann…清晰表达流程顺序。', example: 'Zuerst erfassen wir die Daten, dann prüfen wir die Ergebnisse.', exampleZh: '我们先收集数据，然后检查结果。' },
   B1: { title: 'Passiv in der Methodik', german: 'Das Passiv ist in sachlichen Methodenbeschreibungen üblich.', chinese: '客观的方法说明中常用被动态。', example: 'Die Systemgrenze wird im Untersuchungsrahmen festgelegt.', exampleZh: '系统边界在研究范围中确定。' },
   B2: { title: '„während“ für den Vergleich', german: 'Während leitet einen Gegensatz oder parallele Betrachtung ein; das Verb steht im Nebensatz am Ende.', chinese: 'während 引导对比或并列比较，从句动词置于句末。', example: 'Während Modell A weniger Material benötigt, ist bei Modell B die Reparatur einfacher.', exampleZh: 'A 型号所需材料较少，而 B 型号更容易维修。' },
  },
  mistakes: [{ wrong: 'Modell A ist nachhaltiger, weil der CO₂-Wert ist kleiner.', correct: 'Modell A weist in der betrachteten Wirkungskategorie einen niedrigeren Wert auf.', explanation: 'Vergleiche müssen dieselbe funktionelle Einheit und Systemgrenze verwenden; ein einzelner Indikator begründet keine pauschale Nachhaltigkeitsaussage.' }],
  choice: { prompt: 'Wozu dient eine funktionelle Einheit?', choices: ['Sie legt die vergleichbare Bezugsleistung der untersuchten Systeme fest.', 'Sie ist eine Liste aller verwendeten Datenbanken.'], correctIndex: 0, explanation: 'Die funktionelle Einheit beschreibt die quantifizierte Funktion, auf die Sachbilanz und Vergleich bezogen werden.' },
  write: { prompt: 'Schreiben Sie zwei professionelle Sätze zur Einordnung eines LCA-Ergebnisses.', answer: 'Die Ergebnisse beziehen sich auf die Bereitstellung von 1.000 Kilometern Fahrleistung innerhalb der festgelegten Systemgrenzen. Die Daten zur Batterieherstellung weisen eine höhere Unsicherheit auf; diese Einschränkung ist bei der Interpretation zu berücksichtigen.', explanation: 'Nennen Sie Bezugsgröße, Systemgrenzen und relevante Datenunsicherheit; vermeiden Sie pauschale Rangfolgen ohne gleiche Vergleichsbasis.' },
 },
 energie: {
  title: 'Dekarbonisierungsoptionen vergleichen', objectives: ['Erneuerbare Energie, Effizienz und Elektrifizierung sprachlich beschreiben.', 'Strategien mit Kriterien und Einschränkungen vergleichen.'],
  scenario: { german: 'Ein Hersteller prüft erneuerbaren Strom am Standort, Batteriespeicher und den Ersatz von Verbrennern in der Serviceflotte durch Elektrofahrzeuge.', chinese: '一家制造商正在评估厂区可再生电力、电池储能，以及将服务车队燃油车替换为电动车。' },
  vocabulary: [
   { article: 'die', german: 'erneuerbare Energie', plural: 'erneuerbare Energien', chinese: '可再生能源' }, { article: 'der', german: 'Stromverbrauch', plural: 'Stromverbräuche', chinese: '用电量' }, { article: 'die', german: 'Energieeffizienz', plural: '—', chinese: '能源效率' }, { article: 'der', german: 'Batteriespeicher', plural: 'Batteriespeicher', chinese: '电池储能系统' }, { article: 'die', german: 'Elektrifizierung', plural: 'Elektrifizierungen', chinese: '电气化' },
  ],
  expressions: [{ german: 'Die Maßnahme senkt den Energiebedarf.', chinese: '该措施降低能源需求。' }, { german: 'Wir vergleichen Aufwand, Wirkung und Umsetzbarkeit.', chinese: '我们比较成本、效果和可行性。' }],
  examples: [{ german: 'Ein Batteriespeicher kann zeitliche Unterschiede zwischen Erzeugung und Verbrauch ausgleichen.', chinese: '电池储能可以平衡发电与用电之间的时间差。' }, { german: 'Die Elektrifizierung der Serviceflotte reduziert lokale Abgasemissionen; die Klimawirkung hängt auch von Strom und Lebenszyklus ab.', chinese: '服务车队电气化可减少本地尾气排放；气候影响还取决于电力来源和生命周期。' }],
  dialogue: [{ speaker: 'Energieberaterin', german: 'Welche Option lässt sich am Standort kurzfristig umsetzen?', chinese: '哪种方案可以在该地点短期实施？' }, { speaker: 'Betriebsleiter', german: 'Zuerst können wir den Verbrauch senken und den Strombezug transparent prüfen. Den Speicher bewerten wir anschließend anhand des Lastprofils.', chinese: '我们可以先降低用电并透明地核查电力采购；随后根据负荷曲线评估储能。' }],
  grammarByLevel: {
   A2: { title: 'Komparativ: „effizienter als“', german: 'Mit als vergleichen Sie zwei Möglichkeiten.', chinese: '用 als 比较两种方案。', example: 'LED-Beleuchtung ist effizienter als alte Beleuchtung.', exampleZh: 'LED 照明比旧式照明更高效。' },
   B1: { title: '„um … zu“ für Ziele', german: 'Um … zu + Infinitiv nennt ein Ziel, wenn das Subjekt gleich bleibt.', chinese: '主语相同时，用 um…zu + 不定式表达目的。', example: 'Wir optimieren die Steuerung, um den Stromverbrauch zu senken.', exampleZh: '我们优化控制以降低用电量。' },
   B2: { title: 'Konzessivsatz mit „obwohl“', german: 'Obwohl leitet eine Einschränkung ein; das Verb steht am Ende.', chinese: 'obwohl 引导让步从句，变位动词放在从句末尾。', example: 'Obwohl ein Speicher zusätzliche Investitionen erfordert, kann er bei passendem Lastprofil sinnvoll sein.', exampleZh: '尽管储能需要额外投资，但在负荷曲线合适时可能有意义。' },
  },
  mistakes: [{ wrong: 'Erneuerbarer Strom macht den Betrieb automatisch klimaneutral.', correct: 'Erneuerbarer Strom kann die bilanzierten Emissionen aus eingekauftem Strom senken; die Aussage hängt von Methode und Nachweisen ab.', explanation: 'Keine pauschale Klimaneutralitätsaussage ohne transparente Bilanzgrenzen, Methode und Belege.' }],
  choice: { prompt: 'Welche Aussage vergleicht Strategien am sachlichsten?', choices: ['Wir bewerten beide Optionen anhand von Energiebedarf, Umsetzbarkeit und Datenlage.', 'Batteriespeicher sind immer die beste Klimaschutzmaßnahme.'], correctIndex: 0, explanation: 'Eine nachvollziehbare Bewertung nennt Kriterien und vermeidet pauschale Aussagen.' },
  write: { prompt: 'Vergleichen Sie erneuerbaren Strombezug und einen Batteriespeicher in zwei Sätzen.', answer: 'Ein erneuerbarer Strombezug kann die bilanzierten Scope-2-Emissionen beeinflussen, sofern Methode und Nachweise transparent sind. Ein Batteriespeicher verschiebt Energie zeitlich; seine Eignung hängt vom Lastprofil und den zusätzlichen Lebenszykluswirkungen ab.', explanation: 'Unterscheiden Sie Strombeschaffung von zeitlicher Speicherung und nennen Sie wichtige Annahmen.' },
 },
 bericht: {
  title: 'Nachhaltigkeitsdaten professionell kommunizieren', objectives: ['Umweltkennzahlen und Nachhaltigkeitsziele präzise beschreiben.', 'Datenquellen, Prüfung und Einschränkungen in Berichten und Präsentationen kenntlich machen.'],
  scenario: { german: 'Für einen internen Nachhaltigkeitsbericht bittet ein Team mehrere Werke und Lieferanten um Energie-, Abfall- und Transportdaten. Die Daten werden vor der Veröffentlichung geprüft.', chinese: '团队为内部可持续发展报告向多个工厂和供应商收集能源、废弃物和运输数据，并在发布前进行核查。' },
  vocabulary: [
   { article: 'der', german: 'Nachhaltigkeitsbericht', plural: 'Nachhaltigkeitsberichte', chinese: '可持续发展报告' }, { article: 'die', german: 'Umweltkennzahl', plural: 'Umweltkennzahlen', chinese: '环境指标' }, { article: 'das', german: 'Nachhaltigkeitsziel', plural: 'Nachhaltigkeitsziele', chinese: '可持续发展目标' }, { article: 'die', german: 'Datenquelle', plural: 'Datenquellen', chinese: '数据来源' }, { article: 'die', german: 'Lieferkettenemission', plural: 'Lieferkettenemissionen', chinese: '供应链排放' }, { article: 'das', german: 'ESG-Kriterium', plural: 'ESG-Kriterien', chinese: '环境、社会与治理标准' }, { article: 'die', german: 'Datenprüfung', plural: 'Datenprüfungen', chinese: '数据核查' },
  ],
  expressions: [{ german: 'Die Kennzahl bezieht sich auf den Zeitraum …', chinese: '该指标对应的时间范围是……。' }, { german: 'Die Daten wurden intern auf Vollständigkeit geprüft.', chinese: '数据已在内部进行完整性检查。' }],
  examples: [{ german: 'Die Umweltkennzahl wird mit Bezugsjahr, Einheit und Datenquelle angegeben.', chinese: '环境指标应注明基准年份、单位和数据来源。' }, { german: 'Für die Lieferkettendaten bitten wir um eine Erläuterung der Methode und bekannter Einschränkungen.', chinese: '对于供应链数据，我们请对方说明方法及已知局限。' }],
  dialogue: [{ speaker: 'Redakteurin', german: 'Können wir den Rückgang bereits als erreichte Zielwirkung darstellen?', chinese: '我们能否将下降直接表述为目标效果已经实现？' }, { speaker: 'Datenverantwortlicher', german: 'Noch nicht. Wir gleichen zunächst Bezugsjahr, Systemgrenze und Datenqualität ab und formulieren die Aussage danach präzise.', chinese: '还不能。我们先核对基准年、系统边界和数据质量，再准确表述。' }],
  grammarByLevel: {
   A2: { title: 'Zeitangaben mit „im“ und „von … bis“', german: 'Nennen Sie den Zeitraum, zu dem eine Kennzahl gehört.', chinese: '使用 im 或 von…bis…说明指标对应的时间段。', example: 'Der Stromverbrauch wurde im Jahr 2025 erfasst.', exampleZh: '用电量于 2025 年记录。' },
   B1: { title: 'Indirekte Bitte mit „könnten“', german: 'Könnten Sie …? formuliert eine höfliche berufliche Anfrage.', chinese: 'Könnten Sie…? 用于礼貌的职场请求。', example: 'Könnten Sie bitte die Datenquelle ergänzen?', exampleZh: '您能否补充数据来源？' },
   B2: { title: 'Einschränkungen mit „sofern“', german: 'Sofern leitet eine Bedingung ein; das Verb steht am Ende.', chinese: 'sofern 表示条件，从句的动词位于句末。', example: 'Die Werte sind vergleichbar, sofern Bezugsjahr und Systemgrenze übereinstimmen.', exampleZh: '只有在基准年和系统边界一致时，这些数值才可比较。' },
  },
  mistakes: [{ wrong: 'Wir haben die Lieferkette geprüft.', correct: 'Wir haben die verfügbaren Lieferkettendaten für den festgelegten Zeitraum auf Vollständigkeit geprüft.', explanation: 'Beschreiben Sie konkret, was geprüft wurde; behaupten Sie keine umfassende Prüfung, wenn nur Daten kontrolliert wurden.' }],
  choice: { prompt: 'Welche Berichtsangabe macht eine Umweltkennzahl nachvollziehbarer?', choices: ['Einheit, Bezugszeitraum und Datenquelle', 'Nur eine farbige Grafik ohne Erläuterung'], correctIndex: 0, explanation: 'Einheit, Zeitraum und Quelle helfen Leserinnen und Lesern, die Zahl einzuordnen.' },
  write: { prompt: 'Schreiben Sie einen kurzen Berichtstext zu einer Energiekennzahl und nennen Sie eine Einschränkung.', answer: 'Der Stromverbrauch der drei betrachteten Werke betrug im Berichtsjahr insgesamt 8,4 GWh. Die Daten beruhen auf den internen Zählerständen; für einen Standort lagen teilweise Schätzwerte vor, die bei der Interpretation berücksichtigt werden müssen.', explanation: 'Das Beispiel übt präzise Berichtsprache. Zahlen sind illustrative Beispieldaten, keine Emissionsfaktoren oder Branchenwerte.' },
 },
}
const levels: SustainabilityLevel[] = ['A2', 'B1', 'B2']
export const sustainabilityLessons: SustainabilityLesson[] = sustainabilitySections.flatMap(section => levels.map((level): SustainabilityLesson => {
 const topic = topics[section.id]
 const grammar = topic.grammarByLevel[level]
 const levelNote = level === 'A2' ? 'mit kurzen, klaren Sätzen' : level === 'B1' ? 'mit verbundenen Sätzen und Begründungen' : 'mit präziser Fachsprache und eingeordneten Annahmen'
 const id = `${section.id}-${level.toLowerCase()}`
 return {
  id, section: section.id, level, title: topic.title, objectives: topic.objectives.map(item => `${item} (${levelNote})`), scenario: topic.scenario,
  vocabulary: topic.vocabulary, expressions: topic.expressions, examples: topic.examples, dialogue: topic.dialogue, grammar,
  mistakes: topic.mistakes,
  exercises: [
   { id: `${id}-choice`, kind: 'choice', ...topic.choice, answer: topic.choice.choices[topic.choice.correctIndex] },
   { id: `${id}-write`, kind: 'write', ...topic.write },
  ],
 }
}))
