# MongoDB Basics & Data Preparation — Assignment 1

**Project:** Patient Management System  
**Database:** `HealthcareDB`  
**Collections:** `patients`, `insurance_providers`

This repository contains the dataset, MongoDB setup and query script, data dictionary, cleaning log, relationship diagram, report draft, and query-result preview images for the individual MongoDB assignment.

> **Evidence note:** Images in `screenshots/query-result-previews/` are previews generated from the supplied CSV. They are not screenshots captured from MongoDB Compass or `mongosh`. Run the commands yourself and save genuine execution screenshots in `screenshots/actual-mongodb-evidence/` before submitting.
>
> **Data privacy note:** The CSV includes patient names and dates of birth. The original source did not establish whether the records are synthetic. Keep this repository **Private** unless you have confirmed that the data is synthetic and that public sharing is permitted. Do not publish real or identifiable patient information.

## Repository structure

```text
mongodb-patient-management-system/
├── README.md
├── .gitignore
├── data/
│   ├── patients.csv
│   └── insurance_providers.json
├── queries/
│   ├── README.md
│   ├── 01_database_setup_and_seed.js
│   ├── 02_data_cleaning_and_validation.js
│   ├── 03_basic_find_filter_projection_sort.js
│   ├── 04_aggregation_and_business_analysis.js
│   ├── 05_relationship_lookup_and_integrity.js
│   ├── 06_indexes_and_performance.js
│   ├── 07_safe_update_and_delete_examples.js
│   └── assignment1_queries.js
├── documentation/
│   ├── Assignment1_Report_Draft.docx
│   ├── assignment_report_draft.md
│   ├── data_dictionary.csv
│   ├── insurance_provider_dictionary.csv
│   ├── cleaning_log.csv
│   └── relationship_diagram.png
└── screenshots/
    ├── actual-mongodb-evidence/
    │   └── README.md
    └── query-result-previews/
        ├── Q01_all_patients_preview.png
        ├── Q02_female_patients_preview.png
        ├── Q03_vitalynx_filter_preview.png
        ├── Q04_projection_preview.png
        ├── Q05_sort_dob_preview.png
        ├── Q06_total_count_preview.png
        ├── Q07_group_sex_preview.png
        ├── Q08_group_insurance_preview.png
        ├── Q09_dob_before_1960_preview.png
        └── Q10_lookup_preview.png
```

## Dataset overview

The supplied CSV has 36,697 records and five columns: `patient_id`, `name`, `sex`, `dob`, and `insurance`. The original file's date-of-birth values are text in `YYYY-MM-DD` format. The MongoDB setup script converts DOB strings to BSON Date values.

The source file's data-generation method was not included. Do not describe the records as synthetic unless that is confirmed by the dataset provider or instructor.

## MongoDB setup

1. Open MongoDB Compass and connect to your MongoDB deployment.
2. Create a database named `HealthcareDB` and a collection named `patients`.
3. Open `patients`, choose **Add Data → Import JSON or CSV file**, select `data/patients.csv`, choose CSV, and import it with the first row treated as column headers.
4. Open the MongoDB shell for the same connection.
5. Run `queries/assignment1_queries.js` in sections. The provider seed section checks whether the provider collection already has documents before inserting. Review the script comments before running setup operations.
6. Execute the validation and query commands.
7. Capture screenshots of the actual MongoDB Compass/`mongosh` outputs and save them in `screenshots/actual-mongodb-evidence/`.

You can run the JavaScript file in `mongosh` with:

```bash
mongosh "YOUR_MONGODB_CONNECTION_STRING" --file queries/assignment1_queries.js
```

For a local default MongoDB connection, you can usually open `mongosh` from Compass and paste the script contents in sections instead.

## Data model and relationship

- `patients` represents one patient per document.
- `insurance_providers` represents one insurance provider per document.
- `patients.insurance` matches `insurance_providers._id`.
- The relationship is many-to-one: multiple patients can refer to the same provider.
- The `$lookup` aggregation in the query script demonstrates the reference relationship.

See `documentation/relationship_diagram.png` for the model diagram.

## Query coverage

The `queries/` folder contains separate JavaScript files for setup, cleaning and validation, basic find/filter/projection/sort operations, aggregation and descriptive analysis, relationship-aware `$lookup` queries, indexes/performance, and safe commented update/delete examples. See `queries/README.md` for the recommended run order and precautions. The original combined `assignment1_queries.js` is retained as a single-file reference.

## Before submission

- [ ] Confirm the dataset's synthetic/permission status before making the repository public.
- [ ] Import the CSV into MongoDB Compass.
- [ ] Run setup and validation commands successfully.
- [ ] Check the output values against the cleaning log; update the log if actual database results differ.
- [ ] Capture genuine MongoDB screenshots and add them to `screenshots/actual-mongodb-evidence/`.
- [ ] Review and complete the report draft; remove any placeholder statements that do not reflect work actually performed.
- [ ] Ensure the report describes the actual dataset source and generation method accurately.
