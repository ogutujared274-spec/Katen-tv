const samples=[
 {title:"The Laugh Corner",category:"Comedy",desc:"A little laughter from local creators.",icon:"😂"},
 {title:"Lake Victoria Sessions",category:"Music",desc:"Sounds and performances from the region.",icon:"🎵"},
 {title:"Short Film Spotlight",category:"Films",desc:"Original stories, one episode at a time.",icon:"🎬"},
 {title:"Community Updates",category:"News",desc:"Stories that matter to our communities.",icon:"📰"},
 {title:"Creator Showcase",category:"Comedy",desc:"Meet the voices making people smile.",icon:"🌟"},
 {title:"Acoustic Moments",category:"Music",desc:"Discover new sounds and talent.",icon:"🎧"}
];
const grid=document.querySelector('#videos');
function render(filter='All'){grid.innerHTML='';samples.filter(v=>filter==='All'||v.category===filter).forEach(v=>{const el=document.createElement('article');el.className='card';el.innerHTML=`<div class="thumb">${v.icon}</div><div class="card-body"><span class="tag">${v.category}</span><h3>${v.title}</h3><p>${v.desc}</p></div>`;grid.append(el)})}
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.tabs .active').classList.remove('active');b.classList.add('active');render(b.dataset.filter)}));
document.querySelector('#upload').addEventListener('change',e=>{const f=e.target.files[0];document.querySelector('#upload-note').textContent=f?`Selected: ${f.name}. Demo only — it has not been uploaded.`:''});
render();
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js'));
