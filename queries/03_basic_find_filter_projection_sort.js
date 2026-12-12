// 03 - Basic MongoDB find, filter, projection, sort and pagination examples
use HealthcareDB;

// 1. Show five sample patient documents.
db.patients.find({}).limit(5);

// 2. Find female patients.
db.patients.find({ sex: "Female" }).limit(10);

// 3. Count female patients.
db.patients.countDocuments({ sex: "Female" });

// 4. Find male patients.
db.patients.find({ sex: "Male" }).limit(10);

// 5. Find patients insured by Vitalynx Orbit.
db.patients.find({ insurance: "Vitalynx Orbit" }).limit(10);

// 6. Count patients by one insurance provider.
db.patients.countDocuments({ insurance: "Vitalynx Orbit" });

// 7. Projection: show selected fields and hide MongoDB's default _id.
db.patients.find(
  {},
  { _id: 0, patient_id: 1, name: 1, sex: 1, insurance: 1 }
).limit(10);

// 8. Sort DOB descending (most recent DOB first).
db.patients.find({}).sort({ dob: -1 }).limit(10);

// 9. Sort DOB ascending (earliest DOB first).
db.patients.find({}).sort({ dob: 1 }).limit(10);

// 10. Pagination: skip the first 10 records and show the next 10.
db.patients.find({}).sort({ patient_id: 1 }).skip(10).limit(10);

// 11. Case-insensitive name search example.
db.patients.find({ name: /hill/i }, { _id: 0, patient_id: 1, name: 1 }).limit(10);

// 12. Find patients born before 1 January 1960 (requires DOB to be BSON Date).
db.patients.find({ dob: { $lt: ISODate("1960-01-01T00:00:00Z") } }).limit(10);
