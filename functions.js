(function(){
const exprEl = document.getElementById('expression');
const resEl = document.getElementById('result');
const keys = document.getElementById('keys');
const sciKeys = document.getElementById('sci-keys');
const modeBtn = document.getElementById('modeBtn');
const degBtn = document.getElementById('degBtn');
let expr = '';
let lastAnswer = '';
let isDeg = true;


function setExpr(v){ expr = v; exprEl.textContent = expr || '0'; }
function setRes(v){ resEl.textContent = '=' + v; }
function push(val){
if(val.match(/^[+\-*/%]$/)){
if(!expr) return;
if(expr.slice(-1).match(/[+\-*/%.]/)){
expr = expr.slice(0,-1) + val; setExpr(expr); return;
}
}
expr += val; setExpr(expr);
}


function clearAll(){ expr = ''; lastAnswer = ''; setExpr(expr); setRes('0'); }
function back(){ if(!expr) return; expr = expr.slice(0,-1); setExpr(expr); }


function compute(){
if(!expr) return;
try{
let safe = expr.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
safe = safe.replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
const fn = new Function('return ('+safe+')');
const out = fn();
if(typeof out === 'number' && isFinite(out)){
lastAnswer = String(out);
setRes( String(Number(out.toPrecision(12))).replace(/\.0+$/,'') );
} else {
setRes('Err');
}
}catch(e){ setRes('Err'); }
}
function getLastNumber(){
    const match = expr.match(/([0-9.]+)$|$/);
    return match ? match[0] : '';
}
function replaceLastNumber(newVal){
    const match = expr.match(/([0-9.]+)$|$/, newVal);
    setExpr(expr);
}
function applySci(func){
let numStr = getLastNumber() || lastAnswer || '0';
let num = parseFloat(numStr);
if(isNaN(num)) return;

if(isDeg && ['sin', 'cos', 'tan'].includes(func)){
    num = num * Math.PI / 180; // convert to radians
}
let out;
switch(func){
case 'sin': out = Math.sin(num); break;
case 'cos': out = Math.cos(num); break;
case 'tan': out = Math.tan(num); break;
case 'sqrt': out = Math.sqrt(num); break;
case 'ln': out = Math.log(num); break;
case 'log': out = Math.log10(num); break;
case 'pi': setExpr(expr + Math.PI); return;
case 'e': setExpr(expr + Math.E); return;
}
if(out !== undefined){
lastAnswer = String(out);
replaceLastNumber(String(Number(out.toPrecision(12))));
setRes('=' + String(Number(out.toPrecision(12))));
}
}
keys.addEventListener('click', e=>{
const t = e.target.closest('.key'); if(!t) return;
const v = t.dataset.value; const action = t.dataset.action;
if(action==='clearAll') clearAll();
else if(action==='back') back();
else if(action==='equals') compute();
else if(v) push(v);
});

sciKeys.addEventListener('click', e=>{
const t = e.target.closest('.key'); if(!t) return;
const f = t.dataset.func;
if(f) applySci(f);
});

modeBtn.addEventListener('click', ()=>{
sciKeys.classList.toggle('hidden');
modeBtn.textContent = sciKeys.classList.contains('hidden') ? 'Sci Mode' : 'Basic Mode';
});
degBtn.addEventListener('click', ()=>{
    isDeg = !isDeg;
    degBtn.textContent = isDeg ? 'DEG' : 'RAD';
});
clearAll();
})();