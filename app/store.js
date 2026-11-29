import{SEED}from'./data.js';
const KEY='hearth-ledger-r4';let state;const clone=x=>JSON.parse(JSON.stringify(x));
try{state=JSON.parse(localStorage.getItem(KEY))||clone(SEED)}catch{state=clone(SEED)}
const save=()=>{localStorage.setItem(KEY,JSON.stringify(state));window.dispatchEvent(new Event('budgetchange'))};
export const getState=()=>state;export const groups=()=>['Needs','Wants','Savings','Buffer'].map(name=>{const a=state.categories.filter(x=>x.group===name);return{name,planned:a.reduce((s,x)=>s+x.planned,0),spent:a.reduce((s,x)=>s+x.spent,0)}});
export const totals=()=>{const income=state.income.reduce((s,x)=>s+x.amount,0),spent=state.categories.reduce((s,x)=>s+x.spent,0),planned=state.categories.reduce((s,x)=>s+x.planned,0);return{income,spent,planned,left:income-spent,safe:Math.floor((income-spent)/28)}};
export function addTransaction(item){const tx={...item,id:crypto.randomUUID()};state.transactions.unshift(tx);if(tx.type==='expense'){const c=state.categories.find(x=>x.name===tx.category);if(c)c.spent+=Number(tx.amount)}save()}
export function deleteTransaction(id){const tx=state.transactions.find(x=>x.id===id);if(tx?.type==='expense'){const c=state.categories.find(x=>x.name===tx.category);if(c)c.spent=Math.max(0,c.spent-tx.amount)}state.transactions=state.transactions.filter(x=>x.id!==id);save()}
export function setPlan(name,value){const c=state.categories.find(x=>x.name===name);if(c)c.planned=Math.max(0,Number(value)||0);save()}
export function payBill(id){const b=state.bills.find(x=>x.id===id);if(b)b.paid=true;save()}
export function addGoalFunds(id,value){const g=state.goals.find(x=>x.id===id);if(g)g.saved+=Math.max(0,Number(value)||0);save()}
export function resetState(){state=clone(SEED);save()}
