// A worked example, a new problem, and a troubleshooting prompt for each module.
const examples = [
['OneDrive folders',[
['Choose a location','OneDrive / Windy City Events','Open your school drive before creating the team folder. A folder called Downloads on your computer only tells you where the browser saved a copy.'],
['Group related work','Briefs / Career-Fair-Brief-v1.txt','Create Briefs inside the team folder, open it and upload the brief. Keep Budgets and Presentations beside Briefs so a teammate can find them independently.'],
['Check access','Manage access / Only you','Open the file’s sharing details. Remove any practice link you created. Reopen the file from the cloud folder to confirm the team copy exists.']],
'Sort three files','Choose the correct destination for each file in the practice list.','If Budget.xlsx.txt appears, check whether the editor saved plain text. Changing the extension alone cannot convert the file.','Create a second version of the brief. Explain how a colleague can spot the newest version without opening either file.'],
['Outlook draft',[
['Write for the inbox','Subject    Choose a fair planning slot by Oct 1','Put the requested action and deadline in the subject so Jo can prioritize the request before opening it.'],
['Offer a real choice','Oct 3, 1 pm or Oct 4, 9 am Central','In the body, name the decision and both 30-minute options. Ask Maya and Jo to reply with one choice. Leave recipient fields blank during practice.'],
['Reserve the time','Oct 3    1:00–1:30 pm    Lake Hall','Use the first slot for the draft invitation. Add a time zone and list the two decisions you need to make, such as room setup and food orders.']],
'A scheduling conflict','Jo now has a conflict on October 3. Rebuild the invitation using the backup slot.','If an invitation appears an hour late, compare both calendar time zones before changing the start time.','Rewrite the request for a sponsor who only needs a summary after the meeting.'],
['Employer invitation',[
['Name the audience','Dear Alex,','Use a named contact when you have one. Match the greeting to the recipient block above it.'],
['Make an offer','Would North Studio host a table on October 18?','Lead with the invitation. In the next sentence, explain how a table lets the employer meet local job seekers. Add the location and hours in a separate paragraph.'],
['Give a reply path','Please email hello@example.org by October 10.','Close with one action, a channel and a deadline. Read the paragraph aloud to catch vague phrases such as “when you have time.”']],
'Repair a vague closing','The letter ends with “Get back to us soon.” Choose a specific deadline and response channel.','If a signature lands alone on page two, remove empty paragraphs and adjust paragraph spacing before reducing the font size.','Adapt the opening for a community organization that offers free résumé reviews.'],
['Staff guide',[
['Choose the title style','Fair day volunteer guide','Select the document name and apply Title from the Styles menu. Keep it separate from the shift instructions.'],
['Make a section','Check-in','Select the section name and apply Heading 1. Check whether it appears at the same level as Setup and Closing in the navigation pane.'],
['Show the sequence','1. Confirm the name privately.  2. Offer a map.','Use automatic numbering for actions that must happen in order. Insert a step between them and see whether the following number updates.']],
'Format the guide','Match each line to its job in the document.','If a section disappears from navigation, check its style. Bold and large text can still be an ordinary paragraph.','Insert a safety briefing before check-in and confirm that the outline still makes sense.'],
['Invitation preview',[
['Select one record','Row 2    Alex / North Studio / Designer','Open the recipient list. The first row supplies field names. Read across the next row to keep all three values together.'],
['Map each field','Dear «Name», please represent «Organization».','Insert fields where text should change. Leave the venue and date as ordinary text because every guest sees the same information.'],
['Preview the next record','Dear Sam, please represent Lake Foods.','Advance one record or substitute the next row by hand. Verify that the organization changes with the greeting. Include the role in the next sentence.']],
'Fix a mixed invitation','Sam received a draft addressed to Park Labs. Reconstruct Sam’s record from the guest list.','If every letter says Alex, inspect the greeting for typed text where the Name field should be.','Write a fallback greeting for a fourth recipient who has no contact name.'],
['Excel worksheet',[
['Multiply two cells','E2    =C2*D2    $800','Select E2 and type an equals sign. Select C2, type an asterisk, select D2 and press Enter. The cell shows the amount. The formula bar shows how Excel calculated it.'],
['Copy down a column','E3    =C3*D3    $700','Drag the small square at the lower right of E2 through E6. Click E3. Both references moved one row because each cost uses its own quantity and rate.'],
['Include every item','E7    =SUM(E2:E6)    $1,850','The colon includes both ends of the range. Stop at E6 so the total never includes itself. Increase the room rate by $10 and verify that E7 increases by $10.']],
'Calculate the total','Enter the line formula and the total. Then test a larger lunch order.','A total of $1,750 skips the $100 maps or posters. Inspect the highlighted range and confirm all five rows contain numbers.','At $7 per lunch, how many extra lunches can you buy with $150? Keep the map count fixed.'],
['Attendance assumptions',[
['Keep a baseline','H2    Original cost    $1,850','Copy the original total and paste values into H2. A link to the changing total would erase the baseline you need for comparison.'],
['Use a fixed reference','C3 and C6    =$H$3','Enter 115 in H3. Type the reference in C3 and copy only to C6. Each dollar sign locks part of the address. The room, posters and tables stay unchanged.'],
['Explain the change','H5    =H4-H2    $120','Sum E2 through E6 in H4. Each additional visitor needs a $7 lunch and a $1 map. Fifteen visitors add $120, leaving $30 under the limit.']],
'Test a new headcount','Link both variable quantities to one input. Find the first whole headcount that exceeds $2,000.','If the change stays at zero, check whether H2 still points to H4. Paste the original amount as a value.','Compare the average line cost and maximum line cost at 100 and 115 guests. Explain which item becomes largest.'],
['Rehearsal budget',[
['Read the revised request','Practice only    90 guests / $1,900 limit','Use this smaller rehearsal before the independent practical. Mark the two expenses that depend on attendance and leave the fixed costs alone.'],
['Check the difference','10 fewer guests × $8 = $80 less','Compare the change against the original $1,850 total. Calculate the new cost, then subtract it from the rehearsal limit.'],
['Write a decision','The $1,770 plan leaves $130 for unexpected costs.','State the decision first. Mention one risk, such as a late registration, and give the sponsor a specific next step. Use the separate midterm figures for your submission.']],
'Rehearse a budget revision','Practice with 90 visitors. Use the separate instructions below for the graded practical.','If the change is only $70, inspect the map quantity. Every visitor needs both items.','Draft a subject line that distinguishes the rehearsal from the actual approval request.'],
['Catering comparison',[
['Interpret the offer','Park    $6 per lunch    Delivery excluded','The third column tells you whether the quote includes delivery. Read “No” as a signal to add a single fee after multiplying price by quantity.'],
['Apply the delivery rule','D3    =B3*100+IF(C3="Yes",0,150)','The test compares C3 to the text Yes. The first result adds nothing. The second adds $150 once for the order. Park costs $750 at 100 lunches.'],
['Look up the result','F2    Lake        G2    $700','Search A2 through A4 for the name in F2. Return the corresponding cost from D2 through D4. Both ranges must start and end on matching rows.']],
'Compare delivered prices','Choose a supplier and change the lunch count. See when the cheapest supplier changes.','If a lookup returns the unit price, inspect the return range. Column D includes delivery while column B holds the price of one lunch.','At what quantity do Lake and Park cost the same? Explain why the $150 fee matters less for a larger order.'],
['Spending summary',[
['Group by category','Rows    Category        Values    Sum of Cost','Select the five data rows and header. Put Category in Rows and Cost in Values. A count shows how many expenses you entered, while a sum shows dollars spent.'],
['Reconcile the groups','Venue $950    Food $700    Outreach $200','Room rental and tables both belong to Venue. Add the three category totals and compare the sum to $1,850 before making the chart.'],
['Label the chart','Venue accounts for $950 of $1,850','Select the three groups without the grand total. Insert a bar chart and label the amounts in dollars. A descriptive title tells a sponsor where to look first.']],
'A chart for the sponsor','Calculate the venue subtotal and adjust the table rental rate. Watch which bar changes.','If the bar labeled Grand Total dominates, remove the total row from the chart source and leave it in the worksheet.','How much would a $5 discount per table save? Compare the new venue total with food.'],
['Access relationships',[
['Identify the person','Guests    21 / Alex / North Studio','A name can repeat. Look up the organization first, then use the unique GuestID for all related records.'],
['Follow the foreign key','Registrations    101 / 21 / Design','The first number identifies the booking. The second points back to guest 21. Select that guest in the registration desk below.'],
['Check the second booking','Registrations    103 / 21 / Food','The two rows describe different bookings for the same person. Changing the organization once in Guests keeps both results consistent.']],
'Trace the booking','Find the Alex from Lake Foods. Match that guest to the correct booking and status.','If you see three bookings for Alex, the name combined two people. Filter by GuestID instead.','Predict what happens if staff try to add a registration for an unknown guest while referential integrity is active.'],
['Access select query',[
['Start with all rows','All sessions    4 bookings','Read the registration numbers before applying criteria. Keep the original count so you can verify that clearing the filter restores every row.'],
['Filter by status','Confirmed    101 and 103','Use the Status menu below. Two bookings remain. Both point to guest 21, so they represent one person.'],
['Narrow the result','Confirmed AND Design    101','Choose Design while keeping Confirmed. A row must now pass both tests. A report based on this result can omit organizations or contact details.']],
'Prepare the door list','Use the desk filters to find the pending Food booking. Identify the guest and the registration.','If both pending rows appear, check whether the session filter still says All.','Predict which IDs match Pending OR Food. Count a row only once if it meets both conditions.'],
['Sponsor slide',[
['Give the slide a point','The fair leaves $150 in reserve','Choose a title and content layout. Replace the generic title “Budget” with a sentence that names the result.'],
['Show the comparison','$1,850 planned out of $2,000','Use a labeled bar or simple chart. Keep the same scale for both amounts and place the unit beside the numbers.'],
['Describe the meaning','Alt text    The plan is $150 below the limit.','Use the visual’s alt text field to communicate the takeaway. In the notes, explain what the reserve could pay for.']],
'Repair the budget slide','Build a slide that gives the sponsor a decision and an accessible comparison.','If only a color distinguishes the amounts, add labels so a reader can interpret a grayscale printout.','Rewrite the headline for a version where room rental increases by $100.'],
['Two-minute briefing',[
['Open with the request','0:00–0:20    Request approval','Tell the sponsor what decision you need and whom the fair serves. Start the timer as you speak the first word.'],
['Explain the evidence','0:20–1:40    Explain the plan and cost','Name the location and attendance target. Read the budget comparison aloud and explain one risk. Leave a short pause after the numbers.'],
['Close with an action','1:40–2:00    Ask for a reply','Give a deadline and contact method. Replay the last 20 seconds without watching the slides to check that the action makes sense on its own.']],
'Plan your rehearsal','Allocate exactly 120 seconds across the opening, evidence and close.','If the talk runs long, remove a secondary example before speeding up the narration.','Write an alternative closing for a sponsor who wants more information before approving funds.'],
['Document review',[
['Limit access','Maya    Can edit','Open sharing settings and identify the person responsible for revisions. For solo practice, leave sharing off and write the intended permission in your note.'],
['Ask a specific question','Comment    Can staff enter Lake Hall at 9 am?','Select the arrival sentence and attach a question to that text. Answer from the brief and revise the sentence before resolving the comment.'],
['Record the change','Version 2    Added the 9 am staff arrival time','Compare the two versions. Note the owner, request and decision in your change log. Leave earlier versions available for review.']],
'Assign permissions','Decide who can change the draft, who only needs to read and who needs no access.','If a reviewer cannot comment, check which account they used and inspect the sharing settings before widening access.','Draft a handoff message that explains how to find the approved copy and who handles changes.'],
['Portfolio review',[
['Locate the source','Workbook    Total expenses $1,850','Use this sample to rehearse the review. Start with the formula result in the workbook and identify any figures that depend on it.'],
['Find the mismatch','Proposal $1,850    Slide $1,805','Compare each copied amount digit by digit. The slide reverses two digits. Check whether a reserve figure or narration also needs correction.'],
['Verify the package','Proposal.docx    Budget.xlsx    Pitch.pptx','Download the final versions and reopen each one. Confirm the appendix contains the email, invitation and handoff note. Verify the Brightspace receipt after submission.']],
'Audit the figures','The sample workbook shows $1,850 against $2,000. Correct the pitch and reserve before handoff.','If an older total reappears, confirm you attached the current file and check the date on the downloaded copy.','Ask a reader to identify the decision and deadline using only your final slide.']
]
