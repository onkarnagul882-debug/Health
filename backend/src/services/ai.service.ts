import Hospital from '../models/Hospital';
import Doctor from '../models/Doctor';
import mongoose from 'mongoose';

interface RecommendationInput {
  latitude: number;
  longitude: number;
  disease: string;
  bedType?: string;
  patientId?: string;
}

interface RecommendationResult {
  hospitalId: string;
  name: string;
  address: string;
  distance: number;
  rating: number;
  score: number;
  aiScore: number;
  reason: string;
  availableBeds: number;
  waitTime: number;
}

interface SeverityInput {
  type: string;
  description: string;
  age?: number;
  hasExistingConditions?: boolean;
}

interface SeverityResult {
  score: number;
  level: 'low' | 'medium' | 'high' | 'critical';
  recommendedAction: string;
}

const SEVERITY_KEYWORDS: Record<string, { weight: number; keywords: string[] }> = {
  critical: {
    weight: 10,
    keywords: [
      'cardiac arrest', 'heart attack', 'stroke', 'severe bleeding', 'unconscious',
      'not breathing', 'severe burn', 'head injury', 'spinal injury', 'anaphylaxis',
      'overdose', 'poisoning', 'gunshot', 'stab', 'multiple fracture', 'seizure',
    ],
  },
  high: {
    weight: 7,
    keywords: [
      'fracture', 'deep cut', 'difficulty breathing', 'chest pain', 'severe pain',
      'high fever', 'dehydrated', 'allergic reaction', 'burn', 'electric shock',
      'drowning', 'choking', 'severe vomiting', 'blood in stool', 'miscarriage',
    ],
  },
  medium: {
    weight: 5,
    keywords: [
      'fever', 'infection', 'moderate pain', 'sprain', 'dislocation',
      'mild burn', 'cut', 'rash', 'diarrhea', 'vomiting', 'headache',
      'dizziness', 'swelling', 'ear pain', 'sore throat',
    ],
  },
  low: {
    weight: 2,
    keywords: [
      'cold', 'cough', 'mild fever', 'checkup', 'routine', 'minor cut',
      'bruise', 'small wound', 'consultation', 'prescription',
    ],
  },
};

const DISEASE_SPECIALIZATION_MAP: Record<string, string[]> = {
  'cardiac': ['Cardiologist', 'Cardiac Surgeon'],
  'heart': ['Cardiologist', 'Cardiac Surgeon'],
  'stroke': ['Neurologist', 'Neurosurgeon'],
  'brain': ['Neurologist', 'Neurosurgeon'],
  'fracture': ['Orthopedic Surgeon', 'Orthopedist'],
  'bone': ['Orthopedic Surgeon', 'Orthopedist'],
  'cancer': ['Oncologist', 'Radiation Oncologist'],
  'tumor': ['Oncologist', 'Neurosurgeon'],
  'child': ['Pediatrician', 'Pediatric Surgeon'],
  'pregnancy': ['Gynecologist', 'Obstetrician'],
  'eye': ['Ophthalmologist'],
  'skin': ['Dermatologist'],
  'mental': ['Psychiatrist', 'Psychologist'],
  'kidney': ['Nephrologist', 'Urologist'],
  'liver': ['Gastroenterologist', 'Hepatologist'],
  'digestive': ['Gastroenterologist'],
  'lung': ['Pulmonologist', 'Respiratory Therapist'],
  'respiratory': ['Pulmonologist'],
  'urine': ['Urologist'],
  'infection': ['Infectious Disease Specialist', 'General Physician'],
  'emergency': ['Emergency Medicine', 'Trauma Surgeon'],
  'accident': ['Trauma Surgeon', 'Orthopedic Surgeon'],
  'burn': ['Plastic Surgeon', 'Burn Specialist'],
  'diabetes': ['Endocrinologist', 'General Physician'],
  'thyroid': ['Endocrinologist'],
  'joint': ['Rheumatologist', 'Orthopedic Surgeon'],
  'back pain': ['Orthopedic Surgeon', 'Neurologist'],
  'general': ['General Physician', 'Internal Medicine'],
};

const getSeverityLevel = (score: number): 'low' | 'medium' | 'high' | 'critical' => {
  if (score >= 8) return 'critical';
  if (score >= 5) return 'high';
  if (score >= 3) return 'medium';
  return 'low';
};

const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const getHospitalRecommendations = async (
  input: RecommendationInput
): Promise<RecommendationResult[]> => {
  try {
    const maxDistance = 50000;

    const nearbyHospitals = await Hospital.aggregate([
      {
        $geoNear: {
          near: {
            type: 'Point',
            coordinates: [input.longitude, input.latitude],
          },
          distanceField: 'distance',
          maxDistance: maxDistance,
          spherical: true,
        },
      },
      {
        $match: { isActive: true },
      },
    ]);

    if (!nearbyHospitals.length) {
      const fallbackHospitals = await Hospital.find({ isActive: true }).limit(10).lean();
      for (const h of fallbackHospitals) {
        const dist = calculateDistance(
          input.latitude,
          input.longitude,
          h.location.coordinates[1],
          h.location.coordinates[0]
        );
        (h as any).distance = dist * 1000;
      }
      nearbyHospitals.push(...(fallbackHospitals as any));
    }

    const diseaseLower = input.disease.toLowerCase();
    const matchedSpecializations = Object.entries(DISEASE_SPECIALIZATION_MAP)
      .filter(([key]) => diseaseLower.includes(key))
      .flatMap(([, specs]) => specs);

    const neededBedType = input.bedType || 'emergency';
    const bedTypeKey = neededBedType as keyof typeof nearbyHospitals[0]['beds'];

    const recommendations: RecommendationResult[] = [];

    for (const hospital of nearbyHospitals) {
      const hospitalId = hospital._id.toString();
      const distanceKm = (hospital.distance || 0) / 1000;
      const distance = parseFloat(distanceKm.toFixed(2));
      const rating = hospital.rating || 0;
      const beds = hospital.beds || {};
      const bedInfo = beds[bedTypeKey] || { total: 0, available: 0 };
      const availableBeds = bedInfo.available || 0;
      const waitTime = hospital.waitTimes?.emergency || 30;

      let doctorScore = 0;
      let doctorAvailable = false;
      if (matchedSpecializations.length > 0) {
        try {
          const doctors = await Doctor.find({
            hospitalId: new mongoose.Types.ObjectId(hospitalId),
            specialization: { $in: matchedSpecializations },
            availability: true,
          });
          doctorAvailable = doctors.length > 0;
          doctorScore = Math.min(doctors.length * 20, 100);
        } catch {
          doctorScore = 50;
        }
      } else {
        doctorScore = 60;
      }

      const bedScore = Math.min((availableBeds / Math.max(bedInfo.total || 1, 1)) * 100, 100);
      const ratingScore = (rating / 5) * 100;
      const distanceScore = Math.max(100 - distance * 5, 0);
      const waitTimeScore = Math.max(100 - (waitTime / 60) * 100, 0);

      const aiScore = parseFloat(
        (
          bedScore * 0.3 +
          ratingScore * 0.2 +
          distanceScore * 0.2 +
          doctorScore * 0.15 +
          waitTimeScore * 0.15
        ).toFixed(2)
      );

      const scoreFactors: string[] = [];
      if (availableBeds > 0) scoreFactors.push(`${availableBeds} ${String(bedTypeKey)} beds available`);
      else scoreFactors.push('No beds currently available');

      if (doctorAvailable) scoreFactors.push('Specialist doctor available');
      else if (matchedSpecializations.length > 0) scoreFactors.push('No specialist available');

      if (distance < 5) scoreFactors.push('Very close distance');
      else if (distance < 10) scoreFactors.push('Nearby location');
      else scoreFactors.push('Moderate distance');

      let reason = '';
      if (aiScore >= 80) reason = `Highly recommended. ${scoreFactors.join('. ')}.`;
      else if (aiScore >= 60) reason = `Good option. ${scoreFactors.join('. ')}.`;
      else if (aiScore >= 40) reason = `Average option. ${scoreFactors.join('. ')}.`;
      else reason = `Not ideal. ${scoreFactors.join('. ')}.`;

      recommendations.push({
        hospitalId,
        name: hospital.name,
        address: hospital.address,
        distance,
        rating,
        score: aiScore,
        aiScore,
        reason,
        availableBeds,
        waitTime,
      });
    }

    recommendations.sort((a, b) => b.aiScore - a.aiScore);

    return recommendations.slice(0, 10);
  } catch (error) {
    console.error('AI recommendation error:', error);
    throw error;
  }
};

export const calculateSeverity = (input: SeverityInput): SeverityResult => {
  const descriptionLower = input.description.toLowerCase();
  const typeLower = input.type.toLowerCase();
  let maxScore = 0;
  let matchedLevel: 'low' | 'medium' | 'high' | 'critical' = 'low';

  for (const [level, data] of Object.entries(SEVERITY_KEYWORDS)) {
    for (const keyword of data.keywords) {
      if (descriptionLower.includes(keyword) || typeLower.includes(keyword)) {
        if (data.weight > maxScore) {
          maxScore = data.weight;
          matchedLevel = level as 'low' | 'medium' | 'high' | 'critical';
        }
      }
    }
  }

  if (input.age) {
    if (input.age < 2 || input.age > 70) maxScore += 1;
    if (input.age > 80) maxScore += 1;
  }

  if (input.hasExistingConditions) {
    maxScore += 1;
  }

  maxScore = Math.min(maxScore, 10);
  const finalLevel = getSeverityLevel(maxScore);

  let recommendedAction = '';
  if (finalLevel === 'critical') {
    recommendedAction =
      'IMMEDIATE EMERGENCY RESPONSE REQUIRED. Call 108/102 ambulance immediately. Do NOT move the patient unless necessary.';
  } else if (finalLevel === 'high') {
    recommendedAction =
      'Urgent medical attention needed. Visit nearest emergency department within 30 minutes. Consider calling ambulance.';
  } else if (finalLevel === 'medium') {
    recommendedAction =
      'Medical attention needed within 2-4 hours. Visit a nearby hospital or clinic.';
  } else {
    recommendedAction =
      'Non-urgent. Schedule a routine appointment with your physician. Home care may be sufficient.';
  }

  return {
    score: maxScore,
    level: finalLevel,
    recommendedAction,
  };
};

export const predictBedOccupancy = async (hospitalId?: string) => {
  try {
    const matchStage: Record<string, unknown> = {};
    if (hospitalId) {
      matchStage.hospitalId = new mongoose.Types.ObjectId(hospitalId);
    }

    const hospitalBeds = await Hospital.find(
      hospitalId ? { _id: hospitalId, isActive: true } : { isActive: true }
    ).lean();

    const predictions = hospitalBeds.map((hospital) => {
      const beds = hospital.beds;
      const bedTypes = Object.entries(beds) as [string, { total: number; available: number }][];

      const bedPredictions = bedTypes.map(([type, data]) => {
        const occupancyRate = data.total > 0 ? ((data.total - data.available) / data.total) * 100 : 0;
        const predictedAvailable = Math.max(
          0,
          data.available - Math.round(data.total * 0.1)
        );
        const trend: 'increasing' | 'decreasing' | 'stable' =
          occupancyRate > 80 ? 'decreasing' : occupancyRate < 30 ? 'increasing' : 'stable';

        return {
          type,
          total: data.total,
          available: data.available,
          occupancyRate: parseFloat(occupancyRate.toFixed(1)),
          predictedAvailable,
          trend,
          hoursUntilFull: data.available > 0
            ? parseFloat(((data.available / Math.max(data.total * 0.05, 1)) * 2).toFixed(1))
            : 0,
        };
      });

      return {
        hospitalId: hospital._id.toString(),
        hospitalName: hospital.name,
        beds: bedPredictions,
        overallOccupancy: parseFloat(
          (
            bedTypes.reduce((sum, [, d]) => sum + ((d.total - d.available) / Math.max(d.total, 1)) * 100, 0) /
            Math.max(bedTypes.length, 1)
          ).toFixed(1)
        ),
        peakTime: '10:00 AM - 2:00 PM',
        recommendation:
          bedTypes.some(([, d]) => d.available <= 1)
            ? 'CRITICAL: Multiple bed types running out. Consider diverting new patients.'
            : bedTypes.some(([, d]) => d.available <= 3)
            ? 'WARNING: Some bed types running low. Plan resource allocation.'
            : 'NORMAL: Bed availability is stable.',
      };
    });

    return predictions;
  } catch (error) {
    console.error('Bed prediction error:', error);
    throw error;
  }
};

export const getAIScoreDetails = (score: number) => {
  if (score >= 8) return { level: 'Excellent', color: 'green' };
  if (score >= 6) return { level: 'Good', color: 'blue' };
  if (score >= 4) return { level: 'Average', color: 'yellow' };
  return { level: 'Poor', color: 'red' };
};
