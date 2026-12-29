const schedule = [
  {
    "units": [
      1,
      2
    ],
    "dates": "Mar 8–14",
    "app": "OneDrive & Outlook",
    "name": "Join the events team",
    "submit": "Submit one DOCX with your onboarding note and cropped folder screenshot, followed by the unsent email and calendar draft. Use the original October 3 slot."
  },
  {
    "units": [
      3,
      5
    ],
    "dates": "Mar 15–21",
    "app": "Word",
    "name": "Invite three employers",
    "submit": "Submit one DOCX containing a reusable template, three personalized letters and a risk note. Export the finished Alex letter as a one-page PDF and attach it with the DOCX."
  },
  {
    "units": [
      6,
      7
    ],
    "dates": "Mar 29–Apr 4",
    "app": "Excel",
    "name": "Budget for a changing crowd",
    "submit": "Submit two XLSX files together. Keep your original budget and decision in one. Set the forecast to 115 visitors and include a recommendation in the other."
  },
  {
    "units": [
      4,
      8
    ],
    "dates": "Apr 5–11",
    "app": "Word & Excel",
    "name": "Midterm practical",
    "submit": "Only Part B is graded. Submit the 110-visitor XLSX and the DOCX with a sponsor memo, email and meeting details. Keep the practice guide for yourself."
  },
  {
    "units": [
      9,
      10
    ],
    "dates": "Apr 12–18",
    "app": "Excel",
    "name": "Compare quotes and spending",
    "submit": "Submit two XLSX files together. Include the vendor lookup and recommendation in one, and the expense summary, chart and savings idea in the other."
  },
  {
    "units": [
      11,
      12
    ],
    "dates": "Apr 19–25",
    "app": "Access concepts",
    "name": "Manage registrations",
    "submit": "After both parts, take the 16-question Week 6 quiz in Brightspace. No file upload, Access installation or virtual machine is required."
  },
  {
    "units": [
      13,
      14
    ],
    "dates": "Apr 26–May 2",
    "app": "PowerPoint",
    "name": "Pitch and present the fair",
    "submit": "Submit the five-slide PPTX with notes plus either a recording and transcript or a complete timed narration document. No camera is required."
  },
  {
    "units": [
      15,
      16
    ],
    "dates": "May 3–8",
    "app": "Microsoft 365",
    "name": "Hand off your final project",
    "submit": "Submit only the Part B final project in Brightspace. Include the DOCX with appendix and handoff note, budget XLSX and pitch PPTX. No public link or change log required."
  }
]
const weeks = [
  [
    "Foundations",
    "Welcome to the team",
    "Maya needs a shared filing system before planning begins. Build one that a new teammate can navigate.",
    "event.txt",
    "Hardware is the physical device. Software such as a browser runs on it. A local download lives on that device, while a synced cloud copy can be opened elsewhere after you sign in.|In your school OneDrive, create Windy City Events with Briefs, Budgets and Presentations folders. Download the brief and upload it to Briefs.|Rename it Career-Fair-Brief-v1.txt. Keep the extension, which identifies the file type. Close it and reopen it from OneDrive. Check that access is restricted.|In Word, write three sentences telling a new employee where to find the file and why you restricted access. Add a cropped screenshot of your folders without account details.",
    "Submit one DOCX with your onboarding note and cropped folder screenshot, followed by the unsent email and calendar draft. Use the original October 3 slot.",
    "Which action checks that your cloud copy is usable?",
    "Reopen the file in OneDrive",
    "Look in Downloads",
    "Downloads shows a local copy. Opening the cloud copy checks the upload."
  ],
  [
    "Outlook",
    "Manage the inbox",
    "Two colleagues need a planning meeting. Write a message they can act on and prepare a calendar invitation.",
    "event.txt",
    "In Outlook, create a draft with a subject that names the event and requested action. Use To for people who need to act and Cc for people who only need context.|Greet Maya and Jo, explain the decision needed, propose both slots from the brief and request a reply by October 1. Close with your name.|Create an unsent calendar event for the first slot in the current year. Set Central time, a 30-minute duration, Lake Hall and a two-item agenda. Leave recipients blank.|Compare dates across both drafts. Copy the text and calendar details into Word. Do not send an invitation.",
    "Submit one DOCX with your onboarding note and cropped folder screenshot, followed by the unsent email and calendar draft. Use the original October 3 slot.",
    "How should you address unrelated guests in a group email?",
    "Use Bcc to hide addresses",
    "Put everyone in Cc",
    "Bcc keeps recipients from seeing the other guest addresses."
  ],
  [
    "Word",
    "Write a business letter",
    "Invite a local employer to host a table at the fair.",
    "event.txt",
    "Start a blank Word document. Use a readable 11–12 point font, left alignment and paragraph spacing instead of repeated blank lines.|Add a company heading, date, recipient and greeting. Open with the invitation and explain how the employer benefits.|Include the location, time, RSVP deadline and contact. Close with a specific action and signature.|Review spelling and inspect print preview. Save the finished Alex letter for the PDF. In Part B reuse the letter as the template and add a role sentence.",
    "Submit one DOCX containing a reusable template, three personalized letters and a risk note. Export the finished Alex letter as a one-page PDF and attach it with the DOCX.",
    "What belongs in the opening sentence?",
    "The invitation and its purpose",
    "A history of the company",
    "Busy readers need to know why you are writing."
  ],
  [
    "Word",
    "Design a staff guide",
    "Make a guide a volunteer can scan five minutes before a shift.",
    "event.txt",
    "Apply the Title style to the document title. Use Heading 1 for Setup, Check-in and Closing. Styles tell screen readers how sections are organized.|Turn setup duties into a numbered list. Use bullets for supplies and clear verbs for check-in instructions.|Insert a two-column table with Time and Task headers and three milestones. Add a footer with page numbers.|Add a second page with a privacy checklist and an escalation contact. Check heading order and contrast, then review the PDF.",
    "Only Part B is graded. Submit the 110-visitor XLSX and the DOCX with a sponsor memo, email and meeting details. Keep the practice guide for yourself.",
    "How should you identify a new section?",
    "Apply a heading style",
    "Increase font size alone",
    "Heading styles support navigation as well as appearance."
  ],
  [
    "Word",
    "Personalize invitations",
    "Prepare three accurate invitations from one recipient list.",
    "guests.csv",
    "Use the career fair brief in Resources. In Word, adapt the Part A letter with placeholders for Name, Organization and Role. Match the CSV headers exactly.|With desktop Mailings, choose Start Mail Merge → Letters, select the CSV as an existing list and insert the matching merge fields. Preview each record.|Browser route: duplicate the template onto three new pages using page breaks. Replace each placeholder using one row per page. This models the same field mapping.|Check all three names against their organizations. Include the blank template and explain one risk of sending an unchecked merge.",
    "Submit one DOCX containing a reusable template, three personalized letters and a risk note. Export the finished Alex letter as a one-page PDF and attach it with the DOCX.",
    "What does one row in the guest list represent?",
    "One recipient",
    "One personalized field",
    "Each row is a record. Its columns provide the fields."
  ],
  [
    "Excel",
    "Build an event budget",
    "Find out whether the fair fits the $2,000 limit.",
    "costs.csv",
    "Open the CSV in Excel and save a workbook copy as XLSX to keep formulas and formatting. A cell address combines a column letter and row number.|Type Cost in E1. In E2 enter =C2*D2 to multiply quantity by rate. Fill down to E6 and inspect how the row references change.|Enter =SUM(E2:E6) in E7. Format rates and costs as currency. Bold the heading row and widen columns until every label fits.|Test a different lunch quantity. Confirm the total updates, then restore the original quantity. Write a one-sentence budget decision below the table.",
    "Submit two XLSX files together. Keep your original budget and decision in one. Set the forecast to 115 visitors and include a recommendation in the other.",
    "What should E3 contain?",
    "=C3*D3",
    "=C2*D2",
    "The reference moves to the lunch row when filled down."
  ],
  [
    "Excel",
    "Forecast attendance",
    "Maya expects 15 more visitors. Find the impact on lunch and map expenses.",
    "costs.csv",
    "Build the Cost column with =C2*D2 through E6. Record the original total as a value in H2. Enter 115 in H3 as your attendance assumption.|In C3 and C6 enter =$H$3. Dollar signs hold the reference fixed when you copy a formula.|In H4 calculate =SUM(E2:E6). In H5 calculate =H4-H2. Add labels in column G. Use AVERAGE and MAX below the cost column to summarize line items.|Test attendance of 100 and 115. Explain what the difference means for the $2,000 limit and suggest one adjustment.",
    "Submit two XLSX files together. Keep your original budget and decision in one. Set the forecast to 115 visitors and include a recommendation in the other.",
    "Which reference always points to H3 when copied?",
    "=$H$3",
    "=H3",
    "Both dollar signs lock the column and row."
  ],
  [
    "Midterm",
    "Handle a last-minute change",
    "A sponsor requests a fair for 110 people. The new spending limit is $2,100. Complete this practical independently.",
    "costs.csv",
    "Use the event brief in Resources. Update lunches and maps for the new headcount. Keep the remaining quantities unchanged.|Calculate line costs, total and remaining funds with formulas. Make the amounts and assumptions easy to identify.|Write a one-page sponsor memo in Word with the revised total, funding decision and one operational risk.|Draft an email requesting approval and a 20-minute follow-up meeting with a time zone and agenda. Include both in the memo file on a separate page.",
    "Only Part B is graded. Submit the 110-visitor XLSX and the DOCX with a sponsor memo, email and meeting details. Keep the practice guide for yourself.",
    "Which check catches a hard-coded total?",
    "Change a quantity and watch the total",
    "Bold the total",
    "A formula should recalculate. Restore the requested values afterward."
  ],
  [
    "Excel",
    "Choose a caterer",
    "Select a supplier for 100 lunches. Delivery costs $150 when excluded.",
    "vendors.csv",
    "In D1 type Delivered cost. In D2 enter =B2*100+IF(C2=\"Yes\",0,150) and fill down. IF selects a value based on a condition.|In F2 type a vendor name. In G2 enter =XLOOKUP(F2,A2:A4,D2:D4,\"Check name\") to return the matching delivered cost.|Try a misspelling, then restore the least expensive delivered option. Label both cells.|Write two sentences explaining the decision and why a lower unit price can be misleading.",
    "Submit two XLSX files together. Include the vendor lookup and recommendation in one, and the expense summary, chart and savings idea in the other.",
    "What does the IF function add for Park?",
    "$150",
    "$0",
    "Park excludes delivery."
  ],
  [
    "Excel",
    "Visualize spending",
    "Show management where the money goes and which expense deserves attention.",
    "costs.csv",
    "Calculate Cost in E2:E6 with quantity times rate. Select A1:E6 and insert a table with headers.|Insert a PivotTable on a new sheet. Put Category in Rows and Cost in Values. Check that it uses Sum. Alternatively use =SUMIF(A2:A6,\"Venue\",E2:E6) and repeat for Food and Outreach.|Select the three category labels and totals, excluding the grand total. Insert a bar chart with a descriptive title and currency labels.|Confirm the three bars add up to the original budget total. Add a short text summary giving the largest category and one savings idea.",
    "Submit two XLSX files together. Include the vendor lookup and recommendation in one, and the expense summary, chart and savings idea in the other.",
    "Why exclude the grand total from the chart?",
    "It combines the categories already shown",
    "It is always zero",
    "Plotting it as a fourth category counts the same costs twice."
  ],
  [
    "Access",
    "Connect guests and registrations",
    "Two guests share a name. How can the team keep their bookings separate? Use the practice tables below. No installation required.",
    null,
    "An Access table stores one kind of thing. A record is one row. A field is one column. Use text for names, numbers for counts and Date/Time for appointment dates.|A primary key uniquely identifies a record. GuestID distinguishes two people named Alex. A registration needs its own key because a guest can register more than once.|Registrations.GuestID is a foreign key. It points to Guests.GuestID. This one-to-many relationship lets us change a name once without rewriting every booking.|Select each guest below. Notice which registrations follow the ID. A rule called referential integrity can prevent a booking for a missing guest.",
    "After both parts, take the 16-question Week 6 quiz in Brightspace. No file upload, Access installation or virtual machine is required.",
    "Which field can repeat in Registrations?",
    "GuestID",
    "RegistrationID",
    "One guest can have multiple bookings, each with its own registration number."
  ],
  [
    "Access",
    "Query the guest list",
    "The check-in desk needs a list of confirmed guests. Explore how Access turns stored records into useful results.",
    null,
    "A select query reads records matching criteria. Join Guests and Registrations through GuestID to display names alongside session and status.|Select Confirmed below. Compare the results with All. A filter changes the results without deleting pending records.|Add a session criterion. AND requires both conditions to match. OR would include records meeting either condition. Count bookings separately from unique guests.|An Access form helps staff enter or edit one record at a time. A report arranges results for reading or printing. Base the check-in report on the filtered query and omit private fields.",
    "After both parts, take the 16-question Week 6 quiz in Brightspace. No file upload, Access installation or virtual machine is required.",
    "Which object should staff use to enter a new registration?",
    "A form",
    "A printed report",
    "A form supports data entry. Reports present results."
  ],
  [
    "PowerPoint",
    "Pitch the career fair",
    "Convince a sponsor to support the fair with a five-slide proposal.",
    "event.txt",
    "Start with a specific ask. Plan five slides covering the request, audience, event plan, budget and next step.|Use built-in layouts and unique slide titles. Use large text, strong contrast and generous space.|Show the $1,850 estimate against the $2,000 limit with a labeled visual. Add alt text explaining the comparison.|Add speaker notes with one supporting detail per slide. Run the slide show and check for clipping.",
    "Submit the five-slide PPTX with notes plus either a recording and transcript or a complete timed narration document. No camera is required.",
    "Which title communicates a conclusion?",
    "The fair leaves $150 in reserve",
    "Budget",
    "A conclusion helps the audience interpret the visual."
  ],
  [
    "PowerPoint",
    "Brief the sponsor",
    "Give a two-minute briefing that leads to a decision.",
    "event.txt",
    "Use the five slides from Part A. Check the goal, $1,850 cost and approval request.|Write a short script with a transition between each point. Describe chart values aloud so listeners can follow without seeing them.|Rehearse with a timer. Record your screen and voice using an available recorder, or prepare a timed written narration. No camera required.|Check audio or read through the transcript. End with who should act and by when.",
    "Submit the five-slide PPTX with notes plus either a recording and transcript or a complete timed narration document. No camera is required.",
    "What should the closing slide make clear?",
    "The next action and deadline",
    "Every detail from the talk",
    "A clear request makes a decision easier."
  ],
  [
    "Microsoft 365",
    "Hand off the project",
    "Prepare an editable proposal for review without exposing private information.",
    "event.txt",
    "Save a one-page proposal in OneDrive. Include the event goal, budget limit, date and owner. Open Share and inspect view and edit permissions.|Use a restricted link for an assigned reviewer only if arranged in Brightspace. Otherwise work solo and leave the file private.|Add a comment asking for a specific change. Respond as the reviewer if working solo. Revise the document and locate the previous version in version history.|Add a change log with the request, decision and revision. Explain why a sponsor might receive view access while a teammate needs edit access.",
    "Submit only the Part B final project in Brightspace. Include the DOCX with appendix and handoff note, budget XLSX and pitch PPTX. No public link or change log required.",
    "Which permission is appropriate for a sponsor who only reads the plan?",
    "View",
    "Edit",
    "Give people only the access their work requires."
  ],
  [
    "Portfolio",
    "Launch your own business",
    "Bring your workplace skills together for a fictional organization of your choice.",
    "event.txt",
    "Open the final project brief below. Choose a business, audience and one decision you need from a sponsor.|Build the budget first. Use its figures in the proposal and presentation.|Prepare the invitation and handoff note. Verify that dates, totals and requested actions agree.|Reopen every exported file before submitting the complete package.",
    "Submit only the Part B final project in Brightspace. Include the DOCX with appendix and handoff note, budget XLSX and pitch PPTX. No public link or change log required.",
    "What is the strongest final check?",
    "Compare the same numbers across files",
    "Use the same font everywhere",
    "A sponsor needs consistent figures to make a decision."
  ]
]
