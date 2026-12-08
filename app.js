'use strict';

// All listings and specifications are illustrative demonstration data.
const vehicles = [
  {id:'panamera',brand:'Porsche',name:'Panamera Turbo',year:2021,price:139900,power:550,zero:3.8,speed:306,mileage:18500,engine:'4.0L twin-turbo V8',transmission:'8-speed PDK',drive:'All-wheel drive',fuel:'Petrol',color:'Jet Black Metallic',colorFamily:'black',image:'porsche-hero.jpg',tag:'THE GRAND TOURER',description:'Long-distance composure meets unmistakable sports-car character. A beautifully balanced four-door for the driver who wants the journey to last.'},
  {id:'huracan-white',brand:'Lamborghini',name:'Huracán LP 610-4',year:2018,price:269900,power:610,zero:3.2,speed:325,mileage:14200,engine:'5.2L naturally aspirated V10',transmission:'7-speed dual clutch',drive:'All-wheel drive',fuel:'Petrol',color:'Bianco Monocerus',colorFamily:'white',image:'huracan-white.jpg',tag:'NATURALLY EXTRAORDINARY',description:'A sculptural silhouette and a soaring V10 soundtrack. This is an occasion before you have even left the driveway.'},
  {id:'ferrari',brand:'Ferrari',name:'458 Italia',year:2014,price:284900,power:570,zero:3.4,speed:325,mileage:29600,engine:'4.5L naturally aspirated V8',transmission:'7-speed dual clutch',drive:'Rear-wheel drive',fuel:'Petrol',color:'Giallo Modena',colorFamily:'yellow',image:'ferrari-458.jpg',tag:'AN ANALOG SOUL',description:'A defining chapter in the naturally aspirated story. Immediate response, beautifully weighted controls, and the sort of character that stays with you.'},
  {id:'camaro',brand:'Chevrolet',name:'Camaro SS',year:2020,price:64900,power:455,zero:4.3,speed:290,mileage:22400,engine:'6.2L naturally aspirated V8',transmission:'6-speed manual',drive:'Rear-wheel drive',fuel:'Petrol',color:'Silver Ice Metallic',colorFamily:'silver',image:'camaro.jpg',tag:'PURE AMERICAN MUSCLE',description:'Big-hearted V8 performance with a refreshingly direct connection to the road. A manual transmission makes every kilometre yours.'},
  {id:'chiron',brand:'Bugatti',name:'Chiron',year:2018,price:4190000,power:1500,zero:2.4,speed:420,mileage:4800,engine:'8.0L quad-turbo W16',transmission:'7-speed dual clutch',drive:'All-wheel drive',fuel:'Petrol',color:'Glacier White',colorFamily:'white',image:'chiron.jpg',tag:'THE EXTRAORDINARY',description:'A study in the remarkable. Grand touring refinement and engineering ambition converge in a truly singular automotive experience.'},
  {id:'huracan-yellow',brand:'Lamborghini',name:'Huracán Coupé',year:2017,price:254900,power:610,zero:3.2,speed:325,mileage:21800,engine:'5.2L naturally aspirated V10',transmission:'7-speed dual clutch',drive:'All-wheel drive',fuel:'Petrol',color:'Giallo Midas',colorFamily:'yellow',image:'huracan-yellow.jpg',tag:'IMPOSSIBLE TO IGNORE',description:'An uncompromising wedge of colour and intent. The unmistakable V10 experience, finished in a shade that never takes the quiet road.'}
];
const $ = selector => document.querySelector(selector);
const money = value => new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD',maximumFractionDigits:0}).format(value);
const number = value => new Intl.NumberFormat('en-CA').format(value);
const normalizeSearch = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const storageKey = 'apex-motors-v1';
function readState(){try{return JSON.parse(localStorage.getItem(storageKey))||{};}catch{return {};}}
let compare = Array.isArray(readState().compare) ? [...new Set(readState().compare)].filter(id=>vehicles.some(car=>car.id===id)).slice(0,3) : [];
let brand = 'all';
let selectedVehicle = '';
let toastTimer;
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({compare}));}catch{/* Features continue when storage is unavailable. */}}
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4200);}

function renderCatalog(){
  const query=normalizeSearch($('#search').value.trim());
  let matches=vehicles.filter(car=>(brand==='all'||car.brand===brand)&&normalizeSearch(`${car.brand} ${car.name} ${car.year} ${car.color} ${car.colorFamily}`).includes(query));
  const sort=$('#sort').value;
  if(sort==='price-asc') matches.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') matches.sort((a,b)=>b.price-a.price);
  if(sort==='power') matches.sort((a,b)=>b.power-a.power);
  $('#vehicle-grid').innerHTML=matches.map(car=>`<article class="vehicle-card"><div class="vehicle-image"><img src="assets/${car.image}" alt="${car.color} ${car.brand} ${car.name}" loading="lazy" width="1200" height="800"><span class="vehicle-badge">${car.tag}</span></div><div class="vehicle-content"><p class="vehicle-year">${car.year} · ${number(car.mileage)} KM</p><h3>${car.brand} ${car.name}</h3><p class="vehicle-subtitle">${car.engine}</p><div class="vehicle-specs"><span>${car.power} hp<b>POWER</b></span><span>${car.zero.toFixed(1)} sec<b>0–100 KM/H</b></span><span>${car.drive==='All-wheel drive'?'AWD':'RWD'}<b>DRIVETRAIN</b></span></div><p class="vehicle-price">${money(car.price)}<small>CAD</small></p><div class="card-actions"><button class="details-button" data-details="${car.id}">Discover vehicle</button><button class="compare-toggle" data-compare="${car.id}" aria-label="Compare ${car.brand} ${car.name}" aria-pressed="${compare.includes(car.id)}">${compare.includes(car.id)?'Selected':'Compare'}</button></div></div></article>`).join('');
  $('#result-count').textContent=`${matches.length} exceptional vehicle${matches.length===1?'':'s'}`;
  $('#empty-state').hidden=matches.length>0;
}
function resetFilters(){brand='all';$('#search').value='';$('#sort').value='featured';document.querySelectorAll('[data-brand]').forEach(button=>{const active=button.dataset.brand==='all';button.classList.toggle('active',active);button.setAttribute('aria-pressed',active);});renderCatalog();}
function updateCompare(){
  persist();
  $('#compare-tray').hidden=compare.length===0;
  $('#compare-count').textContent=`${compare.length} of 3 selected`;
  $('#compare-names').innerHTML=compare.map(id=>`<span>${vehicles.find(car=>car.id===id).name}</span>`).join('');
  $('#open-compare').disabled=compare.length<2;
  $('#open-compare').textContent=compare.length<2?'Select one more':'Compare vehicles';
  document.querySelectorAll('[data-compare]').forEach(button=>{const active=compare.includes(button.dataset.compare);button.setAttribute('aria-pressed',active);button.textContent=active?'Selected':'Compare';});
}
function toggleCompare(id){
  if(!vehicles.some(car=>car.id===id))return;
  const removedIndex=compare.indexOf(id);
  if(compare.includes(id)){compare=compare.filter(item=>item!==id);toast('Vehicle removed from your shortlist.');}
  else if(compare.length>=3){toast('Your shortlist holds 3 vehicles. Remove one to add another.');return;}
  else {compare.push(id);toast('Vehicle added to your shortlist.');}
  updateCompare();
  if($('#compare-dialog').open){
    renderComparison();
    if($('#compare-dialog').open){
      const remaining=document.querySelectorAll('#compare-table [data-remove-compare]');
      const next=remaining[Math.min(Math.max(0,removedIndex),remaining.length-1)]||$('#compare-dialog .dialog-close');
      next.focus({preventScroll:true});
    }
  }
}
function showDialog(dialog){document.querySelectorAll('dialog[open]').forEach(item=>item.close());dialog.showModal();dialog.scrollTop=0;}
function showDetails(id){
  const car=vehicles.find(item=>item.id===id);if(!car)return;
  $('#detail-content').innerHTML=`<img class="detail-photo" src="assets/${car.image}" alt="${car.color} ${car.brand} ${car.name}" width="1200" height="800"><div class="detail-body"><p class="eyebrow">${car.year} · ${car.tag}</p><div class="detail-title-row"><h2 id="detail-title">${car.brand} ${car.name}</h2><p class="vehicle-price">${money(car.price)} <small>CAD</small></p></div><p>${car.description}</p><dl class="spec-grid">${[['Engine',car.engine],['Power',`${car.power} hp`],['0–100 km/h',`${car.zero.toFixed(1)} seconds`],['Top speed',`${car.speed} km/h`],['Transmission',car.transmission],['Drivetrain',car.drive],['Odometer',`${number(car.mileage)} km`],['Exterior',car.color],['Fuel',car.fuel]].map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><div class="detail-actions"><button class="button button-blue" data-enquire="${car.id}">Arrange a viewing</button><button class="button" data-compare="${car.id}" aria-pressed="${compare.includes(car.id)}">${compare.includes(car.id)?'Selected':'Compare'}</button></div><p class="demo-note">Illustrative listing. Specifications and price are sample data; photography is representative.</p></div>`;
  showDialog($('#detail-dialog'));
}
function renderComparison(){
  if(compare.length===0){$('#compare-dialog').close();return;}
  const cars=compare.map(id=>vehicles.find(car=>car.id===id));
  const rows=[['Price',car=>`${money(car.price)} CAD`],['Year',car=>car.year],['Power',car=>`${car.power} hp`],['0–100 km/h',car=>`${car.zero.toFixed(1)} sec`],['Top speed',car=>`${car.speed} km/h`],['Engine',car=>car.engine],['Transmission',car=>car.transmission],['Drivetrain',car=>car.drive],['Odometer',car=>`${number(car.mileage)} km`],['Exterior',car=>car.color]];
  $('#compare-table').innerHTML=`<table><caption>Illustrative specifications · Scroll horizontally on small screens</caption><thead><tr><th scope="col">Specification</th>${cars.map(car=>`<th scope="col">${car.brand}<br>${car.name}<br><button class="text-button" data-remove-compare="${car.id}" aria-label="Remove ${car.brand} ${car.name} from comparison">Remove</button></th>`).join('')}</tr></thead><tbody>${rows.map(([label,fn])=>`<tr><th scope="row">${label}</th>${cars.map(car=>`<td>${fn(car)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function enquire(id){selectedVehicle=id;const car=vehicles.find(item=>item.id===id);$('#enquiry-car').textContent=car?`Your viewing: ${car.brand} ${car.name}`:'Tell us when you would like to explore the collection.';$('#enquiry-form').reset();const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());$('#viewing-date').min=today.toISOString().slice(0,10);showDialog($('#enquiry-dialog'));}

document.addEventListener('click',event=>{
  const button=event.target.closest('button');if(!button)return;
  if(button.hasAttribute('data-brand')){brand=button.dataset.brand;document.querySelectorAll('[data-brand]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',active);});renderCatalog();}
  if(button.hasAttribute('data-details'))showDetails(button.dataset.details);
  if(button.hasAttribute('data-compare'))toggleCompare(button.dataset.compare);
  if(button.hasAttribute('data-remove-compare'))toggleCompare(button.dataset.removeCompare);
  if(button.hasAttribute('data-enquire'))enquire(button.dataset.enquire);
  if(button.classList.contains('dialog-close'))button.closest('dialog').close();
});
$('#search').addEventListener('input',renderCatalog);
$('#sort').addEventListener('change',renderCatalog);
$('#reset-filters').addEventListener('click',resetFilters);
$('#empty-reset').addEventListener('click',resetFilters);
$('#clear-compare').addEventListener('click',()=>{compare=[];updateCompare();toast('Shortlist cleared.');});
$('#open-compare').addEventListener('click',()=>{renderComparison();showDialog($('#compare-dialog'));});
$('#enquiry-form').addEventListener('submit',event=>{
  event.preventDefault();const form=event.currentTarget;const request=Object.fromEntries(new FormData(form));
  if(request.date<$('#viewing-date').min){$('#viewing-date').setCustomValidity('Please choose today or a future date.');$('#viewing-date').reportValidity();return;}
  let saved=true;try{localStorage.setItem('apex-viewing-request',JSON.stringify({...request,vehicle:selectedVehicle||'Collection viewing',createdAt:new Date().toISOString()}));}catch{saved=false;}
  $('#enquiry-dialog').close();toast(saved?'Viewing request saved on this device. No appointment has been booked.':'Demo request completed. Device storage is unavailable; no request was saved.');form.reset();
});
$('#viewing-date').addEventListener('input',()=>$('#viewing-date').setCustomValidity(''));
const menuButton=$('.menu-button');menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',open);$('#navigation').classList.toggle('open',open);});
$('#navigation').addEventListener('click',event=>{if(event.target.closest('a')){menuButton.setAttribute('aria-expanded','false');$('#navigation').classList.remove('open');}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){menuButton.setAttribute('aria-expanded','false');$('#navigation').classList.remove('open');}});
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}));
renderCatalog();updateCompare();
