// Assignment 1 - Healthcare Patient Management System
// Run in mongosh after importing patients.csv into HealthcareDB.patients.
// Assumption: patients.dob was imported as a string in YYYY-MM-DD format.

use HealthcareDB;

// SETUP A: seed provider documents only if the collection is empty.
// This guard prevents duplicate _id errors if the script is run again.
if (db.insurance_providers.countDocuments({}) === 0) {
  db.insurance_providers.insertMany([
    { _id: "BioCrest Harmony", provider_name: "BioCrest Harmony" },
    { _id: "Carebubble Spectrum", provider_name: "Carebubble Spectrum" },
    { _id: "CuraQuark Alliance", provider_name: "CuraQuark Alliance" },
    { _id: "CurativeWhale", provider_name: "CurativeWhale" },
    { _id: "HealthZenotron", provider_name: "HealthZenotron" },
    { _id: "Heliospring Vital", provider_name: "Heliospring Vital" },
    { _id: "MediNimbus", provider_name: "MediNimbus" },
    { _id: "MediSpectra Flux", provider_name: "MediSpectra Flux" },
    { _id: "Mediflora Nexus", provider_name: "Mediflora Nexus" },
    { _id: "QuantumPetal", provider_name: "QuantumPetal" },
    { _id: "Vitalynx Orbit", provider_name: "Vitalynx Orbit" }
  ]);
} else {
  print("insurance_providers already contains documents; skipping seed insertion.");
}

// SETUP B: convert DOB strings to BSON Date. Safe to re-run: only strings are converted.
db.patients.updateMany(
  { dob: { $type: "string" } },
  [{ $set: { dob: { $dateFromString: {
    dateString: "$dob", format: "%Y-%m-%d", onError: null, onNull: null
  } } } }]
);

// VALIDATION 1: total documents
db.patients.countDocuments({});

// VALIDATION 2: records with missing/null required fields
db.patients.countDocuments({ $or: [
  { patient_id: null }, { name: null }, { sex: null }, { dob: null }, { insurance: null }
]});

// VALIDATION 3: duplicate patient IDs (expect empty array)
db.patients.aggregate([
  { $group: { _id: "$patient_id", count: { $sum: 1 } } },
  { $match: { count: { $gt: 1 } } }
]).toArray();

// VALIDATION 4: duplicate complete records (expect empty array)
db.patients.aggregate([
  { $group: { _id: { patient_id: "$patient_id", name: "$name", sex: "$sex", dob: "$dob", insurance: "$insurance" }, count: { $sum: 1 } } },
  { $match: { count: { $gt: 1 } } }
]).toArray();

// VALIDATION 5: allowed categories and data types
db.patients.distinct("sex");
db.patients.distinct("insurance");
db.patients.aggregate([{ $project: { dob_type: { $type: "$dob" } } }, { $limit: 5 }]);

// QUERY 1: sample all patient documents (limit added for readable output)
db.patients.find({}).limit(5);

// QUERY 2: female patients
db.patients.find({ sex: "Female" }).limit(10);
db.patients.countDocuments({ sex: "Female" });

// QUERY 3: patients covered by Vitalynx Orbit
db.patients.find({ insurance: "Vitalynx Orbit" }).limit(10);
db.patients.countDocuments({ insurance: "Vitalynx Orbit" });

// QUERY 4: projection - selected fields only
db.patients.find({}, { _id: 0, patient_id: 1, name: 1, insurance: 1 }).limit(10);

// QUERY 5: newest DOB first (youngest first)
db.patients.find({}).sort({ dob: -1 }).limit(10);

// QUERY 6: total patient count
db.patients.countDocuments({});

// QUERY 7: count patients by sex
db.patients.aggregate([
  { $group: { _id: "$sex", total_patients: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);

// QUERY 8: count patients by insurance, highest first
db.patients.aggregate([
  { $group: { _id: "$insurance", total_patients: { $sum: 1 } } },
  { $sort: { total_patients: -1 } }
]);

// QUERY 9: patients born before 1 January 1960
db.patients.find({ dob: { $lt: ISODate("1960-01-01T00:00:00Z") } }).limit(10);
db.patients.countDocuments({ dob: { $lt: ISODate("1960-01-01T00:00:00Z") } });

// QUERY 10: relationship-aware query using $lookup
// patients.insurance matches insurance_providers._id
db.patients.aggregate([
  { $lookup: { from: "insurance_providers", localField: "insurance", foreignField: "_id", as: "provider_details" } },
  { $match: { "provider_details.0": { $exists: true } } },
  { $project: { _id: 0, patient_id: 1, name: 1, insurance: 1, provider_details: 1 } },
  { $limit: 10 }
]);
