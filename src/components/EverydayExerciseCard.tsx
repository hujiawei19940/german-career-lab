import { useState } from 'react'
import type { EverydayExercise } from '../types/everyday'
import { GermanSpeechButton } from './GermanSpeechButton'
import { Icon } from './Icon'
import { recordMistake } from '../data/reviewStorage'
interface Props { exercise:EverydayExercise; number:number; onComplete:(id:string,complete:boolean)=>void; completed?:boolean; sourceLesson:string }
export function EverydayExerciseCard({exercise,number,onComplete,completed=false,sourceLesson}:Props){
 const [choice,setChoice]=useState<number|null>(null);const [answer,setAnswer]=useState('');const [checked,setChecked]=useState(false);const [correct,setCorrect]=useState<boolean|null>(null)
 const ready=exercise.type==='choice'?choice!==null:answer.trim().length>0
 const reset=()=>{setChecked(false);setCorrect(null);onComplete(exercise.id,false)}
 const check=()=>{if(!ready)return;const ok=exercise.type==='choice'?choice===exercise.correctIndex:exercise.accepted?.some(item=>item.trim().toLocaleLowerCase()===answer.trim().toLocaleLowerCase())??false;setCorrect(ok);setChecked(true);onComplete(exercise.id,true);if(!ok)recordMistake({sourceModule:'alltagsdeutsch',sourceLesson,sourceExercise:exercise.id,question:exercise.prompt,userAnswer:exercise.type==='choice'?(choice===null?'':exercise.choices?.[choice]??''):answer,correctAnswer:exercise.answer,explanation:exercise.explanation})}
 return <article className="everyday-exercise-card"><div className="exercise-title"><span className="exercise-number">{String(number).padStart(2,'0')}</span><div><span className="exercise-type">{exercise.type==='choice'?'选择题':exercise.type==='fill'?'填空题':'对话补全'} {completed&&<i className="everyday-exercise-done">· 已记录</i>}</span><p>{exercise.prompt}</p></div></div>
  {exercise.type==='choice'&&<div className="exercise-choices">{exercise.choices?.map((item,index)=><button key={item} className={`exercise-choice ${choice===index?'choice-selected':''} ${checked&&index===exercise.correctIndex?'choice-correct':''} ${checked&&choice===index&&!correct?'choice-incorrect':''}`} onClick={()=>{setChoice(index);reset()}}><span className="choice-marker">{String.fromCharCode(65+index)}</span>{item}{checked&&index===exercise.correctIndex&&<Icon name="check" size={14}/>}</button>)}</div>}
  {(exercise.type==='fill'||exercise.type==='dialogue')&&<div className="everyday-answer-box"><input value={answer} onChange={event=>{setAnswer(event.target.value);reset()}} placeholder={exercise.type==='dialogue'?'请用德语回复…':'填写德语答案'} aria-label="德语回答" autoComplete="off"/><small>{exercise.type==='dialogue'?'先尝试自己写出完整回应。':'输入完整的德语词或短语。'}</small></div>}
  <div className="exercise-actions"><button className="check-answer" onClick={check} disabled={!ready}>检查答案 <Icon name="check" size={14}/></button><button className="reveal-answer" onClick={()=>{setCorrect(null);setChecked(true);onComplete(exercise.id,true)}}>查看答案与解析</button></div>
  {checked&&<div className={`exercise-feedback ${correct===true?'feedback-correct':correct===false?'feedback-incorrect':'feedback-revealed'}`} role="status"><strong>{correct===true?'回答正确！':correct===false?'再试试看，参考答案如下。':'已显示参考答案。'}</strong><p>{exercise.explanation}</p><div className="exercise-solution"><span>参考答案</span><strong>{exercise.answer}</strong><GermanSpeechButton sentenceId={`${exercise.id}-answer`} text={exercise.answer}/></div></div>}
 </article>
}
