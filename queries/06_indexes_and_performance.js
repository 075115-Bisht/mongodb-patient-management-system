// 06 - Indexes and query performance demonstration
// Run duplicate-ID validation before creating the unique patient_id index.
use HealthcareDB;

// 1. Review existing indexes.
db.patients.getIndexes();
db.insurance_providers.getIndexes();

// 2. Create a unique index on patient_id.
// This will fail if duplicate patient_id values exist; validate first.
db.patients.createIndex({ patient_id: 1 }, { unique: true, name: "uq_patient_id" });

// 3. Create an index to support insurance-provider filtering.
db.patients.createIndex({ insurance: 1 }, { name: "idx_patient_insurance" });

// 4. Create an index on DOB to support date-range queries.
db.patients.createIndex({ dob: 1 }, { name: "idx_patient_dob" });

// 5. Inspect indexes after creation.
db.patients.getIndexes();

// 6. Explain the query plan for an insurance filter.
db.patients.find({ insurance: "Vitalynx Orbit" }).explain("executionStats");

// 7. Explain the query plan for a DOB range query.
db.patients.find({ dob: { $lt: ISODate("1960-01-01T00:00:00Z") } }).explain("executionStats");
