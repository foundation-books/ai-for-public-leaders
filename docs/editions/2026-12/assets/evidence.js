const controls = document.querySelector('.filters');
const items = Array.from(document.querySelectorAll('article'));
const sections = Array.from(document.querySelectorAll('section[data-group]'));
const status = document.querySelector('#count');
function update(){
 const {find,chapter,place,topic}=Object.fromEntries(new FormData(controls));
 const terms=find.toLowerCase().trim().split(/\s+/);
 let matched=0;
 for(const el of items){
   const keep=(!chapter||el.dataset.chapter===chapter)&&(!place||el.dataset.place===place)
       &&(!topic||el.dataset.topic===topic)&&terms.every(t=>el.textContent.toLowerCase().includes(t));
   el.hidden=!keep;
   matched+=Number(keep);
 }
 for(const s of sections)s.hidden=!s.querySelector('article:not([hidden])');
 status.textContent=matched?matched+' of '+items.length+' entries':'No matching cases. Try clearing one of the filters.';
}
controls.hidden=false;
controls.addEventListener('submit',event=>event.preventDefault());
controls.addEventListener('input',update);
controls.addEventListener('reset',()=>setTimeout(update,0));
update();
