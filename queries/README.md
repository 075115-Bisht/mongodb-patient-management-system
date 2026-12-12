# MongoDB JavaScript query files

Run these files in the order below after importing `data/patients.csv` into `HealthcareDB.patients` in MongoDB Compass.

| File | Purpose | Writes data? |
|---|---|---|
| `01_database_setup_and_seed.js` | Create provider collection and insert the 11 provider documents if empty | Yes, setup only |
| `02_data_cleaning_and_validation.js` | Convert DOB strings to BSON Date and run data-quality checks | Yes, DOB conversion only |
| `03_basic_find_filter_projection_sort.js` | Basic find, filter, projection, sort, pagination and regex examples | No |
| `04_aggregation_and_business_analysis.js` | Grouping, percentages, birth-year/decade summaries and cross-tabulation | No |
| `05_relationship_lookup_and_integrity.js` | `$lookup`, unmatched references and provider-level counts | No |
| `06_indexes_and_performance.js` | Create indexes and inspect query plans | Yes, creates indexes |
| `07_safe_update_and_delete_examples.js` | Shows update/delete syntax, intentionally commented out | No |
| `assignment1_queries.js` | Original combined assignment script | Setup and DOB conversion |

## How to run

In `mongosh`, run each file with:

```bash
mongosh "YOUR_CONNECTION_STRING" --file queries/01_database_setup_and_seed.js
```

Replace the file name for each script. Alternatively, open the file, copy a section, and paste it into the MongoDB Compass embedded shell.

## Important notes

- Import the CSV into `HealthcareDB.patients` before running these scripts.
- Run `01_database_setup_and_seed.js` before relationship queries.
- Run `02_data_cleaning_and_validation.js` before date-based queries. Its DOB conversion only targets string values, so it can be re-run without converting existing Date values again.
- Run duplicate-ID validation before `06_indexes_and_performance.js`; the unique index will fail if IDs are duplicated.
- `07_safe_update_and_delete_examples.js` is educational only. Its write commands are commented out to protect the assignment data.
- The scripts use the observed field names and provider names from the project dataset. Verify your actual imported data if your file differs.
