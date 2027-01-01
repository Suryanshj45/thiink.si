"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CompanyQuestion } from "@/content/companies";
import { pushGrade, readLocalProgress, syncProgress, type Grade } from "@/lib/company-progress";

export function Practice({q}:{q:CompanyQuestion}){
 const [left,setLeft]=useState(q.minutes*60),[running,setRunning]=useState(false),[hints,setHints]=useState(0),
 [showEd,setShowEd]=useState(false),[gradeOverride,setGrade]=useState<string|null>(null),[synced,setSynced]=useState(false);
 const storedGrade=useSyncExternalStore(()=>()=>{},()=>readLocalProgress()[q.id]||"",()=>"");
 const grade=gradeOverride??storedGrade;
 const ref=useRef<ReturnType<typeof setInterval>|null>(null);
 useEffect(()=>{if(!running)return;ref.current=setInterval(()=>setLeft(s=>Math.max(0,s-1)),1000);
  return ()=>{if(ref.current)clearInterval(ref.current)}},[running]);
 const mm=String(Math.floor(left/60)).padStart(2,"0"),ss=String(left%60).padStart(2,"0");
 useEffect(()=>{syncProgress().then(r=>setSynced(r.synced))},[]);
 const save=(g:string)=>{setGrade(g);pushGrade(q.id,g as Grade)};
 return <div className="space-y-6">
  <div className="card flex flex-wrap items-center gap-4 p-5 sm:p-6" aria-label="Practice timer">
   <span className="timer-ring" role="timer" aria-label={`${mm} minutes ${ss} seconds remaining`}>
     <svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="38" className="timer-track"/><circle cx="42" cy="42" r="38" className="timer-progress" strokeDasharray={2*Math.PI*38} strokeDashoffset={2*Math.PI*38*(1-left/(q.minutes*60))}/></svg>
     <span className="font-serif text-[1.65rem] tabular-nums text-snow" aria-live="off">{mm}:{ss}</span>
   </span>
   <span className="text-sm text-faint">mock clock · {q.minutes} min suggested{running?" · running":left<q.minutes*60?" · paused":""}</span>
   <span className="ml-auto flex gap-2">
    <button className="btn btn-primary min-h-11 px-4 text-sm" onClick={()=>setRunning(r=>!r)}>{running?"Pause":"Start mock"}</button>
    <button className="btn btn-secondary min-h-11 px-4 text-sm" onClick={()=>{setRunning(false);setLeft(q.minutes*60)}}>Reset</button>
   </span>
  </div>
  <section aria-label="Hints" className="space-y-3">
   {q.hints.slice(0,hints).map((h,i)=><p key={i} className="notice-in border-l-2 border-human/60 py-1 pl-5 leading-7 text-fog"><strong className="font-serif text-lg italic text-human">Hint {i+1}.</strong> {h}</p>)}
   <span className="hint-ladder" aria-hidden="true">{q.hints.map((_,i)=><span key={i} className={i<hints?"hint-rung hint-rung-on":"hint-rung"} />)}</span>
   {hints<q.hints.length&&<button className="btn btn-secondary min-h-11 px-4 text-sm" onClick={()=>setHints(h=>h+1)}>Reveal hint {hints+1} of {q.hints.length}</button>}
  </section>
  <section aria-label="Editorial">
   {!showEd?<button className="btn btn-secondary min-h-11 px-4 text-sm" onClick={()=>setShowEd(true)}>Open editorial — only after you have an answer</button>
   :<div className="card notice-in space-y-4 p-6 sm:p-8">
     <h2 className="font-serif text-3xl text-snow">Editorial</h2>
     <p className="text-[1.0625rem] leading-8 text-fog">{q.editorial}</p>
     <h3 className="font-semibold text-snow">Follow-ups an interviewer would ask</h3>
     <ul className="list-disc space-y-1 pl-5 text-fog">{q.followups.map(f=><li key={f}>{f}</li>)}</ul>
     <div className="flex flex-wrap items-center gap-2 pt-2">
      <span className="text-sm text-mist">Self-grade:</span>
      {["Nailed it","Partial","Missed"].map(g=><button key={g} aria-pressed={grade===g}
        className={`btn min-h-11 px-4 text-sm ${grade===g?"btn-primary":"btn-secondary"}`} onClick={()=>save(g)}>{g}</button>)}
      {grade&&<span className="text-sm text-faint">{synced?"saved to your account":"saved on this device — sign in to sync"}</span>}
     </div>
    </div>}
  </section>
 </div>;
}
