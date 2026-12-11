# COMP 018 – MIDTERM ASSESSMENT
# Integrated Database Administration Challenge: Review, Design, Investigate, Troubleshoot, and Defend

- **Course:** COMP 018 – Database Administration
- **Assessment Type:** Group-based integrated practical challenge
- **Database Platform:** PostgreSQL
- **Total Score:** 100 points
- **Project Basis:** The class's projects from Activities 3 to 6, found in the tracker
- **Format:** Flaw review, incident design, investigation, PDF report, and technical defense

## Assessment Overview
This midterm assessment evaluates how well each group can apply database administration principles to realistic incidents. Instead of repeating the previous activities, the class uses its own work: each group reviews another group's submission, designs incidents from the flaws it finds, and then investigates the incidents that another group designed for its own project.

Every group therefore plays two roles. As the **designer group**, it reviews one other project, records that project's flaws, and designs five incident scenarios. As the **owner group**, it investigates and troubleshoots the five incidents designed for its own project. The pairing is one designer group per project: every project receives exactly one set of incidents, every group designs exactly one set, and no group reviews its own project.

The midterm builds on the system proposal from Activity 2, the repositories, testing logs, and user roles documentation from Activity 3, the access-control plans from Activity 4, the monitoring and maintenance records from Activity 5, and the backup and recovery procedures from Activity 6. All results are recorded in the class Google Sheets tracker, kept in the group's own repository, and summarized in a PDF report.

## I. Learning Outcomes
1. Explain the responsibilities of a database administrator and distinguish them from application-development responsibilities.
2. Evaluate another group's submission and identify evidence-based flaws in its setup, schema, access control, maintenance, and recoverability.
3. Design safe, realistic, and solvable incident scenarios from verified flaws.
4. Use database activity, logs, query plans, roles and privileges, and backups to investigate an incident.
5. Plan a troubleshooting approach, apply a proportionate corrective action, and verify that it worked.
6. Communicate findings, decisions, limitations, and preventive recommendations professionally.
7. Keep the work in the group's own repository, record it in the class Google Sheets tracker, and submit a PDF report.

## II. How the Midterm Works
The pairing is published by the instructor in the Midterm Assignments tab of the tracker:
1. **Flaw review (Designer):** Review the assigned project and record its flaws (Part A) -> Flaw Register entries.
2. **Incident design (Designer):** Design five incident scenarios from the flaws and submit the private pack to the instructor (Part B) -> Incident design sheets, fault and reset scripts, answer key.
3. **Approval and release (Instructor):** Check safety, solvability, coverage, and balance; then release the briefs and fault scripts to the owner group -> Incident Register entries.
4. **Investigation (Owner):** Investigate and troubleshoot the five incidents on a disposable copy (Parts C and D) -> Evidence log, plans, fixes, verification.
5. **Review and defense (Both):** Designer reviews the owner's results, then both roles are defended (Parts E and F) -> Designer review, defense.
6. **Wrap-up (Both):** Publish answer keys and scripts after the defense and finish the PDF report (Part G) -> PDF report, tracker rows.

## III. Required Tasks and Deliverables

### Part A – Flaw Review (Designer Group)
Review the project assigned to your group and record its flaws in the Flaw Register tab of the tracker using Activity 3 testing results/feedback, README, database documentation, user roles documentation, and observations from Activity 4 to 6 work.
- Record each flaw with an ID, affected area and activity, description, evidence (command output, screenshot, or log), severity, and recommended fix.
- Cover likely areas: setup and documentation gaps, schema or constraint differences from approved design, excessive privileges or roles not matching user roles documentation, missing indexes or stale statistics, and backup or recovery weaknesses.
- Flaws must be real and reproducible on your own local copy (do not invent problems; if fewer than five real flaws exist, record realistic weaknesses and label them as risks).
- Send the flaws to the owning group as feedback; do not modify the owner's repository or original database.

### Part B – Incident Scenario Design (Designer Group)
Design exactly five incident scenarios for the assigned project, each based on a flaw or risk from the Flaw Register:
- Each scenario links to a flaw ID so that it is traceable to real evidence.
- Must include at least: one privilege problem (Activity 4), one missing or incorrect object or configuration or connection problem (Activities 3 to 5), one performance or maintenance problem (Activity 5), and one backup or recovery problem (Activity 6). The fifth scenario is a free choice.
- Safe: runs only on a disposable copy of the project's database, never on the owner's original, and can be undone with a reset script.
- Solvable from available evidence and baseline documentation.
- Difficulty balanced: two easy, two medium, one hard, with estimated investigation time.
- Test every fault script and reset script on your own disposable copy before submitting.

Design sheet elements:
- `Incident ID and flaw ID` (Public, e.g., `G03-INC1`)
- `Variant and activity area` (Public)
- `Incident brief` — Symptoms only, as users or staff would report them; do not reveal cause (Public)
- `Evidence available` — Logs, outputs, or database state investigators can inspect (Public)
- `Difficulty and time` — Easy, medium, or hard, with estimated investigation time (Public)
- `Fault and reset scripts` (Private)
- `Expected root cause` (Private)
- `Expected corrective action` (Private)
- `Expected verification` (Private)

### Part C – Incident Investigation (Owner Group)
Investigate each of the five incidents released for your project following a disciplined troubleshooting process:
Do not immediately restart services, grant broad privileges, delete objects, or restore over the original database. Apply fault scripts only to a disposable copy, such as a restore-test database like the one from Activity 6.
1. **Observe:** Record the symptoms and the exact incident brief.
2. **Verify:** Inspect database status, objects, roles and grants, available logs, relevant queries, or backup artifacts as appropriate.
3. **Hypothesize:** List the likely causes and connect each one to evidence.
4. **Test:** Run safe, targeted checks that help distinguish between the causes.
5. **Act:** Apply the smallest justified corrective action on the disposable copy.
6. **Verify again:** Repeat the relevant checks and confirm that the result was achieved without creating a new problem.
7. **Document:** Record commands, evidence, changes, outcomes, and remaining limitations.
8. **Prevent:** Recommend monitoring, access-control, maintenance, documentation, or backup improvements.

Use your own documentation from Activities 3 to 6 as the baseline, and list every deviation between the baseline and the current state. Use the account from your Activity 4 plan that fits each task, and do not switch to a superuser merely to make a fix work. Separate confirmed facts from assumptions, and identify the responsible area (DBA, application developer, system administrator, or network support) where appropriate.

### Part D – Troubleshooting Plan and Corrective Action (Owner Group)
- Before acting on each incident, write a short troubleshooting plan: ordered checks, hypotheses, evidence expected, risks, and rollback or recovery option.
- State the best-supported root cause for each incident and show how the evidence supports it. Identify at least one alternative explanation and how it was ruled out.
- Implement the smallest justified corrective action on the disposable copy and record commands or steps used.
- Verify each fix, including that data integrity, application behavior, and documented user roles and Activity 4 privileges remain appropriate.
- Provide at least one preventive recommendation per incident and at least three practical recommendations overall.
- Identify any incident that remains unresolved or needs escalation, and explain why the evidence did not justify a riskier change.

### Part E – Designer Review (Designer Group)
After the owner group submits results, compare them with your answer key and post a short designer review: whether each incident was solved as intended, solved by a different valid cause, or not solved; note unclear/too easy/too hard/unsolvable scenarios; record additional flaws noticed; publish answer key and scripts after defense.

### Part F – Technical Defense
Each group presents and defends its work in both roles (designer and owner). The instructor may ask any member to explain a command, interpret a query plan or log entry, justify a privilege, describe a recovery step, or explain how a fix was verified. Reading a prepared report is not sufficient.

### Part G – Repository, Tracker, and Progress Documentation
- **Step 1 – Own repository:** Create `midterm/` folder with two subfolders: one for designer work and one for owner investigation. Do not commit passwords, secrets, backup files containing data, or the private answer key before defense.
- **Step 2 – Google Sheets tracker:** `Flaw Register` tab (`Flaw ID and project`, `Reported by`, `Area and activity`, `Description and evidence`, `Severity`, `Owner status`) and `Incident Register` tab (`Incident ID and flaw ID`, `Project and designer group`, `Variant and activity area`, `Incident brief and difficulty`, `Status`, `Owner's root cause and result`, `Report link`).
- **Step 3 – PDF report:** Executive summary and links, Flaw review, Incident designs, Investigation per incident, Troubleshooting plans and fixes, Verification, Prevention and escalation, Designer review, Feedback to owners, Contribution record, AI usage declaration. Do not submit real passwords, access tokens, or other secrets.

## IV. Required Submission & V. Assessment Rubric (100 Points)
- Flaw identification (designer): 10
- Incident scenario design (designer): 15
- Evidence collection and baseline comparison (owner): 10
- Root-cause reasoning (owner): 15
- Troubleshooting plan, corrective action, and verification (owner): 20
- Prevention and DBA judgment: 5
- Report, repository, and tracker: 10
- Technical defense and individual understanding: 10
- AI transparency and validation: 5

## Important Assessment Principle
The goal is not to fix an issue as quickly as possible at any cost. A strong DBA response is evidence-based, proportionate, secure, recoverable, verified, and documented. A strong incident designer finds real flaws and builds fair, safe scenarios. Groups receive credit for sound reasoning and safe escalation when the evidence does not justify a risky change.
