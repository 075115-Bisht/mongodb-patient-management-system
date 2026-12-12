// 04 - Aggregation and descriptive analysis
// These queries summarize the supplied patient records; they do not imply clinical outcomes.
use HealthcareDB;

// 1. Total patient count.
db.patients.countDocuments({});

// 2. Patient count by sex.
db.patients.aggregate([
  { $group: { _id: "$sex", total_patients: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);

// 3. Patient count by insurance provider, highest first.
db.patients.aggregate([
  { $group: { _id: "$insurance", total_patients: { $sum: 1 } } },
  { $sort: { total_patients: -1 } }
]);

// 4. Percentage share of patients by insurance provider.
db.patients.aggregate([
  { $group: { _id: "$insurance", total_patients: { $sum: 1 } } },
  { $setWindowFields: { output: { grand_total: { $sum: "$total_patients", window: { documents: ["unbounded", "unbounded"] } } } } },
  { $project: {
    _id: 0,
    insurance_provider: "$_id",
    total_patients: 1,
    percentage: { $round: [{ $multiply: [{ $divide: ["$total_patients", "$grand_total"] }, 100] }, 2] }
  } },
  { $sort: { total_patients: -1 } }
]);

// 5. Patient count by year of birth.
db.patients.aggregate([
  { $match: { dob: { $type: "date" } } },
  { $group: { _id: { $year: "$dob" }, total_patients: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);

// 6. Patient count by decade of birth.
db.patients.aggregate([
  { $match: { dob: { $type: "date" } } },
  { $project: { birth_decade: { $multiply: [{ $floor: { $divide: [{ $year: "$dob" }, 10] } }, 10] } } },
  { $group: { _id: "$birth_decade", total_patients: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);

// 7. Cross-tabulation: patient count by sex and insurance provider.
db.patients.aggregate([
  { $group: { _id: { sex: "$sex", insurance: "$insurance" }, total_patients: { $sum: 1 } } },
  { $sort: { "_id.insurance": 1, "_id.sex": 1 } }
]);

// 8. Five insurance providers with the largest patient counts.
db.patients.aggregate([
  { $group: { _id: "$insurance", total_patients: { $sum: 1 } } },
  { $sort: { total_patients: -1 } },
  { $limit: 5 }
]);
