const main = document.querySelector('main')
const key = 'cis120-spring2027-8wk-v1'
let done = new Set()
try { done = new Set(JSON.parse(localStorage.getItem(key) || '[]')) } catch {}
const num = n => String(n).padStart(2,'0')
const labels = ['Files','Outlook','Word','Word','Word','Excel','Excel','Review','Excel','Excel','Access','Access','Slides','Slides','Cloud','Portfolio']
const icons = ['M3 6h7l2 3h9v11H3z','M3 5h18v14H3z M3 6l9 7 9-7','M5 3h10l4 4v14H5z M9 11h6m-6 4h6','M3 4h18v16H3z M3 9h18M9 9v11m6-11v11M3 14h18','M5 5h14v16H5z M9 3h6v4H9z M9 14l2 2 4-5','M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0','M3 4h18v13H3z M12 17v4m-4 0h8M8 13v-2m4 2V7m4 6V9','M7 18a5 5 0 0 1-1-10 6 6 0 0 1 12 1 5 5 0 0 1 0 9z']
const icon = i => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[[0,1,2,2,2,3,3,4,3,3,5,5,6,6,7,4][i]]+'"/></svg>'
const weekOf = unit => schedule.findIndex(w=>w.units.includes(unit))+1
const suffix = unit => {
 const units=schedule[weekOf(unit)-1].units
 return units.length===1?'':units[0]===unit?'a':'b'
}
const unitCode = unit => num(weekOf(unit))+suffix(unit)
const address = unit => '#week-'+weekOf(unit)+(suffix(unit)==='b'?'-b':'')
const next = () => schedule.flatMap(w=>w.units).find(unit=>!done.has(unit))
const reviewed = w => w.units.every(unit=>done.has(unit))
const button = (url,title) => `<a class="btn" href="${url}">${title} <span>→</span></a>`
function cards(home) {
 return `<div class="row"><h2>${home?'Weekly modules':'All 8 weeks'}</h2>${home?'<a href="#weeks">View all 8 weeks →</a>':''}</div><div class="grid">${schedule.slice(0,home?4:8).map((w,i)=>`<a class="card ${labels[w.units[0]-1]}" href="${address(w.units.find(u=>!done.has(u))||w.units[0])}"><div class="row"><b class="icon">${icon(w.units[0]-1)}</b><small>Week ${num(i+1)}${reviewed(w)?' ✓':''}</small></div><h3>${w.name}</h3><div>${w.dates}${w.units.length===2?' · 2 parts':''}</div><div class="row"><strong>${w.app}</strong><span>↗</span></div></a>`).join('')}</div>`
}
function home(){
 const n = next()
 return `<section class="hero"><div><small><em>✶</em> Spring 2027 · 8 weeks</small><h1>Introduction to<br>Computer<br>Applications<span>.</span></h1>
 <p>Join Windy City Events, a fictional Chicago events team. Learn Microsoft 365 by planning a career fair from the first email to the final pitch.</p>
 <div class="actions">${button(n?address(n):'#weeks',!n?'Review modules':done.size?'Continue week '+num(weekOf(n))+suffix(n).toUpperCase():'Start week 01')}<a href="#resources">Course guide ↗</a></div></div><img src="city.svg" alt="Illustrated Chicago skyline over Lake Michigan"></section>
 <div class="progress"><strong>Your progress</strong><progress value="${schedule.filter(reviewed).length}" max="8" aria-label="Weeks reviewed"></progress><span>${schedule.filter(reviewed).length} / 8 weeks</span></div>
 ${cards(true)}<section class="panel"><h2>Your weekly routine</h2>${calendar}<p>Work through Parts A and B each week. Complete one graded activity in Brightspace. Week 6 has a quiz instead of an upload. Mark each part reviewed to count the week. Submit your work in Brightspace, then mark the lesson reviewed here. Progress stays in this browser and does not affect grades.</p></section>`
}
const calendar = `<p>March 8–May 8, 2027. Spring break runs March 22–28, between Weeks 2 and 3. No work is due during break. Dates show study windows. Check Brightspace for deadlines.</p>`
const guide = `<article><small>Course guide & resources</small><h1>Set up your workspace</h1>
<p>Spring 2027 · 8 weeks · Asynchronous · 3 credits</p>
${calendar}<h2>Before week 1</h2><ol><li>Open <a href="https://www.microsoft365.com/">Microsoft 365</a> with your school account. Find OneDrive, Word, Excel, PowerPoint and Outlook. Browser apps are welcome on Mac, Windows and Chromebook.</li><li>Create a test document, type your name, then close and reopen it. Practice downloading a copy and finding it in Downloads.</li><li>Open <a href="https://brightspace.ccc.edu/">Brightspace</a> and find CIS 120. Check the syllabus, announcements, due dates and instructor contact information. Report missing app access early.</li></ol>
<h2>Starter files</h2><p>All names and event details are fictional. Scenario dates are separate from assignment deadlines.</p>${['event.txt','guests.csv','costs.csv','vendors.csv'].map(f=>'<p><a download href="starters/'+f+'">↓ '+f+'</a></p>').join('')}
<details><summary>All weekly downloads</summary>${schedule.flatMap(s=>s.units).map(u=>{const i=u-1,w=weeks[i];return `<h3>Week ${unitCode(i+1).toUpperCase()} · ${w[1]}</h3>${downloads(i+1)}`}).join("")}</details><h2>Working with files</h2><p>Upload CSV files to OneDrive and open in Excel. If columns run together, use a comma as the delimiter when importing, or enter the few rows manually in a blank workbook. Save a copy as XLSX before adding formulas. For other apps, use File to download a Word or PowerPoint copy.</p>
<h2>Grades and feedback</h2><p>Weekly labs (Week 2 at 10%, Weeks 3 and 5 at 12.5% each) · 35%<br>Workplace assignments (Weeks 1 and 7) · 20%<br>Access quiz (Week 6) · 10%<br>Midterm practical (Week 4) · 15%<br>Final project (Week 8) · 20%</p>
<p>Brightspace holds official grades, submissions, feedback and dates. Practice here is ungraded. Marking a week reviewed only changes this browser’s checklist. Clearing site data clears that checklist.</p>
<h2>Work responsibly</h2><p>Use fictional records only. Verify unexpected links through a trusted channel. Never share passwords or real guest details. Follow the section’s AI policy, disclose permitted assistance and check every fact and calculation.</p>
<p>For help, send your instructor the week number, device, app and step that failed through Brightspace. Remove personal details from screenshots.</p>${button('#weeks','Explore modules')}</article>`
const project = `<article><small>Week 8 · 20% of course grade</small><h1>Launch your own business</h1><p>Pitch a fictional business or community organization to a sponsor. Choose an opening event and request a specific funding decision. You can adapt the career fair if you prefer.</p>
<h2>Portfolio checklist · 100 points</h2><ol><li><b>Excel budget · 30</b> — List at least five expenses with quantities and rates. Calculate line totals, total cost and remaining funds with formulas. Include a labeled chart and explain the effect of one price change.</li><li><b>Word proposal · 25</b> — In one or two pages describe your audience, plan, budget request and one risk. Use heading styles and include a table.</li><li><b>PowerPoint pitch · 25</b> — Create five slides with speaker notes. Include a visual from Excel with alt text and end with a clear sponsor decision.</li><li><b>Outlook drafts · 10</b> — Add an email and calendar invitation to the proposal appendix. Include a subject, requested action, date, time zone, location and agenda. Leave drafts unsent.</li><li><b>Handoff · 10</b> — Use clear filenames and consistent amounts and dates. Add a short note explaining where files belong in OneDrive and who should have edit access.</li></ol>
<h2>Submit in Brightspace</h2><p>Upload one DOCX including the appendix and handoff note, one XLSX and one PPTX. Check the submission receipt. No public links or Access database required.</p>${button('#week-8-b','Week 8 checklist')}</article>`
const guests = [[21,'Alex','North Studio'],[22,'Alex','Lake Foods'],[23,'Dee','Park Labs']]
const registrations = [[101,21,'Design','Confirmed'],[102,22,'Food','Pending'],[103,21,'Food','Confirmed'],[104,23,'Design','Pending']]
const table = (title,headers,rows)=>`<div class="scroll"><table><caption>${title}</caption><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
function practice(n){
 const select = (name,options)=>`<label>${name} <select><option>All</option>${options.map(o=>'<option>'+o+'</option>').join('')}</select></label>`
 const filters = n===11?table('Guests',['GuestID','Name','Organization'],guests)+select('GuestID',[21,22,23]):select('Status',['Confirmed','Pending'])+select('Session',['Design','Food'])
 return `<section class="panel"><h2>Registration desk</h2>${filters}<div id="results" aria-live="polite"></div></section>`
}
function updateTable(n){
 const [a,b] = [...main.querySelectorAll('article > section.panel select')].map(s=>s.value)
 const rows = registrations.filter(([id,g,s,t])=>n===11?a==='All'||+a===g:(a==='All'||a===t)&&(b==='All'||b===s))
 document.querySelector('#results').innerHTML=table('Registrations · '+rows.length+' bookings',['RegistrationID','GuestID','Session','Status',...(n===12?['Name','Organization']:[])],rows.map(r=>n===11?r:r.concat(guests.find(g=>g[0]===r[1]).slice(1))))
}
function lesson(n){
 const w=weekOf(n), unit=schedule[w-1], part=suffix(n)
 const following=part==='a'?unit.units[1]:schedule[w]?.units[0]
 const nav=part?`<div class="parts">${unit.units.map(u=>`<a href="${address(u)}" ${n===u?'aria-current="page"':''}>Part ${suffix(u).toUpperCase()} · ${weeks[u-1][1]}</a>`).join('')}</div><p><b>This week in Brightspace</b> ${unit.submit}</p>`:''

 const [app,title,brief,file,steps,submit,q,a,b] = weeks[n-1]
 return `<article><a href="#weeks">← All modules</a><small>Week ${num(w)} / 8 · ${unit.dates} · ${app}</small>${nav}<h1>${title}</h1><p>${brief}</p>${downloads(n)}
 ${file?`<a download href="starters/${file}">↓ Download ${file}</a>`:''} ${[5,8].includes(n)?'<a download href="starters/event.txt">↓ Event brief</a>':''}
 ${n===16?button('#project','Final project brief'):''}
 ${file?"":practice(n)}${workshop(n)}
 <h2>${n===8?'Practical requirements':'Your steps'}</h2><ol>${steps.split('|').map(s=>'<li>'+s+'</li>').join('')}</ol>

 <section class="panel"><small>Quick check · Ungraded</small><h3>${q}</h3>${(n%3===1?[a,b]:[b,a]).map(v=>'<button class="answer">'+v+'</button>').join('')}<div role="status"></div></section>
 <h2>${w===6?'Access quiz':part==='a'?'Continue to Part B':'Brightspace submission'}</h2><p>${submit}</p><a href="https://brightspace.ccc.edu/">Open Brightspace ↗</a>
 <div class="actions"><button id="mark" aria-pressed="${done.has(n)}">${done.has(n)?'✓ Reviewed':'Mark reviewed'}</button>${button(following?address(following):'#home',!following?'Home':part==='a'?'Continue to Part B':'Next week')}</div><div id="save" role="status"></div></article>`
}
function render(){
 const route = location.hash.slice(1)
 const match=/^week-([1-8])(-b)?$/.exec(route)
 const n=match?schedule[Number(match[1])-1].units[match[2]?1:0]:0
 const page = n?'weeks':['weeks','resources','project'].includes(route)?route:'home'
 main.innerHTML=n?lesson(n):page==='weeks'?'<section class="listing"><small>Spring 2027 · 8 weeks · Asynchronous</small><h1>Weekly modules</h1>${calendar}<p>Each week has two parts and one graded activity. Week 6 is quiz-only.</p></section>'+cards(false):page==='resources'?guide:page==='project'?project:home()
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 document.title=main.querySelector('h1').innerText.replaceAll('\n',' ')+' · CIS 120 · Spring 2027'
 if(n){
  bindWorkshop(n)
  if(n===11||n===12){updateTable(n);main.querySelectorAll('article > section.panel select').forEach(s=>s.onchange=()=>updateTable(n))}
  main.querySelectorAll('.answer').forEach(btn=>btn.onclick=()=>{
   const correct=btn.textContent===weeks[n-1][7]
   btn.parentElement.querySelector('[role=status]').textContent=correct?'Correct! '+weeks[n-1][9]:'Try again. '+weeks[n-1][9]
  })
  const mark = document.querySelector('#mark')
  mark.onclick=()=>{
   if(done.has(n)) done.delete(n); else done.add(n)
   mark.textContent=done.has(n)?'✓ Reviewed':'Mark reviewed'
   mark.setAttribute('aria-pressed',done.has(n))
   try { localStorage.setItem(key,JSON.stringify([...done])) } catch {document.querySelector('#save').textContent='Progress is available only until you reload this page.'}
  }
 }
 main.focus({preventScroll:true});window.scrollTo(0,0)
}
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()}
window.addEventListener('hashchange',render)
render()
