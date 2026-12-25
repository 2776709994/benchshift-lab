// Six sequential duties, one student per duty. -1 is an explicit vacancy.
function plan(grid,base=null,cap=2){
 const n=grid[0].length,m=grid.length,load=Array(m).fill(0),path=[]
 let best=null
 function visit(t,gaps,changes){
  if(best&&gaps>best.gaps)return
  if(t===n){
   const cost=load.reduce((a,b)=>a+b*b,0)
   if(!best||gaps<best.gaps||cost<best.cost||cost===best.cost&&changes<best.changes)
    best={path:path.slice(),load:load.slice(),gaps,cost,changes}
   return
  }
  for(let i=0;i<=m;i++){
   if(i<m&&(!grid[i][t]||load[i]>=cap))continue
   const j=i===m?-1:i
   path[t]=j
   if(j>=0)load[j]++
   visit(t+1,gaps+(j<0),changes+Number(base!==null&&base[t]!==j))
   if(j>=0)load[j]--
  }
 }
 visit(0,0,0)
 if(best.gaps){
  for(let mask=1;mask<1<<n;mask++){
   const jobs=grid[0].map((_,i)=>i).filter(i=>mask>>i&1)
   const who=grid.map((_,i)=>i).filter(i=>jobs.some(t=>grid[i][t]))
   if(jobs.length-cap*who.length===best.gaps&&(!best.proof||jobs.length<best.proof.jobs.length))best.proof={jobs,who}
  }
 }
 return best
}
if(typeof module!=='undefined')module.exports=plan
