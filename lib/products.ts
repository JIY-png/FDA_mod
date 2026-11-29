import type { Product } from "../app/data";

export const productDatabase: Product[] = [
  // Drugs
  { regNo: "DR-XY12345", name: "Paracetamol 500 mg Tablet", type: "Drug", company: "Sample Pharma Inc.", status: "Valid", validUntil: "2028-03-15" },
  { regNo: "DR-XY54321", name: "Amoxicillin 500 mg Capsule", type: "Drug", company: "Sample Pharma Inc.", status: "Valid", validUntil: "2027-11-30" },
  { regNo: "DR-XY20118", name: "Cetirizine Dihydrochloride 10 mg Tablet", type: "Drug", company: "MetroCare Laboratories", status: "Valid", validUntil: "2028-08-20" },
  { regNo: "DR-XY33902", name: "Ibuprofen 400 mg Film-Coated Tablet", type: "Drug", company: "Bayanihan Meds Corp.", status: "Valid", validUntil: "2027-06-12" },
  { regNo: "DR-XY41055", name: "Mefenamic Acid 500 mg Capsule", type: "Drug", company: "Pacific Health Pharma", status: "Valid", validUntil: "2028-01-19" },
  { regNo: "DR-XY52890", name: "Losartan Potassium 50 mg Tablet", type: "Drug", company: "CardioPH Pharmaceuticals", status: "Valid", validUntil: "2029-02-28" },
  { regNo: "DR-XY60914", name: "Metformin Hydrochloride 500 mg Tablet", type: "Drug", company: "CardioPH Pharmaceuticals", status: "Valid", validUntil: "2028-07-05" },
  { regNo: "DR-XY77412", name: "Loperamide 2 mg Capsule", type: "Drug", company: "MetroCare Laboratories", status: "Valid", validUntil: "2027-10-14" },
  { regNo: "DR-XY88103", name: "Carbocisteine 500 mg Capsule", type: "Drug", company: "Bayanihan Meds Corp.", status: "Expired", validUntil: "2025-11-01" },
  { regNo: "DR-XY99041", name: "Herbal Relief Syrup 120 mL", type: "Drug", company: "Unverified Herbs Trading", status: "Suspended", validUntil: "2026-04-10" },
  // Food & Supplements
  { regNo: "FR-4000012345", name: "Vitamin C 500 mg Food Supplement", type: "Food", company: "HealthyLife Foods Corp.", status: "Valid", validUntil: "2027-09-01" },
  { regNo: "FR-4000024680", name: "Ascorbic Acid + Zinc Capsule", type: "Food", company: "VitaPH Nutrition Inc.", status: "Valid", validUntil: "2028-05-22" },
  { regNo: "FR-4000031122", name: "Malunggay Herbal Capsule 500 mg", type: "Food", company: "Davao Agro-Wellness", status: "Valid", validUntil: "2027-12-18" },
  { regNo: "FR-4000045566", name: "Probiotic Yogurt Drink 100 mL", type: "Food", company: "FreshDairy Philippines", status: "Valid", validUntil: "2028-09-30" },
  { regNo: "FR-4000058899", name: "Instant Ginger Brew (Salabat)", type: "Food", company: "Mindanao Spice Co.", status: "Valid", validUntil: "2027-08-15" },
  { regNo: "FR-4000067711", name: "Rapid Slimming Coffee Mix", type: "Food", company: "FastFit Online Trading", status: "Suspended", validUntil: "2026-03-01" },
  { regNo: "FR-4000079900", name: "Organic Chia Seed Drink", type: "Food", company: "GreenHarvest Foods", status: "Expired", validUntil: "2025-10-15" },
  // Cosmetics
  { regNo: "CDRR-NCR-CN-0001", name: "Glow Whitening Cream", type: "Cosmetic", company: "BeautyPH Trading", status: "Suspended", validUntil: "2026-05-20" },
  { regNo: "NN-1000011223", name: "Gentle Daily Facial Cleanser 150 mL", type: "Cosmetic", company: "DermaCare PH Inc.", status: "Valid", validUntil: "2028-04-11" },
  { regNo: "NN-1000022334", name: "SPF 50+ Broad Spectrum Sunscreen Gel", type: "Cosmetic", company: "SunShield Cosmetics", status: "Valid", validUntil: "2028-11-05" },
  { regNo: "NN-1000033445", name: "Aloe Vera Soothing Body Lotion", type: "Cosmetic", company: "DermaCare PH Inc.", status: "Valid", validUntil: "2027-07-29" },
  { regNo: "NN-1000044556", name: "70% Isopropyl Alcohol Antiseptic", type: "Cosmetic", company: "CleanHands Mfg. Corp.", status: "Valid", validUntil: "2028-06-30" },
  // Medical Devices
  { regNo: "CMDR-2024-00987", name: "Digital Thermometer", type: "Medical Device", company: "MedTech Philippines", status: "Expired", validUntil: "2025-12-31" },
  { regNo: "CMDN-2025-01420", name: "Fingertip Pulse Oximeter", type: "Medical Device", company: "MedTech Philippines", status: "Valid", validUntil: "2028-02-14" },
  { regNo: "CMDN-2025-02815", name: "Automatic Upper-Arm Blood Pressure Monitor", type: "Medical Device", company: "VitalCheck Devices Inc.", status: "Valid", validUntil: "2028-10-01" },
  { regNo: "CMDN-2026-00391", name: "3-Ply Surgical Face Mask (Box of 50)", type: "Medical Device", company: "SafeBreath Supplies", status: "Valid", validUntil: "2029-01-20" },
];
