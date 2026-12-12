// 01 - Database setup and insurance-provider seed data
// Run in mongosh after importing patients.csv into HealthcareDB.patients.
// This script does NOT import the patient CSV. Import that through Compass first.

use HealthcareDB;

// Create the provider collection only if it does not already exist.
if (!db.getCollectionNames().includes("insurance_providers")) {
  db.createCollection("insurance_providers");
  print("Created insurance_providers collection.");
} else {
  print("insurance_providers collection already exists.");
}

// Insert provider documents only when the collection is empty.
// Provider _id values intentionally match patients.insurance.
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
  print("Inserted 11 insurance providers.");
} else {
  print("Provider collection is not empty; skipped insertion to avoid duplicates.");
}

// Quick setup checks
print("Patient documents:", db.patients.countDocuments({}));
print("Insurance provider documents:", db.insurance_providers.countDocuments({}));
