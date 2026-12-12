// 02 - Data cleaning and validation
// Run after importing patients.csv and running 01_database_setup_and_seed.js.
// DOB conversion is guarded so that only string values are converted.

use HealthcareDB;

// A. Convert DOB strings in YYYY-MM-DD format to BSON Date.
const dobConversion = db.patients.updateMany(
  { dob: { $type: "string" } },
  [{ $set: { dob: { $dateFromString: {
    dateString: "$dob",
    format: "%Y-%m-%d",
    onError: null,
    onNull: null
  } } } }]
);
print("DOB conversion result:");
printjson(dobConversion);

// B. Total patient records
print("Total patient documents:", db.patients.countDocuments({}));

// C. Required fields that are missing or null
print("Documents with missing/null required fields:");
printjson(db.patients.countDocuments({ $or: [
  { patient_id: { $exists: false } }, { patient_id: null },
  { name: { $exists: false } }, { name: null },
  { sex: { $exists: false } }, { sex: null },
  { dob: { $exists: false } }, { dob: null },
  { insurance: { $exists: false } }, { insurance: null }
] }));

// D. Duplicate patient IDs (expected: empty array)
print("Duplicate patient IDs:");
printjson(db.patients.aggregate([
  { $group: { _id: "$patient_id", occurrences: { $sum: 1 } } },
  { $match: { occurrences: { $gt: 1 } } }
]).toArray());

// E. Duplicate complete records (expected: empty array)
print("Duplicate complete records:");
printjson(db.patients.aggregate([
  { $group: {
    _id: {
      patient_id: "$patient_id",
      name: "$name",
      sex: "$sex",
      dob: "$dob",
      insurance: "$insurance"
    },
    occurrences: { $sum: 1 }
  } },
  { $match: { occurrences: { $gt: 1 } } }
]).toArray());

// F. Check allowed sex categories. Review output for unexpected values.
print("Distinct sex values:");
printjson(db.patients.distinct("sex"));

// G. Check insurance categories.
print("Distinct insurance values:");
printjson(db.patients.distinct("insurance"));

// H. Check DOB BSON data types. Expected type: date.
print("DOB data type counts:");
printjson(db.patients.aggregate([
  { $group: { _id: { $type: "$dob" }, documents: { $sum: 1 } } },
  { $sort: { documents: -1 } }
]).toArray());

// I. Check for DOB values that could not be converted (expected: zero).
print("Null DOB values after conversion:", db.patients.countDocuments({ dob: null }));

// J. Check patient records whose sex is outside the dataset's two observed categories.
print("Unexpected sex categories:");
printjson(db.patients.find({ sex: { $nin: ["Male", "Female"] } },
  { _id: 0, patient_id: 1, sex: 1 }).limit(20).toArray());
