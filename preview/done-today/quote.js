const buttons=[...document.querySelectorAll('.service')],list=document.querySelector('#tasks'),empty=document.querySelector('#list-empty'),copy=document.querySelector('#copy'),feedback=document.querySelector('#feedback'),fallback=document.querySelector('#fallback'),town=document.querySelector('#town'),details=document.querySelector('#details'),photoInput=document.querySelector('#photos'),photoList=document.querySelector('#photo-list'),photoStatus=document.querySelector('#photo-status'),draft=document.querySelector('#email-draft'),draftHelp=document.querySelector('#draft-help');
const mobileMenu=document.querySelector('.mobile-menu'),mobileTicket=document.querySelector('#mobile-ticket'),mobileTicketCount=document.querySelector('#mobile-ticket-count');
const closeMenu=()=>{mobileMenu.open=false;};
mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
mobileMenu.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobileMenu.open){closeMenu();mobileMenu.querySelector('summary').focus();}});
const chosen=[];
const recipient='officialgetdonetoday@gmail.com', subject='Done Today quote request';
const maxPhotoBytes=15*1024*1024;
const imageTypes={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',avif:'image/avif',heic:'image/heic',heif:'image/heif'};
const photoKind=file=>{
 const ext=file.name.split('.').pop().toLowerCase();
 const kind=Object.entries(imageTypes).find(([,type])=>type===file.type);
 if(kind)return kind[0];
 return !file.type&&Object.hasOwn(imageTypes,ext)?ext:null;
};
const selected=()=>buttons.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.task);
function compose(){
 const items=selected();
 const out=['Hi Done Today! Could I get a quote for this job?'];
 if(items.length)out.push(items.map(i=>'• '+i).join('\n'));
 if(town.value.trim())out.push('Town or ZIP: '+town.value.trim());
 if(details.value.trim())out.push('Job details: '+details.value.trim());
 return out.join('\n\n');
}
function update(){
 const items=selected();
 mobileTicket.hidden=!items.length;
 mobileTicketCount.textContent=items.length+' '+(items.length===1?'task':'tasks')+' selected';
 const old=new Map([...list.children].map(item=>[item.textContent,item]));
 if(items.length!==old.size||items.some(task=>!old.has(task))){
   list.replaceChildren(...items.map(task=>{
     if(old.has(task))return old.get(task);
     const li=document.createElement('li');li.textContent=task;li.classList.add('ticket-added');return li;
   }));
 }
 list.hidden=!items.length;empty.hidden=!!items.length;copy.disabled=!(items.length||town.value.trim()||details.value.trim());
 const messageLink='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(compose().replace(/\n/g,'\r\n'));
 if(chosen.length) draft.removeAttribute('href'); else draft.href=messageLink;
 if(chosen.length){draft.setAttribute('role','button');draft.tabIndex=0}else{draft.removeAttribute('role');draft.removeAttribute('tabindex')}
 draftHelp.textContent=chosen.length?'Download an unsent email with your message and photos attached. Open the file in a compatible desktop mail app to review and send.':'Open an email draft with your job details filled in. Nothing sends until you send it.';
 fallback.hidden=true;
}
for(const button of buttons)button.addEventListener('click',()=>{const on=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(on));button.querySelector('span').textContent=on?'✓':'+';update();feedback.textContent=selected().length?selected().length+' selected. Review your job ticket.':'No tasks selected.';});
town.addEventListener('input',update);details.addEventListener('input',update);
function renderPhotos(message,fresh=new Set()){
 photoList.replaceChildren(...chosen.map((item,i)=>{const block=document.createElement('figure'),image=document.createElement('img'),label=document.createElement('figcaption'),remove=document.createElement('button');
 image.src=item.url;image.alt='Selected job photo '+(i+1);image.addEventListener('error',()=>{image.hidden=true;label.textContent='Photo selected';});
 if(fresh.has(item))block.classList.add('ticket-added');
 label.textContent='Photo '+(i+1);remove.type='button';remove.textContent='Remove';remove.setAttribute('aria-label','Remove photo '+(i+1));
 remove.addEventListener('click',()=>{URL.revokeObjectURL(item.url);chosen.splice(i,1);renderPhotos();document.querySelector('#photos').focus();});
 block.append(image,label,remove);return block;}));
 photoStatus.textContent=message||(chosen.length?chosen.length+' of 3 photos ready for the draft.':'');update();
}
photoInput.addEventListener('change',()=>{
 let extra=false,invalid=false,tooLarge=false;const fresh=new Set();
 for(const file of photoInput.files){
  if(chosen.length>=3){extra=true;break;}
  const kind=photoKind(file);if(!kind||!file.size){invalid=true;continue;}
  if(chosen.some(x=>x.file.name===file.name&&x.file.size===file.size&&x.file.lastModified===file.lastModified))continue;
  if(file.size+chosen.reduce((n,x)=>n+x.file.size,0)>maxPhotoBytes){tooLarge=true;continue;}
  const entry={file,kind,url:URL.createObjectURL(file)};chosen.push(entry);fresh.add(entry);
 }
 photoInput.value='';renderPhotos(extra?'Only 3 photos can be selected.':tooLarge?'Some photos were too large. Choose up to 15 MB total.':invalid?'Some files were skipped. Choose JPG, PNG, GIF, HEIC, HEIF, WebP, or AVIF photos.':'',fresh);
});
const crlf='\r\n';
function base64Lines(bytes){
 let result='';
 for(let i=0;i<bytes.length;i+=57){
  if(i)result+=crlf;
  result+=btoa(String.fromCharCode(...bytes.subarray(i,i+57)));
 }
 return result;
}
function base64Photo(file){
 return new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>{const data=String(reader.result).split(',')[1];data?resolve(data.match(/.{1,76}/g).join(crlf)):reject(new Error('Empty photo'));};
  reader.onerror=reader.onabort=()=>reject(new Error('Could not read photo'));
  reader.readAsDataURL(file);
 });
}
async function makeDraft(message,photos){
 const boundary='done-today-'+Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
 const parts=['X-Unsent: 1','To: '+recipient,'Subject: '+subject,'MIME-Version: 1.0',
  'Content-Type: multipart/mixed; boundary="'+boundary+'"','','--'+boundary,
  'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',
  base64Lines(new TextEncoder().encode(message.replace(/\r?\n/g,crlf)))];
 for(const [index,item] of photos.entries()){
  const name='Job-photo-'+(index+1)+'.'+item.kind;
  parts.push('--'+boundary,'Content-Type: '+imageTypes[item.kind]+'; name="'+name+'"',
   'Content-Disposition: attachment; filename="'+name+'"','Content-Transfer-Encoding: base64','',await base64Photo(item.file));
 }
 parts.push('--'+boundary+'--','');
 return new Blob([parts.join(crlf)],{type:'message/rfc822'});
}
let preparing=false;
draft.addEventListener('keydown',event=>{
 if(chosen.length&&(event.key==='Enter'||event.key===' ')){event.preventDefault();draft.click();}
});
draft.addEventListener('click',async event=>{
 if(!chosen.length)return;
 event.preventDefault();
 if(preparing)return;
 preparing=true;draft.setAttribute('aria-disabled','true');
 feedback.textContent='Preparing your draft with photos…';
 try{
  const blob=await makeDraft(compose(),[...chosen]);
  const url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download='Done-Today-quote-request.eml';
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60_000);
  feedback.textContent='Draft downloaded with your message and photos. Open it in a compatible desktop mail app. Nothing was sent.';
 }catch{
  feedback.textContent='The draft could not be downloaded. Your details and photos are still here. Try again.';
 }finally{preparing=false;draft.removeAttribute('aria-disabled');}
});
copy.addEventListener('click',async()=>{const message=compose();try{await navigator.clipboard.writeText(message);feedback.textContent='Copied. Paste it into your message to Done Today.';}catch{fallback.hidden=false;fallback.value=message;fallback.focus();fallback.select();feedback.textContent='Select and copy the request below.';}});
update();
