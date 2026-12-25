const plan=require('./solver.js'),assert=require('node:assert/strict')
let seed=1337
function rnd(n){seed=seed*16807%2147483647;return seed%n}
// Independent dynamic programming oracle, keyed by the four workloads.
function oracle(g,b,c){
 let states=new Map([['0000',0]])
 for(let t=0;t<6;t++){
  let next=new Map()
  for(const [key,edits] of states)for(let i=-1;i<4;i++){
   let a=key.split('').map(Number)
   if(i>=0){if(!g[i][t]||a[i]>=c)continue;a[i]++}
   let k=a.join('')
   next.set(k,Math.min(next.get(k)??Infinity,edits+(b[t]!==i)))
  }
  states=next
 }
 return Math.min(...Array.from(states,([k,e])=>[...k].reduce((s,x)=>s-1000*x+10*x*x,6000+e)))
}
for(let j=0;j<2000;j++){
 const g=Array.from({length:4},()=>Array.from({length:6},()=>rnd(2))),b=Array.from({length:6},()=>rnd(5)-1),c=1+rnd(3),r=plan(g,b,c)
 assert.equal(r.gaps*1000+r.cost*10+r.changes,oracle(g,b,c))
 assert.ok(r.path.every((i,t)=>i===-1||g[i][t]))
 assert.ok(r.load.every(x=>x<=c))
 if(r.gaps){
  const {jobs,who}=r.proof
  assert.equal(jobs.length-c*who.length,r.gaps)
  assert.ok(g.every((row,i)=>who.includes(i)||jobs.every(t=>!row[t])))
 }
}
console.log('2000 cases passed')
