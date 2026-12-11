# COMP 018 • DATABASE ADMINISTRATION — ACTIVITY 6
# Database Backup, Restoration, and Recovery

- **Course:** COMP 018 – Database Administration
- **Activity Type:** Group Activity
- **Database Platform:** PostgreSQL
- **Core Skill:** Backup, restoration, and recovery

## Activity Overview
Your group will work with the PostgreSQL databases of the projects it set up in Activity 4, which are the Activity 3 projects of all the other groups, found through the class Google Sheets tracker. For each project, you will create a backup, restore it into a separate test database or isolated environment, verify the restored data and objects, and simulate a small recovery incident using disposable test data. All destructive operations must be performed only in the designated test environment.

## I. Learning Objectives
1. Explain why database backups and restoration tests are essential to database administration.
2. Choose an appropriate logical backup and restore method for a PostgreSQL database.
3. Create and securely store a backup using PostgreSQL tools.
4. Restore a backup into a separate test database and verify its completeness.
5. Simulate a controlled data-loss incident and recover the affected data from a backup.
6. Document recovery steps, evidence, limitations, and recommendations.
7. Account for the roles and privileges from Activity 4 when planning and verifying a restore.
8. Keep the work in the group's own repository, record its status in the class Google Sheets tracker, and submit a PDF progress document.

## II. General Instructions
- Use only a local or instructor-approved test environment. Never simulate data loss on a production database or another group's only copy.
- Before any destructive test, confirm that a verified backup exists and that the target is the disposable test database.
- Do not include real credentials or secrets in scripts, screenshots, reports, the repository, the tracker, or the PDF.
- Use an account from the Activity 4 access-control plan that suits backup and restore tasks, not the application runtime account. If no suitable role exists, document the need and create a dedicated backup role in your own local setup without granting broader privileges than necessary.
- Keep your work in your group's own repository (for example, `db-backup-recovery/` with one subfolder per project). Do not commit backup files that contain data; commit scripts and notes only.

## III. Activity Tasks

### Part A – Backup Planning
Prepare a short backup plan before running commands, including:
- Which database and objects need to be backed up.
- The selected backup method and why it is appropriate (for this classroom activity, use a logical backup with `pg_dump` and restore it with `pg_restore` using the custom archive format `-Fc`).
- Where the backup file will be stored and which Activity 4 roles or accounts should have access to it.
- How the group will verify that the backup is usable.
- A proposed backup schedule and retention approach for a real deployment.
- A simple recovery objective: **Recovery Point Objective (RPO)** (acceptable data loss) and **Recovery Time Objective (RTO)** (how quickly the service should be restored).
- How the Activity 4 roles, memberships, and privileges will be recreated after a restore, because roles are cluster-wide and are not contained in a single-database dump.

### Part B – Create and Inspect a Backup
Template command:
`pg_dump -U <username> -h localhost -p 5432 -Fc -d <database_name> -f <database_name>_activity6.dump`
Record the command used, backup file name, file size, checksum (e.g., from `sha256sum`), date/time, and any errors. Do not place a password directly in the command or commit the dump file to any repository.
Inspect archive contents:
`pg_restore --list <database_name>_activity6.dump`
Explain what the listing indicates and why a backup file existing on disk is not, by itself, proof of successful recovery.

### Part C – Restore to a Separate Test Database
Create a new, empty test database with a distinct name and restore into it:
`createdb -U <admin_username> -h localhost -p 5432 <restore_test_database>`
`pg_restore -U <admin_username> -h localhost -p 5432 -d <restore_test_database> <database_name>_activity6.dump`
Do not blindly add options that suppress errors; investigate and explain any warnings or failures.
After restoration, verify at least:
- Expected tables and important database objects exist.
- Expected sample records are present in selected tables.
- Primary keys, foreign keys, and other important constraints are present.
- The Activity 4 roles, memberships, and privileges are in place or recreated from Activity 4 scripts, and one permitted and one denied operation behave as expected.
- A representative `SELECT` query returns expected results.
- The application can connect to the restored database if feasible.
- Any limitations, missing objects, or permission differences are documented.

### Part D – Controlled Recovery Simulation
Using only the restored test database, select or create clearly identified disposable test records, record the original state, simulate a simple incident (such as deleting that test record), recover by restoring the backup into a fresh recovery database or via a carefully planned table-level recovery procedure, and compare the recovered state with the recorded expected state.
- Describe the simulated incident and its intended scope.
- Show the state before the incident and after the simulated loss.
- Explain the recovery method and why it was selected.
- Verify whether the expected record or data was recovered.
- Identify what would be different if the incident occurred after the most recent backup.

### Part E – Recovery Evaluation and Report
Submit a report for each project explaining backup/restore process, verification results, recovery simulation, and whether the backup method and frequency would suffice for a real system with different data-loss and downtime requirements.

### Part F – Repository, Tracker, and Progress Documentation
- **Step 1 – Own repository:** `db-backup-recovery/` folder with one subfolder per project; do not commit backup files containing data or secrets.
- **Step 2 – Google Sheets tracker:** `Activity 6 Log` tab (`Project`, `Database and backup file`, `Backup method`, `Restore test result`, `Access control after restore`, `Recovery simulation result`, `Proposed RPO and RTO`, `Evidence folder link`, `Feedback sent to owners`, `PDF progress document`, `Last updated`).
- **Step 3 – PDF progress documentation:** Cover and links, Projects covered, Backup plan, Backup creation and inspection, Restoration and verification, Access control after restore, Recovery simulation, Evaluation and recommendations, Limitations and errors, Feedback to owners, AI usage declaration.

## IV. Required Deliverables & V. Assessment Rubric (100 Points)
- Backup plan, RPO/RTO, and retention rationale: 15
- Backup creation and archive inspection: 20
- Restoration to a separate test database: 20
- Verification of objects, data integrity, and access control: 15
- Controlled recovery simulation and evaluation: 15
- Evidence and AI validation: 5
- Own repository, tracker update, and PDF progress documentation: 10
A backup that was never restored should not receive full credit.
