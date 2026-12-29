function Meter({items}:{items:Task[]}){
 const {total,completed,percent}=progress(items)
 return <div className="meter"><progress aria-label="Avance" max={total} value={completed}/><small>{completed}/{total} · {percent}%</small></div>
}
type Props={
 items:Task[],names:Map<string,string>,stages:string[],tracking:boolean,
 busy:boolean,edit:(task:Task)=>void,move:(task:Task)=>void
}
