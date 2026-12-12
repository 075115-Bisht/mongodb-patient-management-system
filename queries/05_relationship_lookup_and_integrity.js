// 05 - Relationship-aware queries and reference integrity checks
// Relationship: patients.insurance -> insurance_providers._id
use HealthcareDB;

// 1. Join patients to their insurance provider document.
db.patients.aggregate([
  { $lookup: {
    from: "insurance_providers",
    localField: "insurance",
    foreignField: "_id",
    as: "provider_details"
  } },
  { $project: { _id: 0, patient_id: 1, name: 1, insurance: 1, provider_details: 1 } },
  { $limit: 10 }
]);

// 2. Find patients whose insurance reference has no matching provider.
// Expected result: empty array when all provider references are valid.
db.patients.aggregate([
  { $lookup: {
    from: "insurance_providers",
    localField: "insurance",
    foreignField: "_id",
    as: "provider_details"
  } },
  { $match: { provider_details: { $eq: [] } } },
  { $project: { _id: 0, patient_id: 1, name: 1, insurance: 1 } }
]);

// 3. Count patients with a valid provider match.
db.patients.aggregate([
  { $lookup: {
    from: "insurance_providers",
    localField: "insurance",
    foreignField: "_id",
    as: "provider_details"
  } },
  { $match: { "provider_details.0": { $exists: true } } },
  { $count: "patients_with_valid_provider_reference" }
]);

// 4. Count patients by provider using the provider collection as the starting point.
db.insurance_providers.aggregate([
  { $lookup: {
    from: "patients",
    localField: "_id",
    foreignField: "insurance",
    as: "patients_for_provider"
  } },
  { $project: {
    _id: 0,
    provider_name: 1,
    patient_count: { $size: "$patients_for_provider" }
  } },
  { $sort: { patient_count: -1 } }
]);

// 5. Display provider records to verify the reference keys.
db.insurance_providers.find({}, { _id: 1, provider_name: 1 }).sort({ _id: 1 });
