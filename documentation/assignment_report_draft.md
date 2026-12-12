# Assignment 1: MongoDB Basics & Data Preparation
## Patient Management System

### 1. Introduction
This project uses a patient dataset to demonstrate document modelling, data preparation, validation and basic MongoDB queries. One document represents one patient. The supplied CSV contains 36,697 records and five fields: patient_id, name, sex, dob and insurance.

### 2. Dataset source and synthetic-data statement
The file supplied for this assignment is `patients.csv`. The original data-generation method was not provided with the file. Therefore, do not claim a specific generation algorithm unless you can verify it from the dataset source or the person who supplied it. If the dataset is confirmed synthetic, state that it is synthetic and describe the actual generation rules/source.

### 3. Document model
A patient document contains a unique patient identifier, name, sex, date of birth and insurance provider reference. A separate `insurance_providers` collection stores provider identifiers and names. The relationship is many-to-one: many patients may refer to one insurance provider.

### 4. Relationship design
`patients.insurance` stores the provider name as a reference key. `insurance_providers._id` uses the same provider name. `$lookup` joins the two collections by matching these fields. Provider details are referenced rather than embedded because the provider entity is shared by multiple patients and is maintained separately.

### 5. Data dictionary
See `documentation/data_dictionary.csv` and `documentation/insurance_provider_dictionary.csv`. The CSV source represents `dob` as text in YYYY-MM-DD format; the MongoDB target model stores it as BSON Date.

### 6. Data cleaning and validation
The supplied CSV was inspected before database import. It contains **36,697 rows**, five columns, no missing values in the five fields, no duplicate patient IDs, and 11 distinct insurance providers. The DOB values parse using YYYY-MM-DD. The MongoDB script converts DOB strings to BSON Date. See `documentation/cleaning_log.csv`. Re-run the validation commands in MongoDB and record the actual Compass/mongosh results before submission.

### 7. MongoDB implementation
Create database `HealthcareDB` and collections `patients` and `insurance_providers`. Import `patients_cleaned.csv` or the original CSV into `patients`. Run the setup section of `queries/assignment1_queries.js` to seed provider documents and convert DOB strings to dates. Do not run the provider `insertMany` block more than once on a non-empty provider collection.

### 8. Queries
The JavaScript file includes queries for: document retrieval, filtering by sex, filtering by insurance, projection, sorting by date, total counts, grouping by sex, grouping by provider, date filtering, and `$lookup` relationship matching. Query previews in `screenshots/query_previews/` are calculated from the supplied CSV for planning/documentation; they are **not screenshots captured from MongoDB Compass**. Replace or supplement them with actual Compass/mongosh screenshots after executing the queries.

### 9. Conclusion
The project demonstrates how a patient dataset can be organised into MongoDB collections, described with a data dictionary, checked for data-quality issues, and queried using find, projection, sort, count, aggregation and `$lookup`.
