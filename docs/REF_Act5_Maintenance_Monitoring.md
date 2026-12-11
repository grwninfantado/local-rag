# COMP 018 • DATABASE ADMINISTRATION — ACTIVITY 5
# Database Maintenance and Monitoring

- **Course:** COMP 018 – Database Administration
- **Activity Type:** Group Activity
- **Database Platform:** PostgreSQL
- **Core Skill:** Monitoring, maintenance, and performance analysis

## Activity Overview
Your group will monitor and maintain the PostgreSQL databases of the projects it set up in Activity 4, which are the Activity 3 projects of all the other groups, found through the class Google Sheets tracker. Each database should reflect the application setup from Activity 3 and the access-control configuration from Activity 4. For each project, your task is to assess its condition, inspect database activity and available logs, perform appropriate routine maintenance, and evaluate the performance of a selected query.

## I. Learning Objectives
1. Inspect PostgreSQL database status, connections, sessions, and activity.
2. Examine available logs and identify potential errors or warning signs.
3. Perform appropriate routine maintenance operations and explain their purpose.
4. Analyze a query execution plan and identify possible performance concerns.
5. Relate monitoring and maintenance findings to the roles, accounts, and privileges set up in Activity 4.
6. Document observations, maintenance actions, test results, and recommendations.
7. Keep the work in the group's own repository, record its status in the class Google Sheets tracker, and submit a PDF progress document.

## II. General Instructions
- Continue using the other groups' projects cloned and set up in Activities 3 and 4, together with the access-control configuration from Activity 4.
- Use a local or instructor-approved test environment. Do not run potentially disruptive commands on production systems.
- Use an authorized database account from the Activity 4 access-control plan (for example, a read-only or auditor account for inspection). Do not bypass the privileges established in Activity 4.
- Capture screenshots or command output as evidence and explain what each result means.
- Never include real passwords, API keys, or other secrets.
- Keep your work in your group's own repository (for example, `db-maintenance/` with one subfolder per project).

## III. Activity Tasks

### Part A – Database Health and Activity Inspection
Inspect and document:
- PostgreSQL version and the name of the database being examined (`SELECT version();`, `SELECT current_database();`).
- Database size (`SELECT pg_size_pretty(pg_database_size(current_database()));`) and the number of tables or other relevant objects.
- Current sessions and connections (`pg_stat_database`, `pg_stat_activity`), including active or idle sessions where visible.
- Currently running queries and their duration, where permissions allow.
- Available evidence of failed connections, errors, or unusual behavior.
- The Activity 4 roles and login accounts present in the database, confirming that they still match the access-control plan.
- The account used for each check and the application role it serves.

Note: Monitoring views may show limited information depending on the account's privileges. Record permission limitations rather than attempting to bypass them.

### Part B – Logs and Issue Identification
Inspect the PostgreSQL logs available in your configured environment. Look for:
- Failed login or connection attempts.
- SQL errors or application-generated database errors.
- Long-running queries or signs of blocked activity, if logged or observable.
- Warnings or repeated errors that may affect reliability.
- Permission-denied errors that may come from the Activity 4 restrictions, and whether they are expected or show a missing privilege.

For each finding, record evidence, plausible explanation, impact if left unresolved, and recommended next step. If no relevant issue appears in the available logs, state what you checked and what limitations applied.

### Part C – Routine Maintenance
Before running a command, explain its purpose and confirm that it is appropriate for the environment:
- Review table and index objects and identify whether statistics or maintenance may be needed.
- Run `ANALYZE` on an appropriate table or the database to refresh planner statistics (`ANALYZE;`).
- Run `VACUUM` on an appropriate table (`VACUUM (VERBOSE, ANALYZE) public.example_table;`), or explain and demonstrate the suitable VACUUM approach.
- Confirm that the operation completed and document the result.

Important rules: Run `VACUUM` as a standalone command, not inside a transaction block. Do not use `VACUUM FULL` for this activity unless your instructor explicitly approves it (it requires an exclusive lock and additional disk space). Use an account whose privileges allow the operation; do not switch to a superuser merely to make a command work. If Activity 4 privileges do not allow maintenance, record the limitation and recommend a suitable maintenance role instead.

### Part D – Query Performance Analysis
Select one meaningful `SELECT` query used by the application (ideally run by a documented application role). Capture its execution plan using `EXPLAIN` first, and optionally `EXPLAIN (ANALYZE, BUFFERS)` for a safe `SELECT` query in the test environment.
Discuss:
- Scan type (e.g., sequential scan or index scan)
- Estimated versus actual rows (if `EXPLAIN ANALYZE` was used)
- Execution time where available
- Whether an index or query rewrite may help (justify any proposed change and consider the write/storage cost of indexes)

### Part E – Findings and Maintenance Report
Include environment/database/accounts used, health and activity checks with evidence, log findings, maintenance commands run and outcomes, query plan and interpretation, limitations encountered, and prioritized recommendations (`Immediate action`, `Follow-up action`, `No action required`).

### Part F – Repository, Tracker, and Progress Documentation
- **Step 1 – Own repository:** `db-maintenance/` with one subfolder per project.
- **Step 2 – Google Sheets tracker:** `Activity 5 Log` tab (`Project`, `Database inspected`, `Account and role used`, `Health check result`, `Maintenance performed`, `Query analyzed`, `Recommendation priority`, `Evidence folder link`, `Feedback sent to owners`, `PDF progress document`, `Last updated`).
- **Step 3 – PDF progress documentation:** Cover and links, Projects monitored, Health and activity evidence, Log findings, Maintenance performed, Query performance analysis, Recommendations, Limitations and permissions, Feedback to owners, AI usage declaration.

## IV. Required Deliverables & V. Assessment Rubric (100 Points)
- Database health and activity inspection: 20
- Log review and issue interpretation: 15
- Appropriate maintenance operations and explanation: 20
- Query execution-plan analysis and recommendations: 20
- Evidence, PDF progress documentation, and actionable recommendations: 15
- Own repository, tracker update, and version control practices: 5
- AI transparency and validation: 5
