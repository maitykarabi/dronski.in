const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
$('#year').textContent=new Date().getFullYear();

const nav=$('#mainNav'), toggle=$('#menuToggle');
toggle.onclick=()=>toggle.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded',false)}};

// Live oscilloscope
const cv=$('#wave'), ctx=cv.getContext('2d'), freq=$('#freq');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let type='sine', t=0;
function draw(){
  const w=cv.width=cv.clientWidth, h=cv.height=cv.clientHeight;
  ctx.strokeStyle='#1b2a55';
  for(let x=0;x<=w;x+=w/10){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
  for(let y=0;y<=h;y+=h/6){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
  ctx.strokeStyle='#3ee6d0';ctx.lineWidth=3;ctx.beginPath();
  for(let x=0;x<=w;x++){
    let v=Math.sin(x/w*freq.value*2*Math.PI-t);
    if(type==='square')v=Math.sign(v);
    if(type==='rectified')v=Math.abs(v);
    x?ctx.lineTo(x,h/2-v*h*.36):ctx.moveTo(x,h/2-v*h*.36);
  }
  ctx.stroke();
  $('#readout').textContent=`${type} wave, ${freq.value} cycles on screen`;
}
(function loop(){draw();if(!still){t+=.04;requestAnimationFrame(loop)}})();
freq.oninput=draw; addEventListener('resize',draw);
$$('[data-wave]').forEach(b=>b.onclick=()=>{type=b.dataset.wave;$$('[data-wave]').forEach(o=>o.setAttribute('aria-pressed',o===b));draw()});

// Preselect program from any button
$$('[data-course],[data-plan]').forEach(el=>el.addEventListener('click',()=>{
  $('#program').value=el.dataset.course||el.dataset.plan;
  $('#register').scrollIntoView();
}));

$('#enquiryForm').onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  const body=[...d].map(([k,v])=>`${k}: ${v}`).join('\n');
  location.href=`mailto:dronskipvtltd@gmail.com?subject=${encodeURIComponent('Academy enquiry: '+d.get('program'))}&body=${encodeURIComponent(body)}`;
  $('#formNote').textContent='Press send in your email app to finish. If nothing opened, write to dronskipvtltd@gmail.com.';
};

// Demo study assistant
const modal=$('#assistantModal'), box=$('#chatMessages');
const show=on=>{modal.classList.toggle('open',on);modal.setAttribute('aria-hidden',!on);(on?$('#assistantInput'):$('#openAssistant')).focus()};
$('#openAssistant').onclick=()=>show(true);
$('#closeAssistant').onclick=()=>show(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))show(false)});
function say(text,who){const m=document.createElement('div');m.className='chat-message '+who;m.textContent=text;box.append(m);box.scrollTop=box.scrollHeight;return m}
const answers=[
  [/python/i,'Week 1: variables and input. Week 2: conditions and loops. Week 3: functions and files. Week 4: build a small project.'],
  [/electric|circuit|simulat/i,'Start with Ohm’s and Kirchhoff’s laws, then simulate RC circuits, rectifiers and op-amps before power electronics.'],
  [/data/i,'Learn Python basics, simple statistics, then pandas and charts.'],
  [/\b(ai|project)/i,'Try a study-notes summariser, a FAQ chatbot or an image sorter.']
];
function ask(q){say(q,'user');const wait=say('Typing…','bot');setTimeout(()=>wait.textContent=(answers.find(a=>a[0].test(q))||[,'Tell me your level and goal, or send an enquiry and a mentor can help.'])[1],600)}
$$('[data-prompt]').forEach(b=>b.onclick=()=>ask(b.dataset.prompt));
$('#assistantForm').onsubmit=e=>{e.preventDefault();const i=$('#assistantInput');if(i.value.trim())ask(i.value.trim());i.value=''};
