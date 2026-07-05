import Ambulance from '../models/Ambulance';
import Hospital from '../models/Hospital';
import {
  createNotification,
  sendPushNotification,
  sendSMSNotification,
  notifyAmbulanceDispatch,
} from './notification.service';
import mongoose from 'mongoose';

interface DispatchInput {
  patientId: string;
  emergencyId: string;
  patientLatitude: number;
  patientLongitude: number;
  patientPhone: string;
  patientName: string;
  emergencyType: string;
}

interface DispatchResult {
  success: boolean;
  ambulanceId?: string;
  message: string;
  estimatedArrival?: number;
  source?: string;
}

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

const estimateArrivalTime = (distanceKm: number): number => {
  const averageSpeedKmph = 40;
  const minutes = (distanceKm / averageSpeedKmph) * 60;
  return Math.round(minutes * 10) / 10;
};

export const smartDispatchAmbulance = async (
  input: DispatchInput
): Promise<DispatchResult> => {
  const maxAttempts = 3;
  let attempt = 0;
  const searchedProviders: string[] = [];

  const tryDispatch = async (): Promise<DispatchResult | null> => {
    attempt++;

    const nearbyAmbulances = await Ambulance.aggregate([
      {
        $geoNear: {
          near: {
            type: 'Point',
            coordinates: [input.patientLongitude, input.patientLatitude],
          },
          distanceField: 'distance',
          maxDistance: 30000,
          spherical: true,
        },
      },
      {
        $match: {
          status: 'available',
          isActive: true,
        },
      },
      {
        $sort: { distance: 1 },
      },
      {
        $limit: 5,
      },
    ]);

    if (nearbyAmbulances.length > 0) {
      const nearest = nearbyAmbulances[0];
      const distanceKm = nearest.distance / 1000;
      const estimatedArrival = estimateArrivalTime(distanceKm);

      await Ambulance.findByIdAndUpdate(nearest._id, {
        status: 'busy',
      });

      await notifyAmbulanceDispatch(
        nearest._id.toString(),
        input.emergencyId,
        { latitude: input.patientLatitude, longitude: input.patientLongitude }
      );

      await createNotification({
        userId: input.patientId,
        type: 'ambulance_dispatched',
        title: 'Ambulance Dispatched',
        message: `Ambulance ${nearest.name} (${nearest.vehicleNumber}) has been dispatched to your location. Estimated arrival: ${estimatedArrival} minutes.`,
        data: {
          ambulanceId: nearest._id.toString(),
          driverName: nearest.driverName,
          driverPhone: nearest.driverPhone,
          estimatedArrival,
          vehicleNumber: nearest.vehicleNumber,
        },
      });

      return {
        success: true,
        ambulanceId: nearest._id.toString(),
        message: `Ambulance ${nearest.name} dispatched. Driver: ${nearest.driverName}. ETA: ${estimatedArrival} minutes.`,
        estimatedArrival,
        source: 'direct',
      };
    }

    return null;
  };

  let result = await tryDispatch();
  if (result) return result;

  const nearbyHospitals = await Hospital.aggregate([
    {
      $geoNear: {
        near: {
          type: 'Point',
          coordinates: [input.patientLongitude, input.patientLatitude],
        },
        distanceField: 'distance',
        maxDistance: 50000,
        spherical: true,
      },
    },
    {
      $match: { isActive: true },
    },
    {
      $limit: 5,
    },
  ]);

  for (const hospital of nearbyHospitals) {
    if (searchedProviders.includes(hospital._id.toString())) continue;
    searchedProviders.push(hospital._id.toString());

    const partnerAmbulances = await Ambulance.find({
      hospitalId: hospital._id,
      status: 'available',
      isActive: true,
    }).limit(3);

    for (const ambulance of partnerAmbulances) {
      const distanceKm = calculateDistance(
        input.patientLatitude,
        input.patientLongitude,
        ambulance.location.coordinates[1],
        ambulance.location.coordinates[0]
      );
      const estimatedArrival = estimateArrivalTime(distanceKm);

      await Ambulance.findByIdAndUpdate(ambulance._id, {
        status: 'busy',
      });

      await notifyAmbulanceDispatch(
        ambulance._id.toString(),
        input.emergencyId,
        { latitude: input.patientLatitude, longitude: input.patientLongitude }
      );

      await createNotification({
        userId: input.patientId,
        type: 'ambulance_dispatched_partner',
        title: 'Partner Ambulance Dispatched',
        message: `Ambulance ${ambulance.name} from ${hospital.name} dispatched. ETA: ${estimatedArrival} minutes.`,
        data: {
          ambulanceId: ambulance._id.toString(),
          driverName: ambulance.driverName,
          driverPhone: ambulance.driverPhone,
          estimatedArrival,
          hospitalName: hospital.name,
        },
      });

      try {
        await sendPushNotification(
          input.patientId,
          'Ambulance Dispatched',
          `Ambulance ${ambulance.name} dispatched from ${hospital.name}. ETA: ${estimatedArrival} min.`
        );
        await sendSMSNotification(
          input.patientPhone,
          `Ambulance ${ambulance.vehicleNumber} dispatched from ${hospital.name}. Driver: ${ambulance.driverName} (${ambulance.driverPhone}). ETA: ${estimatedArrival} min.`
        );
      } catch {
      }

      return {
        success: true,
        ambulanceId: ambulance._id.toString(),
        message: `Ambulance ${ambulance.name} from ${hospital.name} dispatched. Driver: ${ambulance.driverName}. ETA: ${estimatedArrival} minutes.`,
        estimatedArrival,
        source: `partner_hospital_${hospital.name}`,
      };
    }
  }

  await createNotification({
    userId: input.patientId,
    type: 'no_ambulance',
    title: 'No Ambulance Available',
    message:
      'Currently no ambulances are available in your area. Our team has been alerted and will assign one as soon as possible. Please try calling 108 or 102 for emergency services.',
    data: {
      emergencyId: input.emergencyId,
      emergencyType: input.emergencyType,
    },
  });

  try {
    await sendSMSNotification(
      input.patientPhone,
      `EMERGENCY: No ambulance available currently. Please call 108/102 immediately. Your emergency ID: ${input.emergencyId}. We will continue searching for available ambulances.`
    );
  } catch {
  }

  setTimeout(async () => {
    try {
      const retryResult = await tryDispatch();
      if (retryResult) {
        console.log(`[AMBULANCE SERVICE] Retry successful for emergency ${input.emergencyId}`);
      }
    } catch (error) {
      console.error(`[AMBULANCE SERVICE] Retry failed for emergency ${input.emergencyId}:`, error);
    }
  }, 30000);

  return {
    success: false,
    message:
      'No ambulances currently available. Emergency services (108/102) have been alerted. We are continuing to search for available ambulances.',
  };
};
