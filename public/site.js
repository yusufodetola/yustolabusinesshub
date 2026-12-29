;(() => {

const WA='https://wa.me/2348169587914?text=';
const $=id=>document.getElementById(id);
/* Menu */
const menu=document.querySelector('.drawer');
document.addEventListener('click',e=>{if(menu.open&&(!menu.contains(e.target)||e.target.closest('.panel a')))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
/* Visa stamps */
let country='the UK';
const visaText=()=>{const why=$('v-why').value,when=$('v-when').value.trim();return 'Hello Yustola, I would like help with a visa for '+country+'.'+(why?' Reason: '+why+'.':'')+(when?' Travel time: '+when+'.':'')};
const syncVisa=()=>{$('v-wa').href=WA+encodeURIComponent(visaText())};
document.querySelectorAll('.stamp').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.stamp').forEach(x=>{x.setAttribute('aria-pressed',String(x===b));x.classList.remove('hit')});
  void b.offsetWidth;b.classList.add('hit');country=b.dataset.c;$('v-name').textContent=b.textContent;syncVisa()}));
$('v-why').addEventListener('change',syncVisa);$('v-when').addEventListener('input',syncVisa);syncVisa();
$('v-form').addEventListener('click',()=>{$('q-service').value='Visa';$('q-msg').value=visaText().replace('Hello Yustola, ','')});
/* Service links fill in the form */
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{$('q-service').value=a.dataset.service}));
/* Required fields */
const check=(form,err,text)=>{const bad=[...form.elements].filter(f=>f.willValidate&&!f.checkValidity());[...form.elements].forEach(f=>f.removeAttribute('aria-invalid'));bad.forEach(f=>{f.setAttribute('aria-invalid','true');f.setAttribute('aria-describedby',err.id)});err.textContent=bad.length?text(bad[0]):'';if(bad.length)bad[0].focus();return !bad.length};
const label=f=>document.querySelector('label[for="'+f.id+'"]').textContent.replace(' (optional)','').toLowerCase();
/* Haulage */
const load=$('load');load.noValidate=true;
load.addEventListener('submit',e=>{e.preventDefault();if(!check(load,$('l-err'),f=>'Please fill in “'+label(f)+'”.'))return;const d=new FormData(load);window.open(WA+encodeURIComponent('Hello Yustola, I need a haulage quote.\nCollect from: '+d.get('from')+'\nDeliver to: '+d.get('to')+'\nGoods: '+d.get('what')+(d.get('when')?'\nWhen: '+d.get('when'):'')),'_blank','noopener')});
/* Quote form */
const quote=$('quote');
quote.addEventListener('submit',e=>{e.preventDefault();$('q-done').hidden=true;
  const mail=quote.elements.reply.value==='Email';$('q-email').required=mail;
  if(!check(quote,$('q-err'),f=>f.id==='q-service'?'Please choose a service.':f.type==='email'?'Please enter a valid email address.':'Please enter '+label(f)+'.'))return;
  const d=new FormData(quote);
  $('q-wa').href=WA+encodeURIComponent('Hello Yustola, my name is '+d.get('name')+'.\nI need: '+d.get('service')+'\n'+(d.get('message')?'Plans: '+d.get('message')+'\n':'')+'Phone: '+d.get('phone')+(d.get('email')?'\nEmail: '+d.get('email'):'')+'\nPlease reply by: '+d.get('reply'));
  $('q-done').hidden=false;$('q-wa').focus()});

})();