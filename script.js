const Q=[ // [question, options, correct index]
['What does HTML describe?',['Page structure','Database tables','Server hardware'],0],
['Which CSS property changes text colour?',['font-style','color','text-fill'],1],
['Which keyword declares a constant in JavaScript?',['var','let','const'],2],
['Which method adds an item to the end of an array?',['push','pop','shift'],0],
['What does fetch() return?',['A string','A Promise','An array'],1]];
const $=id=>document.getElementById(id);let i=0,score=0;
function show(){
  const [q,o,a]=Q[i];$('q').textContent=q;$('msg').textContent='';$('next').hidden=true;
  $('opts').replaceChildren(...o.map((t,k)=>{const b=document.createElement('button');b.textContent=t;
    b.onclick=()=>{[...$('opts').children].forEach((x,n)=>{x.disabled=true;if(n===a)x.className='right'});
      if(k===a)score++;else b.className='wrong';
      $('msg').textContent=k===a?'Correct':'Not quite. The right answer is highlighted.';
      $('bar').value=i+1;$('next').hidden=false;$('next').textContent=i<4?'Next question':'See score'};
    return b}));
}
$('next').onclick=()=>{
  if($('next').textContent==='Restart quiz'){i=score=0;$('bar').value=0;return show()}
  if(++i<Q.length)return show();
  $('q').textContent=`You scored ${score} out of ${Q.length}`;$('opts').replaceChildren();$('msg').textContent='';$('next').textContent='Restart quiz';
};
show();
let best=0;try{best=+localStorage.getItem('best')||0}catch{}
const showBest=()=>$('best').textContent='Best score: '+best+' / '+Q.length;
$('next').addEventListener('click',()=>{if($('next').textContent==='Restart quiz'&&score>best){best=score;try{localStorage.setItem('best',best)}catch{}showBest()}});
showBest();
