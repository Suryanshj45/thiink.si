export function CompanyMark({name}:{name:string}){
 return <span className="inline-flex items-center gap-3" aria-label={`${name} (name shown in plain text)`}>
  <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] font-serif text-xl text-human">{name[0]}</span>
  <span className="text-lg font-semibold tracking-tight text-snow">{name}</span>
 </span>;
}
export function TrademarkDisclaimer(){
 return <p className="mt-6 text-xs leading-5 text-faint">Company names are shown in plain text only to identify the interview loops discussed. All trademarks and trade names belong to their respective owners. thiink.si is not affiliated with, sponsored by, or endorsed by any company named here.</p>;
}
