# COMP 018 • DATABASE ADMINISTRATION — ACTIVITY 4
# Database Users, Roles, Privileges, and Access Control

- **Course:** COMP 018 – Database Administration
- **Activity Type:** Group Activity
- **Database Platform:** PostgreSQL
- **Core Skill:** Role and privilege management

## Activity Overview
Each group will set up the Activity 3 applications of all the other groups, which it finds through the class Google Sheets tracker. For each project, they must set up its PostgreSQL database, identify the different database access requirements, create appropriate database roles and login accounts, assign privileges, and test whether access restrictions work as intended.

The main principle is **least privilege**: every database account should receive only the permissions necessary for its intended responsibilities. Students must not use a PostgreSQL superuser or a single unrestricted account for ordinary application access.

## I. Learning Objectives
1. Configure PostgreSQL databases for existing applications.
2. Differentiate database login roles, group roles, and administrative accounts.
3. Create database users and assign them to appropriate group roles.
4. Apply `GRANT` and `REVOKE` commands to manage database privileges.
5. Restrict access to databases, schemas, tables, sequences, and other required objects.
6. Test permitted and denied operations using different database accounts.
7. Document the database access-control structure and justify its security decisions.
8. Record the work in a PDF progress document and share the group's results through its own repository and the class Google Sheets tracker.

## II. Activity Instructions

### Part A – Database Setup and Assessment
Use the Activity 3 projects of all the other groups, as listed in the Google Sheets tracker (not your own project). Do not modify any owning group's repository; keep your own work in your group's repository.
1. Open the Google Sheets tracker and clone the repository of every other group, then review each project's README, PDF progress documentation, user roles documentation, and database documentation.
2. Set up each application and its own PostgreSQL database using the documented procedures, keeping the databases separate.
3. Identify the database name, schemas, tables, sequences, views, and other database objects used by each application.
4. Review each application's database operations and its user roles documentation (from Activity 3) to determine which users or system components need access.
5. Prepare a database access-control plan for each project before creating users and assigning privileges.

### Part B – Identify Users, Group Roles, and Privileges
Example database roles:
- **Database administrator:** Provision and maintain the database environment (administrative privileges appropriate to the task).
- **Application runtime:** Perform normal application operations (required `SELECT`, `INSERT`, `UPDATE`, and `DELETE` permissions).
- **Read-only user:** View records for reporting or inspection (`SELECT` on approved tables or views).
- **Data entry user:** Add new records and view relevant data (`INSERT` and `SELECT` on approved tables).
- **Auditor:** Inspect records without modifying them (read-only access to approved data).

### Part C – Create Database Roles and Login Accounts
Your implementation must include:
- **Group roles** – roles representing common sets of database privileges, generally created with `NOLOGIN`.
- **Login roles** – individual database accounts that can authenticate to PostgreSQL.
- **Role membership** – assign login roles to appropriate group roles.
- **Database access** – grant only the necessary database-level permissions (`GRANT CONNECT ON DATABASE ...`).
- **Schema access** – grant the required schema privileges (`GRANT USAGE ON SCHEMA public ...`).
- **Object-level access** – configure table, sequence, view, and other necessary privileges.

Important PostgreSQL rules:
- PostgreSQL roles are cluster-wide, while database and schema privileges are scoped to their respective resources.
- `CONNECT` does not grant access to tables.
- `USAGE` on a schema does not automatically grant access to its tables.
- Table privileges do not automatically grant privileges on sequences used by operations such as inserts with generated identifiers.
- Privileges on existing objects do not automatically cover every future object. Review default privileges when necessary.
- Do not grant `SUPERUSER`, `CREATEDB`, `CREATEROLE`, or other elevated attributes unless specifically justified for an administrative account.
- Never commit actual passwords to any repository, tracker sheet, or PDF document. Use secure, local configuration for credentials.

### Part D – Implement the Principle of Least Privilege
Your group must ensure that:
1. The application does not use a PostgreSQL superuser account for normal operations.
2. Application accounts cannot access unrelated application databases merely because they were given broad privileges.
3. Users cannot modify tables or records outside their assigned responsibilities.
4. Read-only accounts cannot insert, update, or delete records.
5. Accounts do not receive unnecessary database creation or role-management privileges.
6. Publicly available privileges and inherited role memberships are reviewed and restricted where appropriate.

### Part E – Test and Verify Access Control
Test each login account in every project database using `psql` or an appropriate database administration tool:
- Application runtime reads an authorized table -> Allowed
- Application runtime inserts an authorized record -> Allowed, if required
- Read-only user retrieves approved records -> Allowed
- Read-only user updates a record -> Denied
- Ordinary application user creates a new database -> Denied
- User accesses an unrelated database without permission -> Denied, subject to other applicable access paths
- User accesses a table without the required privileges -> Denied

If an unauthorized operation succeeds, investigate direct grants, inherited roles, object ownership, `PUBLIC` privileges, and other applicable permissions.

### Part F – Repository, Tracker, and Progress Documentation
- **Step 1 – Own repository:** Create a folder such as `db-access-control/` with one subfolder per project containing SQL scripts, access-control plan, and test evidence. Do not commit passwords or secrets.
- **Step 2 – Google Sheets tracker:** Add `Activity 4 Log` tab (`Project`, `Repository cloned`, `Database setup result`, `Access-control folder link`, `Access-control status`, `Feedback sent to owners`, `PDF progress document`, `Last updated`).
- **Step 3 – PDF progress documentation:** Sections: Cover and links, Projects set up, Access-control plan, SQL scripts summary, Verification results, Issues and fixes, Feedback to owners, AI usage declaration.

## III. Required Deliverables
Database setup evidence, Access-control plan, SQL scripts, Privilege verification report, Database security documentation, Progress documentation (PDF), AI usage declaration.

## IV. Assessment Rubric (100 Points)
- Database setup and assessment: 5
- Access-control planning and role design: 10
- Correct creation of roles and login accounts: 15
- Appropriate privilege assignment and least privilege: 25
- Successful verification of allowed and denied operations: 20
- Documentation and technical justification: 10
- Own repository, tracker update, and PDF progress documentation: 10
- AI usage transparency and validation: 5
