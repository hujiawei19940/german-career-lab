export type EverydayLevel = 'A1' | 'A2' | 'B1' | 'B2'
export interface EverydayVocabulary { id:string; german:string; chinese:string; article?:'der'|'die'|'das'; plural?:string; level:EverydayLevel }
export interface EverydayExpression { id:string; german:string; chinese:string; usage:string }
export interface EverydayDialogueLine { id:string; speaker:string; german:string; chinese:string }
export interface EverydayExercise {
 id:string; type:'choice'|'fill'|'dialogue'; prompt:string; before?:string; after?:string
 choices?:string[]; correctIndex?:number; accepted?:string[]; answer:string; explanation:string
}
export interface EverydayListening { id:string; title:string; script:string; questions:{prompt:string;choices:string[];correctIndex:number;explanation:string}[] }
export interface RoleplayChoice { german:string; chinese:string; feedback:string; appropriate:boolean }
export interface RoleplayTurn { partnerGerman:string; partnerChinese:string; learnerPrompt:string; choices:RoleplayChoice[]; staffAlternative?:RoleplayTurn }
export interface EverydayLevelContent {
 objectives:string[]; situation:string; vocabulary:EverydayVocabulary[]; expressions:EverydayExpression[]
 dialogue:EverydayDialogueLine[]; grammar:{title:string;de:string;zh:string;structure:string;example:string;exampleZh:string;topicId:string}
 mistakes:{incorrect:string;correct:string;explanation:string}[]; listening:EverydayListening[]; exercises:EverydayExercise[]
 roleplay:{customerRole:string;staffRole:string;instructions:string;turns:RoleplayTurn[]}; speakingTask:string
}
export interface EverydayScenario { id:'einkaufen'|'arztbesuch'|'apotheke'|'behoerden'|'oepnv'|'wohnen'|'restaurant'|'bank'; title:string; chineseTitle:string; summary:string; icon:string; levels:Record<EverydayLevel,EverydayLevelContent> }
