const main = document.querySelector('main')
const key = 'cis120-reviewed-v1'
let done = new Set()
try { done = new Set(JSON.parse(localStorage.getItem(key) || '[]')) } catch {}
const num = n => String(n).padStart(2,'0')
const labels = ['Files','Outlook','Word','Word','Word','Excel','Excel','Review','Excel','Excel','Access','Access','Slides','Slides','Cloud','Portfolio']
const icons = ['M3 6h7l2 3h9v11H3z','M3 5h18v14H3z M3 6l9 7 9-7','M5 3h10l4 4v14H5z M9 11h6m-6 4h6','M3 4h18v16H3z M3 9h18M9 9v11m6-11v11M3 14h18','M5 5h14v16H5z M9 3h6v4H9z M9 14l2 2 4-5','M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0','M3 4h18v13H3z M12 17v4m-4 0h8M8 13v-2m4 2V7m4 6V9','M7 18a5 5 0 0 1-1-10 6 6 0 0 1 12 1 5 5 0 0 1 0 9z']
const icon = i => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[[0,1,2,2,2,3,3,4,3,3,5,5,6,6,7,4][i]]+'"/></svg>'
const next = () => weeks.findIndex((_,i)=>!done.has(i+1))+1
const button = (url,title) => `<a class="btn" href="${url}">${title} <span>→</span></a>`
function cards(home) {
 return `<div class="row"><h2>${home?'Weekly modules':'All 16 weeks'}</h2>${home?'<a href="#weeks">View all 16 weeks →</a>':''}</div><div class="grid">${weeks.slice(0,home?4:16).map(([app,title],i)=>`<a class="card ${labels[i]}" href="#week-${i+1}"><div class="row"><b class="icon">${icon(i)}</b><small>${done.has(i+1)?'✓ Reviewed':'Week '+num(i+1)}</small></div><h3>${title}</h3><div class="row"><strong>${app}</strong><span>↗</span></div></a>`).join('')}</div>`
}
function home(){
 const n = next()
 return `<section class="hero"><div><small><em>✶</em> Olive-Harvey College</small><h1>Introduction to<br>Computer<br>Applications<span>.</span></h1>
 <p>Join Windy City Events, a fictional Chicago events team. Learn Microsoft 365 by planning a career fair from the first email to the final pitch.</p>
 <div class="actions">${button(n?'#week-'+n:'#weeks',!n?'Review modules':done.size?'Continue week '+num(n):'Start week 01')}<a href="#resources">Course guide ↗</a></div></div><img src="city.svg" alt="Illustrated Chicago skyline over Lake Michigan"></section>
 <div class="progress"><strong>Your progress</strong><progress value="${done.size}" max="16" aria-label="Weeks reviewed"></progress><span>${done.size} / 16 weeks</span></div>
 ${cards(true)}<section class="panel"><h2>Your weekly routine</h2><p>Read the workplace request, follow the guided steps and try the practice question. Submit your work in Brightspace, then mark the lesson reviewed here. Progress stays in this browser and does not affect grades.</p></section>`
}
const guide = `<article><small>Course guide & resources</small><h1>Set up your workspace</h1>
<p>16 weeks · Asynchronous · 3 credits · 2 lecture and 2 laboratory hours</p>
<h2>Before week 1</h2><ol><li>Open <a href="https://www.microsoft365.com/">Microsoft 365</a> with your school account. Find OneDrive, Word, Excel, PowerPoint and Outlook. Browser apps are welcome on Mac, Windows and Chromebook.</li><li>Create a test document, type your name, then close and reopen it. Practice downloading a copy and finding it in Downloads.</li><li>Open <a href="https://brightspace.ccc.edu/">Brightspace</a> and find CIS 120. Check the syllabus, announcements, due dates and instructor contact information. Report missing app access early.</li></ol>
<h2>Starter files</h2><p>All names and event details are fictional. Scenario dates are separate from assignment deadlines.</p>${['event.txt','guests.csv','costs.csv','vendors.csv'].map(f=>'<p><a download href="starters/'+f+'">↓ '+f+'</a></p>').join('')}
<details><summary>All weekly downloads</summary>${weeks.map((w,i)=>`<h3>Week ${num(i+1)} · ${w[1]}</h3>${downloads(i+1)}`).join("")}</details><h2>Working with files</h2><p>Upload CSV files to OneDrive and open in Excel. If columns run together, use a comma as the delimiter when importing, or enter the few rows manually in a blank workbook. Save a copy as XLSX before adding formulas. For other apps, use File to download a Word or PowerPoint copy.</p>
<h2>Grades and feedback</h2><p>Weekly labs (1, 3, 4, 6, 7, 9, 10, 13) · 35%<br>Workplace assignments (2, 5, 14, 15) · 20%<br>Access quizzes (11 and 12) · 10%<br>Midterm practical (8) · 15%<br>Final project (16) · 20%</p>
<p>Brightspace holds official grades, submissions, feedback and dates. Practice here is ungraded. Marking a week reviewed only changes this browser’s checklist. Clearing site data clears that checklist.</p>
<h2>Work responsibly</h2><p>Use fictional records only. Verify unexpected links through a trusted channel. Never share passwords or real guest details. Follow the section’s AI policy, disclose permitted assistance and check every fact and calculation.</p>
<p>For help, send your instructor the week number, device, app and step that failed through Brightspace. Remove personal details from screenshots.</p>${button('#weeks','Explore modules')}</article>`
const project = `<article><small>Week 16 · 20% of course grade</small><h1>Launch your own business</h1><p>Pitch a fictional business or community organization to a sponsor. Choose an opening event and request a specific funding decision. You can adapt the career fair if you prefer.</p>
<h2>Portfolio checklist · 100 points</h2><ol><li><b>Excel budget · 30</b> — List at least five expenses with quantities and rates. Calculate line totals, total cost and remaining funds with formulas. Include a labeled chart and explain the effect of one price change.</li><li><b>Word proposal · 25</b> — In one or two pages describe your audience, plan, budget request and one risk. Use heading styles and include a table.</li><li><b>PowerPoint pitch · 25</b> — Create five slides with speaker notes. Include a visual from Excel with alt text and end with a clear sponsor decision.</li><li><b>Outlook drafts · 10</b> — Add an email and calendar invitation to the proposal appendix. Include a subject, requested action, date, time zone, location and agenda. Leave drafts unsent.</li><li><b>Handoff · 10</b> — Use clear filenames and consistent amounts and dates. Add a short note explaining where files belong in OneDrive and who should have edit access.</li></ol>
<h2>Submit in Brightspace</h2><p>Upload one DOCX including the appendix and handoff note, one XLSX and one PPTX. Check the submission receipt. No public links or Access database required.</p>${button('#week-16','Week 16 checklist')}</article>`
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
 const [app,title,brief,file,steps,submit,q,a,b] = weeks[n-1]
 return `<article><a href="#weeks">← All modules</a><small>Week ${num(n)} / 16 · ${app}</small><h1>${title}</h1><p>${brief}</p>${downloads(n)}
 ${file?`<a download href="starters/${file}">↓ Download ${file}</a>`:''} ${[5,8].includes(n)?'<a download href="starters/event.txt">↓ Event brief</a>':''}
 ${n===16?button('#project','Final project brief'):''}
 ${file?"":practice(n)}${workshop(n)}
 <h2>${n===8?'Practical requirements':'Your steps'}</h2><ol>${steps.split('|').map(s=>'<li>'+s+'</li>').join('')}</ol>

 <section class="panel"><small>Quick check · Ungraded</small><h3>${q}</h3>${(n%3===1?[a,b]:[b,a]).map(v=>'<button class="answer">'+v+'</button>').join('')}<div role="status"></div></section>
 <h2>Brightspace submission</h2><p>${submit}</p><a href="https://brightspace.ccc.edu/">Open Brightspace ↗</a>
 <div class="actions"><button id="mark" aria-pressed="${done.has(n)}">${done.has(n)?'✓ Reviewed':'Mark reviewed'}</button>${button(n===16?'#home':'#week-'+(n+1),n===16?'Home':'Next week')}</div><div id="save" role="status"></div></article>`
}
function render(){
 const route = location.hash.slice(1)
 const n = /^week-([1-9]|1[0-6])$/.test(route)?Number(route.slice(5)):0
 const page = n?'weeks':['weeks','resources','project'].includes(route)?route:'home'
 main.innerHTML=n?lesson(n):page==='weeks'?'<section class="listing"><small>16 weeks · Asynchronous</small><h1>Weekly modules</h1><p>Work at your own pace within the deadlines in Brightspace. Weeks 11 and 12 are quiz-only.</p></section>'+cards(false):page==='resources'?guide:page==='project'?project:home()
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 document.title=main.querySelector('h1').innerText.replaceAll('\n',' ')+' · CIS 120'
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
