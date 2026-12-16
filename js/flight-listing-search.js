(() => {
  'use strict';
  const form=document.querySelector('#listing-search');
  if(!form)return;
  const cities=[['ISB','Islamabad','Islamabad International Airport'],['LHE','Lahore','Allama Iqbal International Airport'],['KHI','Karachi','Jinnah International Airport'],['DXB','Dubai','Dubai International Airport'],['JED','Jeddah','King Abdulaziz International Airport'],['DOH','Doha','Hamad International Airport'],['IST','Istanbul','Istanbul Airport'],['LHR','London','Heathrow Airport']];
  const standard=form.querySelector('#search-fields'),multi=form.querySelector('.multicity-fields');
  let activeField=null, trip='all';
  function close(){if(!activeField)return;activeField.querySelector('.city-dropdown').hidden=true;activeField.querySelector('input').setAttribute('aria-expanded','false');activeField=null;}
  function show(field,query=''){
    if(activeField!==field)close();activeField=field;
    const input=field.querySelector('input'),dropdown=field.querySelector('.city-dropdown'),q=query.trim().toLowerCase();
    const matches=cities.filter(city=>!q||city.some(value=>value.toLowerCase().includes(q)));
    dropdown.innerHTML=matches.length?matches.map(city=>`<button type="button" role="option" data-city="${city[1]} (${city[0]})"><span><strong>${city[1]}</strong><small>${city[2]}</small></span><b>${city[0]}</b></button>`).join(''):'<span class="city-empty">No matching airports</span>';
    dropdown.hidden=false;input.setAttribute('aria-expanded','true');
  }
  form.addEventListener('focusin',e=>{const field=e.target.closest('.city-field');if(field&&e.target.matches('input'))show(field);});
  form.addEventListener('input',e=>{const field=e.target.closest('.city-field');if(field&&e.target.matches('input'))show(field,e.target.value);});
  form.addEventListener('click',e=>{const option=e.target.closest('[data-city]'),toggle=e.target.closest('.city-toggle'),tab=e.target.closest('[data-trip]');if(option){const field=option.closest('.city-field');field.querySelector('input').value=option.dataset.city;close();field.querySelector('input').focus();close();}else if(toggle){const field=toggle.closest('.city-field');if(activeField===field&&!field.querySelector('.city-dropdown').hidden)close();else show(field);}if(tab){trip=tab.dataset.trip;const isMulti=trip==='multicity';standard.classList.toggle('standard-hidden',isMulti);multi.hidden=!isMulti;form.querySelector('.return-field').hidden=trip==='oneway';close();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.city-field'))close();});
  form.addEventListener('keydown',e=>{if(e.key==='Escape'){const input=e.target.closest('.city-dropdown')?.closest('.city-field')?.querySelector('input');close();if(input){e.preventDefault();input.focus();close();}return;}if(e.key==='ArrowDown'&&e.target.matches('.city-field input')){e.preventDefault();const field=e.target.closest('.city-field');if(field.querySelector('.city-dropdown').hidden)show(field);field.querySelector('[data-city]')?.focus();}});
  form.addEventListener('submit',()=>{close();if(trip!=='multicity')return;const rows=[...multi.querySelectorAll('.multicity-row')],first=rows[0].querySelectorAll('.city-field input'),last=rows[2].querySelectorAll('.city-field input');form.elements.from.value=first[0].value;form.elements.to.value=last[1].value;form.elements.depart.value=rows[0].querySelector('input[type=date]').value;queueMicrotask(()=>{const codes=rows.map(row=>[...row.querySelectorAll('.city-field input')].map(input=>(input.value.match(/\(([A-Za-z]{3})\)/)||[])[1]||input.value.slice(0,3).toUpperCase()));document.querySelector('#route-label').textContent='● MULTI-CITY · '+[codes[0][0],...codes.map(pair=>pair[1])].join(' → ');});},true);
})();
