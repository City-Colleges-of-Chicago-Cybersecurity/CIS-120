// Options in each row end with the index of the intended answer.
const drills = {
 1:[['Pitch.pptx','Briefs','Budgets','Presentations',2],['Budget.xlsx','Briefs','Budgets','Presentations',1],['Event.txt','Briefs','Budgets','Presentations',0]],
 2:[['Date','Oct 3','Oct 4','Oct 18',1],['Start','9 am Central','1 pm Central','9 pm Central',0],['End','10 am Central','1:30 pm Central','9:30 am Central',2]],
 3:[['Request','Let us know','Please confirm your table','Hi there',1],['Contact','our website','somebody','hello@example.org',2],['Deadline','October 10','October 18','soon',0]],
 4:[['Fair day volunteer guide','Heading 1','Title','Normal',1],['Check-in','Title','Numbered list','Heading 1',2],['Confirm the name privately','Numbered list','Title','Heading 1',0]],
 5:[['Name','Alex','Sam','Dee',1],['Organization','Lake Foods','North Studio','Park Labs',0],['Role','Analyst','Designer','Recruiter',2]],
 11:[['GuestID','23','21','22',2],['RegistrationID','101','102','103','104',1],['Status','Pending','Confirmed',0]],
 12:[['RegistrationID','101','102','103','104',1],['GuestID','22','23','21',0],['Organization','Park Labs','North Studio','Lake Foods',2]],
 13:[['Title','Our numbers','The fair leaves $150 in reserve','Slide 4',1],['Visual','Two unlabeled bars','A photo of a coin','$1,850 of $2,000 with labels',2],['Alt text','Planned costs are $150 below the limit.','Green chart','See above',0]],
 15:[['Maya revises the text','No access','Edit','View',1],['Sponsor reads the plan','View','No access','Edit',0],['Unrelated visitor','Edit','View','No access',2]],
 16:[['Slide total','$1,805','$1,850','$2,000',1],['Reserve','$195','$50','$150',2],['File for formula review','Budget.xlsx','Budget.pdf','Pitch.pptx',0]]
}
const prompts={
 6:[['E3 · Multiply lunch quantity by rate','=C3*D3'],['E7 · Sum all five line items','=SUM(E2:E6)']],
 7:[['C3 and C6 · Lock the attendance cell','=$H$3'],['H4 · Sum the five expenses','=SUM(E2:E6)'],['H5 · Compare with the original','=H4-H2'],['E8 · Average the costs','=AVERAGE(E2:E6)'],['E9 · Largest expense','=MAX(E2:E6)']],
 8:[['E3 · Calculate lunch cost','=C3*D3'],['H4 · Sum all line items','=SUM(E2:E6)'],['H5 · Funds left from the rehearsal limit','=H2-H4']],
 9:[['D3 · Add delivery once for 100 lunches','=B3*100+IF(C3="Yes",0,150)'],['G2 · Return a delivered cost by name','=XLOOKUP(F2,A2:A4,D2:D4,"Check name")']],
 10:[['H2 · Sum only Venue costs','=SUMIF(A2:A6,"Venue",E2:E6)'],['H3 · Sum only Food costs','=SUMIF(A2:A6,"Food",E2:E6)'],['H4 · Sum only Outreach costs','=SUMIF(A2:A6,"Outreach",E2:E6)']]
}
const bookNotes={
 6:'Fill E3 through E6 from the room example. Add the total in E7.',
 7:'Link C3 and C6 to H3. Complete H4 and H5, then use E8 and E9 for the average and maximum.',
 8:'Use 90 visitors and the $1,900 rehearsal limit. Update C3 and C6, finish column E, link H4 to E7 and calculate H5. Start the actual midterm from costs.csv.',
 9:'Copy D2 down two rows. Enter the supplier in F2 and the lookup in G2. The workbook uses 100 lunches.',
 10:'Complete H2 through H4. Chart G1 through H4. Try a PivotTable separately and compare the results.'
}
const fileFor=n=>'week-'+unitCode(n)+(prompts[n]?'.xlsx':'.txt')
function downloads(n){
 const path='slides/week-'+unitCode(n)
 return `<div class="downloads"><a download href="${path}-lecture.pptx">↓ Lecture · PPTX</a><a download href="${path}-lab.pptx">↓ Applied lab · PPTX</a><a download href="practice/${fileFor(n)}">↓ Practice · ${prompts[n]?'XLSX':'TXT'}</a></div>`
}
function workshop(n){
 const [title,parts,task,goal,fix,extra]=examples[n-1]
 return `<section class="work ${labels[n-1]}"><h2>Worked example</h2>
 <div class="stage"><div class="toolbar">${icon(n-1)} ${title}</div>
 <div class="demo"></div><div class="mock">${parts.map(([,v],i)=>`<div><b>${i+1}</b><span>${v}</span></div>`).join('')}</div>
 <div class="tabs">${parts.map((_,i)=>`<button type="button">Step ${i+1}</button>`).join('')}</div>
 <div class="caption" aria-live="polite"></div></div>
 <form class="panel drill"><small>Practice · Ungraded</small><h2>${task}</h2><p>${goal}</p>
 ${prompts[n]?excelForm(n):n===14?['Opening','Evidence','Close'].map(s=>`<label>${s} (seconds)<input type="number" min="1" max="118" required></label>`).join(''):drills[n].map(([name,...opts])=>`<label>${name}<select required><option value="">Choose…</option>${opts.slice(0,-1).map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select></label>`).join('')}
 <div class="live"></div><div class="actions"><button>Check my work</button><button type="reset">Reset</button></div><div class="feedback" role="status"></div>
 </form><details><summary>Common mistake</summary><p>${fix}</p></details><details><summary>Stretch challenge</summary><p>${extra}</p></details></section>`
}
function excelForm(n){
 const [label,min,max,value]={
  6:['Lunch count',50,150,100],7:['H3 · Visitors',80,130,115],8:['Practice visitors',80,100,90],9:['Lunch count',50,250,100],10:['Table rate in dollars',5,30,15]
 }[n]
 return `<p><b>Workbook practice.</b> ${bookNotes[n]} Yellow cells show where to work.</p>
 <label>${label} <output>${value}</output><input type="range" min="${min}" max="${max}" value="${value}"></label>
 ${n===9?'<label>F2 · Vendor<input value="Lake" maxlength="40"></label>':''}
 <div class="sheet"></div>
 <p>Type the formulas from this lesson, starting with =. The checker recognizes the examples shown here. Excel also accepts other solutions.</p>
 ${prompts[n].map(([l])=>`<label>${l}<input class="formula" placeholder="=" autocomplete="off" spellcheck="false" required></label>`).join('')}
 <details><summary>Show formula hints</summary>${prompts[n].map(([,v])=>`<p><code>${v}</code></p>`).join('')}</details>`
}
function sheetPreview(form,n){
 const x=Number(form.querySelector('[type=range]').value)
 form.querySelector('output').value=x
 const amounts=[800,7*(n===10?100:x),100,10*(n===10?x:15),[7,8].includes(n)?x:100]
 const sum=amounts.reduce((a,b)=>a+b)
 let grid,results,chart=''
 if(n===9){
  const prices=[7*x,6*x+150,8*x],names=['Lake','Park','Oak']
  const selected=names.findIndex(s=>s.toLowerCase()===form.querySelector('input:not([type])').value.trim().toLowerCase())
  grid=table('Prices for '+x+' lunches',['Row','A · Vendor','B · Price','C · Delivery included','D · Cost'],names.map((s,i)=>[i+2,s,'$'+[7,6,8][i],i===1?'No':'Yes','$'+prices[i]]))
  results=['$'+prices[1],selected<0?'Check name':'$'+prices[selected]]
  chart='<p>The worksheet uses 100 lunches. This preview substitutes the slider count. G2 returns <b>'+results[1]+'</b>.</p>'
 }else{
  grid=table('Live worksheet',['Row','A · Category','B · Item','C · Qty','D · Rate','E · Cost'],['Room','Lunch','Posters','Tables','Maps'].map((item,i)=>[i+2,['Venue','Food','Outreach','Venue','Outreach'][i],item,[1,n===10?100:x,20,10,amounts[4]][i],'$'+[800,7,5,n===10?x:15,1][i],'$'+amounts[i]]))
  results={6:[amounts[1],sum],7:[x,sum,sum-1850,sum/5,Math.max(...amounts)],8:[amounts[1],sum,1900-sum],10:[800+10*x,700,200]}[n].map((v,i)=>n===7&&!i?v:'$'+v)
  if(n===10)chart=results.map((v,i)=>`<div class="bar">${['Venue','Food','Outreach'][i]}<meter min="0" max="1100" value="${v.slice(1)}"></meter>${v}</div>`).join('')
  chart+='<p>Total <b>$'+sum+'</b> against $'+(n===8?'1,900':'2,000')+'. '+(n===7?'H2 holds $1,850.':n===8?'H2 holds $1,900.':'')+'</p>'
 }
 form.querySelector('.sheet').innerHTML=grid+chart
 return results
}
function bindWorkshop(n){
 const root=main.querySelector('.work'),form=root.querySelector('form'),feedback=form.querySelector('.feedback')
 const tabs=[...root.querySelectorAll('.tabs button')]
 tabs.forEach((tab,i)=>tab.onclick=()=>{
  tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j))
  root.querySelector('.demo').innerHTML=illustration(n,i)
  root.querySelectorAll('.mock>div').forEach((row,j)=>row.classList.toggle('focus',i===j))
  const [title,,text]=examples[n-1][1][i]
  root.querySelector('.caption').innerHTML='<h3>'+title+'</h3><p>'+text+'</p>'
 })
 tabs[0].click()
 const fields=[...form.querySelectorAll('.formula,select,input[type=number]')]
 function refresh(){
  feedback.textContent=''
  fields.forEach(f=>f.removeAttribute('aria-invalid'))
  if(prompts[n])sheetPreview(form,n)
  if(n===14)form.querySelector('.live').textContent=fields.reduce((s,f)=>s+Number(f.value),0)+' of 120 seconds'
 }
 form.oninput=refresh
 form.onreset=()=>setTimeout(refresh,0)
 form.onsubmit=e=>{
  e.preventDefault()
  if(n===14){
   const left=120-fields.reduce((s,f)=>s+Number(f.value),0)
   feedback.textContent=left===0?'Exactly two minutes. Rehearse with a timer and adjust the longest section.':(left>0?'Add ':'Cut ')+Math.abs(left)+' seconds.'
   return
  }
  const results=prompts[n]?sheetPreview(form,n):null
  if(n===9&&form.querySelector('input[type=range]').value!=='100'){
   feedback.textContent='Set the slider to 100 lunches to check the workbook formulas. Other counts are for comparison.'
   return
  }
  const normalize=v=>v.replace(/"[^"]*"|\s+/g,token=>token.startsWith('"')?token:'').toUpperCase()
  const misses=[]
  fields.forEach((field,i)=>{
   const actual=normalize(field.value)
   const match=results?actual===normalize(prompts[n][i][1])||(actual==='=D3*C3'&&[6,8].includes(n)&&i===0):Number(field.value)===drills[n][i].at(-1)
   field.setAttribute('aria-invalid',!match)
   if(!match)misses.push(field.parentElement.firstChild.textContent)
  })
  feedback.textContent=misses.length?'Revisit '+misses.join(', ')+'. '+(results?'Check the cell addresses and the formula hints.':'Review the worked example and try again.'):'Correct. '+(results?prompts[n].map(([label],i)=>label.split(' ·')[0]+' = '+results[i]).join(' / '):examples[n-1][5])
 }
 refresh()
}

// These are simplified views of the work, independent of Office version.
function illustration(n,step){
 const rows=(head,body)=>`<table><thead><tr>${head.map(s=>'<th>'+s+'</th>').join('')}</tr></thead><tbody>${body.map(r=>'<tr>'+r.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')}</tbody></table>`
 const hi=(i,t)=>step===i?'<mark>'+t+'</mark>':t
 const lines=(...list)=>list.map((s,i)=>'<div>'+hi(i,s)+'</div>').join('')
 const bar=(name,v,max)=>`<div class="bar">${name}<meter value="${v}" max="${max}"></meter>$${v}</div>`
 const page=(...text)=>'<div class="paper">'+lines(...text)+'</div>'
 const formula=(...f)=>'<div class="fx"><i>fx</i> '+f[step]+'</div>'
 switch(n){
  case 1:return lines('OneDrive / Windy City Events','Briefs / Career-Fair-Brief-v1.txt','Manage access / Only you')
  case 2:return lines('<b>Draft</b>　 Choose a planning slot by Oct 1','Dear Maya and Jo, can you meet Oct 3 at 1 pm or Oct 4 at 9 am Central?', 'Calendar　 Oct 3　 1:00–1:30 pm Central　 Lake Hall')
  case 3:return page('Dear Alex,','Would North Studio host a table on October 18? Meet local job seekers at Lake Hall from 10 am to 2 pm Central.','Please email hello@example.org by October 10.')
  case 4:return page('<strong>Fair day volunteer guide</strong>','<b>Check-in</b>','1. Confirm the name privately.<br>2. Offer a map.')
  case 5:return rows(['Name','Organization','Role'],[['Alex','North Studio','Designer'].map(v=>hi(0,v)),['Sam','Lake Foods','Recruiter'].map(v=>hi(2,v))])+'<div class="paper">'+(step===2?hi(2,'Dear Sam, please represent Lake Foods.')+'<br>We welcome your perspective as a Recruiter.':hi(1,'Dear «Name», please represent «Organization».')+'<br>We welcome your perspective as a «Role».')+'</div>'
  case 6:return formula('=C2*D2','=C3*D3','=SUM(E2:E6)')+rows(['Row','C','D','E'],[[2,1,800,hi(0,'$800')],[3,100,7,hi(1,'$700')],[4,20,5,'$100'],[5,10,15,'$150'],[6,100,1,'$100'],[7,'Total','',hi(2,'$1,850')]])
  case 7:return formula('1850','=$H$3','=H4-H2')+rows(['Cell','Meaning','Value'],[['H2','Original',hi(0,'$1,850')],['H3','Visitors',hi(1,115)],['H4','New plan','$1,970'],['H5','Increase',hi(2,'$120')],['C3','Lunch quantity',hi(1,115)],['C6','Map quantity',hi(1,115)]])
  case 8:return lines('90 guests　 ×　 $8 each','$1,050 fixed　 +　 $720 variable','$1,900 limit　 −　 $1,770 cost')+bar('Cost',1770,1900)
  case 9:return formula('C3 = No','=B3*100+IF(C3="Yes",0,150)','=XLOOKUP(F2,A2:A4,D2:D4,"Check name")')+rows(['Row','A','B','C','D'],[[2,'Lake','$7','Yes',hi(2,'$700')],[3,'Park','$6',hi(0,'No'),hi(1,'$750')],[4,'Oak','$8','Yes','$800']])+(step===2?'<p>F2　 Lake　　 G2　 $700</p>':'')
  case 10:return step===2?'<b>Career fair spending by category</b>'+bar('Venue',950,1000)+bar('Food',700,1000)+bar('Outreach',200,1000):rows([hi(0,'Category'),hi(0,'Sum of Cost')],[['Venue',hi(1,'$950')],['Food',hi(1,'$700')],['Outreach',hi(1,'$200')]])
  case 11:return rows(['GuestID','Name','Organization'],[[hi(0,21),'Alex','North Studio']])+'<center>↓　 GuestID　 ↓</center>'+rows(['Booking','GuestID','Session'],[[101,hi(1,21),'Design'],[103,hi(2,21),'Food']])
  case 12:return rows(['Booking','Session','Status'],registrations.filter(r=>!step||r[3]==='Confirmed'&&(step===1||r[2]==='Design')).map(r=>[r[0],hi(2,r[2]),hi(1,r[3])]))
  case 13:return '<div class="pitch">'+hi(0,'The fair leaves $150 in reserve')+bar('Plan',1850,2000)+bar('Limit',2000,2000)+'</div>'+hi(2,'Alt text　 The plan is $150 below the limit.')
  case 14:return '<div class="timeline">'+['20 s','80 s','20 s'].map((s,i)=>'<span class="'+(i===step?'active':'')+'">'+s+'</span>').join('')+'</div>'+['Request approval','Explain the plan and cost','Ask for a reply'][step]
  case 15:return lines('Maya　 Can edit','Maya commented　 “Can we enter at 9 am?”','Version 2　 Staff arrive at 9 am.')
  case 16:return rows(['File','Cost'],[['Budget.xlsx',hi(0,'$1,850')],['Proposal.docx','$1,850'],['Pitch.pptx',step===2?hi(2,'$1,850'):hi(1,'$1,805')]])
 }
}
