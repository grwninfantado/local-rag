# COMP 018 • DATABASE ADMINISTRATION — ACTIVITY 3
# System Development and Repository Deployment and Progress Documentation

- **Course:** COMP 018 – Database Administration
- **Activity Type:** Group Activity
- **Database Platform:** PostgreSQL
- **Core Validation:** Cross-group local setup and testing; PDF progress documentation

## Activity Overview
Students will transform their previously proposed system designs into working applications and publish each project in the group's own Git repository. Every group will register its repository in a shared Google Sheets tracker so that all projects can be found, monitored, and tested by other groups. Each project must include the necessary database setup scripts, migrations, initial sample data, configuration instructions, and database-related documentation. Each group must also submit a PDF progress document that records how the system was built, together with the link to its project repository.

The project must be tested by the other groups to verify that it can be installed and executed on a different local environment without relying on the original developers' machines.

## I. Learning Objectives
1. Implement a working application based on the approved system design and database schema.
2. Prepare reproducible database setup procedures using SQL scripts, migrations, and seed data.
3. Document database configuration, application connectivity, and required installation steps.
4. Document the user roles inside the application and map them to the intended database roles used in Activity 4.
5. Use Git to manage source code, host the project in the group's own repository, and share it by registering it in the class Google Sheets tracker.
6. Deploy and test the other groups' projects locally using only each repository and its documentation listed in the tracker.
7. Document development progress, decisions, and evidence in a clear PDF report that accompanies the project repository.
8. Evaluate AI-generated code and database scripts for correctness, security, and consistency with the approved design.

## II. Activity Instructions

### Part A – System Implementation
Use your previously approved system proposal from Activity 2 as the basis for development.
1. Review your system requirements, ERD, relational schema, and business rules.
2. Identify the user roles of the system (for example administrator, staff, or customer) and determine which functions and data each role needs.
3. Implement the application using your chosen programming language or framework.
4. Implement the database using PostgreSQL, ensuring that tables, relationships, constraints, and data types match the approved design.
5. Implement the essential functions of your system, including appropriate data creation, retrieval, updating, and deletion operations.
6. Test the application to verify that its database operations work correctly.

### Part B – Database Setup and Documentation
Your group's repository must contain all resources needed to initialize the database and run the application on another computer:
- `README.md`: Project overview, prerequisites, installation steps, configuration, and execution instructions.
- `.env.example`: Example environment variables required by the application, without actual credentials.
- `Database migrations or SQL scripts`: Files and instructions for creating the database schema and its objects.
- `Seeders or sample SQL data`: Initial records that allow the system to be tested immediately.
- `Database documentation`: Database name, schemas, tables, relationships, keys, constraints, and relevant database objects.
- `Application user roles documentation`: The user roles inside the application, what each role can do, and how each maps to the intended database roles.
- `User and role setup documentation`: Intended database group roles, login accounts, and privileges for each application role, without committing real passwords.
- `Troubleshooting guide`: Common setup errors and corresponding solutions.

#### Application User Roles Documentation
Document the roles that people play inside the application in the `README` or a `docs/user-roles.md` file. Separate the roles inside the application (what a person can do after logging in) from the roles inside PostgreSQL (what a database account can do).
Example roles:
- **Administrator:** Manages users and system settings; Create, read, update, and delete on user management, read on reports -> Elevated group role, not a superuser.
- **Staff / data entry:** Encodes and updates records; Create and read on records, update limited to assigned data -> `app_runtime_grp`.
- **Viewer / auditor:** Views records and reports; Read-only on approved tables and views -> `app_readonly_grp`.
- **Application runtime (system account):** The account the application itself uses to connect to the database -> `app_runtime_grp`.

Security reminder: Do not commit `.env` files containing real credentials, database passwords, API keys, or other secrets. The `.env.example` file must contain placeholders only.

### Part C – Project Repository Tracker and Progress Documentation
#### Step 1 – Prepare your own project repository
1. Create one repository for the group and add every member as a collaborator.
2. Include the complete application source code and necessary database resources.
3. Use meaningful commits that reflect development progress; every member should contribute commits.
4. Include the required documentation and sample data listed in Part B.
5. Exclude unnecessary files such as dependencies, generated build files, local database dumps containing sensitive information, and secret configuration files.
6. Make the repository accessible to all other groups (public, or private with every other group's members invited). Verify access using an account that is not part of your group.

#### Step 2 – Register in the Google Sheets tracker
Tracker columns: Group no. and name, Repository URL, Branch/tag to test, Tech stack, Status, Progress document, Testing log, Verification result, Last updated.

#### Step 3 – Submit the PDF progress documentation
Required sections: Cover and team, System overview, User roles, Development progress log, Database implementation, Application evidence, Setup and configuration, Issues and resolutions, Cross-group verification, AI usage declaration.
The PDF must not contain real passwords, API keys, or other secrets.

### Part D – Cross-Group Deployment and Verification
Your group will test the projects of all the other groups using a separate local environment and only the repository and documentation listed in the Google Sheets tracker. Record every test in the `Activity 3 Testing Log` tab (`Project tested`, `Testing group`, `Repository cloned`, `Setup result`, `Application roles checked`, `Issues found`, `Feedback sent`, `Last updated`). Do not silently modify the original group's repository to make the project work.

## III. Required Deliverables
- Working application
- Group project repository
- Progress documentation (PDF)
- Database documentation
- Setup verification report
- AI usage declaration

## IV. Assessment Rubric (100 Points)
- System implementation and functional correctness: 25
- Database implementation and consistency with the approved design: 20
- Database setup, migrations, sample data, user roles, and documentation: 15
- Group repository, tracker registration, and version control practices: 10
- Progress documentation (PDF): completeness, clarity, and evidence: 10
- Successful cross-group deployment and verification: 10
- AI usage transparency, validation, and technical understanding: 10

## V. Submission Checklist & Final Note
Application runs and essential functions work; database matches approved design; migrations/init scripts included; sample data loads; README complete; env vars use placeholders only; database users/privileges and application user roles documented and mapped; repository accessible and registered in Google Sheets tracker; PDF complete without secrets; all other groups' projects deployed locally and logged; AI assistance declared.
