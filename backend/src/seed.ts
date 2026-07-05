import mongoose from 'mongoose';
import config from './config/index';
import User from './models/User';
import Hospital from './models/Hospital';
import Bed from './models/Bed';
import Doctor from './models/Doctor';
import Ambulance from './models/Ambulance';
import EmergencyRequest from './models/EmergencyRequest';
import Notification from './models/Notification';
import { UserRole } from './types/index';

const seed = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      User.deleteMany({}),
      Hospital.deleteMany({}),
      Bed.deleteMany({}),
      Doctor.deleteMany({}),
      Ambulance.deleteMany({}),
      EmergencyRequest.deleteMany({}),
      Notification.deleteMany({}),
    ]);
    console.log('Cleared existing data...');

    const admin = await User.create({
      role: UserRole.ADMIN,
      name: 'System Administrator',
      email: 'admin@healthsystem.com',
      phone: '9876543210',
      password: 'password123',
      isActive: true,
    });
    console.log(`Created admin: ${admin.name}`);

    const patients = await User.create([
      {
        role: UserRole.PATIENT,
        name: 'Rahul Sharma',
        email: 'rahul.sharma@email.com',
        phone: '9876543211',
        password: 'password123',
        location: { type: 'Point', coordinates: [72.8777, 19.0760] },
        address: 'Andheri West, Mumbai',
        emergencyContacts: [
          { name: 'Priya Sharma', phone: '9876543212', relation: 'Spouse' },
        ],
        isActive: true,
      },
      {
        role: UserRole.PATIENT,
        name: 'Anita Patel',
        email: 'anita.patel@email.com',
        phone: '9876543213',
        password: 'password123',
        location: { type: 'Point', coordinates: [72.8333, 19.0500] },
        address: 'Bandra East, Mumbai',
        emergencyContacts: [
          { name: 'Arun Patel', phone: '9876543214', relation: 'Brother' },
        ],
        isActive: true,
      },
      {
        role: UserRole.PATIENT,
        name: 'Vikram Singh',
        email: 'vikram.singh@email.com',
        phone: '9876543215',
        password: 'password123',
        location: { type: 'Point', coordinates: [72.8500, 19.1000] },
        address: 'Malad West, Mumbai',
        emergencyContacts: [],
        isActive: true,
      },
    ]);
    console.log(`Created ${patients.length} patients`);

    const hospitalData = [
      {
        name: 'Lilavati Hospital & Research Centre',
        address: 'A-791, Bandra Reclamation, Bandra West, Mumbai - 400050',
        location: { type: 'Point', coordinates: [72.8243, 19.0560] },
        rating: 4.5,
        departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Emergency Medicine', 'Oncology'],
        facilities: ['24/7 Emergency', 'ICU', 'Operation Theatre', 'Pharmacy', 'Laboratory', 'Radiology', 'Ambulance', 'Blood Bank'],
        beds: { ICU: { total: 15, available: 10 }, general: { total: 40, available: 25 }, emergency: { total: 8, available: 5 }, oxygen: { total: 20, available: 12 }, ventilator: { total: 12, available: 8 } },
        waitTimes: { average: 25, emergency: 10 },
        contactInfo: { phone: '+91-22-2675-1000', email: 'info@lilavatihospital.com', website: 'https://www.lilavatihospital.com' },
      },
      {
        name: 'Kokilaben Dhirubhai Ambani Hospital',
        address: 'Rao Saheb Achutrao Patwardhan Marg, Four Bungalows, Andheri West, Mumbai - 400053',
        location: { type: 'Point', coordinates: [72.8370, 19.1130] },
        rating: 4.7,
        departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Emergency Medicine', 'Oncology', 'Nephrology'],
        facilities: ['24/7 Emergency', 'ICU', 'Operation Theatre', 'Pharmacy', 'Laboratory', 'Radiology', 'Ambulance', 'Blood Bank', 'Dialysis'],
        beds: { ICU: { total: 20, available: 12 }, general: { total: 50, available: 30 }, emergency: { total: 10, available: 6 }, oxygen: { total: 25, available: 15 }, ventilator: { total: 15, available: 10 } },
        waitTimes: { average: 20, emergency: 8 },
        contactInfo: { phone: '+91-22-3099-9999', email: 'info@kokilabenhospital.com', website: 'https://www.kokilabenhospital.com' },
      },
      {
        name: 'SevenHills Hospital',
        address: 'Marol Maroshi Road, Andheri East, Mumbai - 400059',
        location: { type: 'Point', coordinates: [72.8689, 19.1150] },
        rating: 4.3,
        departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency Medicine', 'Pulmonology'],
        facilities: ['24/7 Emergency', 'ICU', 'Operation Theatre', 'Pharmacy', 'Laboratory', 'Radiology', 'Ambulance'],
        beds: { ICU: { total: 12, available: 8 }, general: { total: 35, available: 20 }, emergency: { total: 6, available: 4 }, oxygen: { total: 18, available: 10 }, ventilator: { total: 10, available: 6 } },
        waitTimes: { average: 30, emergency: 15 },
        contactInfo: { phone: '+91-22-6767-6767', email: 'info@sevenhillshospital.com' },
      },
      {
        name: 'Jupiter Hospital',
        address: 'SV Road, Thane West, Mumbai - 400602',
        location: { type: 'Point', coordinates: [72.9741, 19.1890] },
        rating: 4.4,
        departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Gynecology', 'Emergency Medicine', 'Gastroenterology'],
        facilities: ['24/7 Emergency', 'ICU', 'Operation Theatre', 'Pharmacy', 'Laboratory', 'Radiology', 'Ambulance', 'Blood Bank', 'Cath Lab'],
        beds: { ICU: { total: 18, available: 11 }, general: { total: 45, available: 28 }, emergency: { total: 8, available: 5 }, oxygen: { total: 22, available: 14 }, ventilator: { total: 14, available: 9 } },
        waitTimes: { average: 22, emergency: 12 },
        contactInfo: { phone: '+91-22-6199-9999', email: 'info@jupiterhospital.com', website: 'https://www.jupiterhospital.com' },
      },
      {
        name: 'Wockhardt Hospital',
        address: '1877, Dr Anandrao Nair Marg, Near Agiary, Mumbai Central, Mumbai - 400011',
        location: { type: 'Point', coordinates: [72.8197, 18.9690] },
        rating: 4.2,
        departments: ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency Medicine', 'Pulmonology', 'Nephrology'],
        facilities: ['24/7 Emergency', 'ICU', 'Operation Theatre', 'Pharmacy', 'Laboratory', 'Radiology', 'Ambulance'],
        beds: { ICU: { total: 14, available: 9 }, general: { total: 38, available: 22 }, emergency: { total: 7, available: 4 }, oxygen: { total: 20, available: 11 }, ventilator: { total: 11, available: 7 } },
        waitTimes: { average: 28, emergency: 14 },
        contactInfo: { phone: '+91-22-6619-9999', email: 'info@wockhardthospital.com' },
      },
    ];

    const createdHospitals = await Hospital.create(hospitalData);
    console.log(`Created ${createdHospitals.length} hospitals`);

    const doctorData = [
      { hospitalId: createdHospitals[0]._id, name: 'Dr. Sanjay Mehta', specialization: 'Cardiologist', experience: 18, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: true, phone: '9876543220', email: 'sanjay.mehta@lilavati.com' },
      { hospitalId: createdHospitals[0]._id, name: 'Dr. Priya Deshmukh', specialization: 'Neurologist', experience: 15, availability: true, shiftTiming: { start: '10:00', end: '18:00' }, emergencyDuty: false, phone: '9876543221', email: 'priya.deshmukh@lilavati.com' },
      { hospitalId: createdHospitals[0]._id, name: 'Dr. Rohan Joshi', specialization: 'Orthopedic Surgeon', experience: 12, availability: true, shiftTiming: { start: '08:00', end: '16:00' }, emergencyDuty: true, phone: '9876543222', email: 'rohan.joshi@lilavati.com' },
      { hospitalId: createdHospitals[0]._id, name: 'Dr. Neha Gupta', specialization: 'Pediatrician', experience: 10, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: false, phone: '9876543223', email: 'neha.gupta@lilavati.com' },

      { hospitalId: createdHospitals[1]._id, name: 'Dr. Amit Khanna', specialization: 'Cardiologist', experience: 20, availability: true, shiftTiming: { start: '08:00', end: '16:00' }, emergencyDuty: true, phone: '9876543224', email: 'amit.khanna@kokilaben.com' },
      { hospitalId: createdHospitals[1]._id, name: 'Dr. Sneha Patel', specialization: 'Neurologist', experience: 16, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: true, phone: '9876543225', email: 'sneha.patel@kokilaben.com' },
      { hospitalId: createdHospitals[1]._id, name: 'Dr. Vikram Reddy', specialization: 'Oncologist', experience: 14, availability: true, shiftTiming: { start: '10:00', end: '18:00' }, emergencyDuty: false, phone: '9876543226', email: 'vikram.reddy@kokilaben.com' },
      { hospitalId: createdHospitals[1]._id, name: 'Dr. Anjali Sharma', specialization: 'Nephrologist', experience: 11, availability: true, shiftTiming: { start: '08:00', end: '16:00' }, emergencyDuty: false, phone: '9876543227', email: 'anjali.sharma@kokilaben.com' },

      { hospitalId: createdHospitals[2]._id, name: 'Dr. Rajesh Kumar', specialization: 'Cardiologist', experience: 14, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: true, phone: '9876543228', email: 'rajesh.kumar@sevenhills.com' },
      { hospitalId: createdHospitals[2]._id, name: 'Dr. Pooja Singh', specialization: 'Pulmonologist', experience: 10, availability: true, shiftTiming: { start: '10:00', end: '18:00' }, emergencyDuty: true, phone: '9876543229', email: 'pooja.singh@sevenhills.com' },
      { hospitalId: createdHospitals[2]._id, name: 'Dr. Akash Verma', specialization: 'Orthopedic Surgeon', experience: 8, availability: true, shiftTiming: { start: '08:00', end: '16:00' }, emergencyDuty: false, phone: '9876543230', email: 'akash.verma@sevenhills.com' },

      { hospitalId: createdHospitals[3]._id, name: 'Dr. Kavita Rao', specialization: 'Gynecologist', experience: 16, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: true, phone: '9876543231', email: 'kavita.rao@jupiter.com' },
      { hospitalId: createdHospitals[3]._id, name: 'Dr. Manish Agarwal', specialization: 'Gastroenterologist', experience: 13, availability: true, shiftTiming: { start: '10:00', end: '18:00' }, emergencyDuty: false, phone: '9876543232', email: 'manish.agarwal@jupiter.com' },
      { hospitalId: createdHospitals[3]._id, name: 'Dr. Deepa Nair', specialization: 'Cardiologist', experience: 11, availability: true, shiftTiming: { start: '08:00', end: '16:00' }, emergencyDuty: true, phone: '9876543233', email: 'deepa.nair@jupiter.com' },
      { hospitalId: createdHospitals[3]._id, name: 'Dr. Suresh Iyer', specialization: 'Pediatrician', experience: 9, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: false, phone: '9876543234', email: 'suresh.iyer@jupiter.com' },

      { hospitalId: createdHospitals[4]._id, name: 'Dr. Meera Joshi', specialization: 'Neurologist', experience: 12, availability: true, shiftTiming: { start: '09:00', end: '17:00' }, emergencyDuty: true, phone: '9876543235', email: 'meera.joshi@wockhardt.com' },
      { hospitalId: createdHospitals[4]._id, name: 'Dr. Karan Thakur', specialization: 'Nephrologist', experience: 10, availability: true, shiftTiming: { start: '10:00', end: '18:00' }, emergencyDuty: false, phone: '9876543236', email: 'karan.thakur@wockhardt.com' },
      { hospitalId: createdHospitals[4]._id, name: 'Dr. Ritu Malhotra', specialization: 'Pulmonologist', experience: 8, availability: true, shiftTiming: { start: '08:00', end: '16:00' }, emergencyDuty: true, phone: '9876543237', email: 'ritu.malhotra@wockhardt.com' },
    ];

    const createdDoctors = await Doctor.create(doctorData);
    console.log(`Created ${createdDoctors.length} doctors`);

    for (const hospital of createdHospitals) {
      const hospitalDoctors = createdDoctors.filter(
        (d) => d.hospitalId.toString() === hospital._id.toString()
      );
      await Hospital.findByIdAndUpdate(hospital._id, {
        $push: { doctors: { $each: hospitalDoctors.map((d) => d._id) } },
      });
    }

    const bedEntries = [];
    for (const hospital of createdHospitals) {
      const bedTypes = [
        { type: 'ICU', total: 15, available: 10, ratePerDay: 5000 },
        { type: 'general', total: 40, available: 25, ratePerDay: 2000 },
        { type: 'emergency', total: 8, available: 5, ratePerDay: 3000 },
        { type: 'oxygen', total: 20, available: 12, ratePerDay: 3500 },
        { type: 'ventilator', total: 12, available: 8, ratePerDay: 8000 },
      ];

      for (const bed of bedTypes) {
        bedEntries.push({
          hospitalId: hospital._id,
          type: bed.type,
          total: bed.total,
          available: bed.available,
          ratePerDay: bed.ratePerDay,
          icuDetails: bed.type === 'ICU' ? { ventilatorAvailable: true, dialysisAvailable: true, monitorType: 'Multiparameter' } : undefined,
          isActive: true,
        });
      }
    }
    const createdBeds = await Bed.create(bedEntries);
    console.log(`Created ${createdBeds.length} bed entries`);

    const ambulanceData = [
      { name: 'City Lifeline-1', driverName: 'Mohan Singh', driverPhone: '9876543240', vehicleNumber: 'MH-01-AB-1234', location: { type: 'Point', coordinates: [72.8500, 19.0700] }, status: 'available', hospitalId: createdHospitals[0]._id, equipment: ['Stretcher', 'Oxygen Cylinder', 'Defibrillator', 'First Aid Kit'] },
      { name: 'City Lifeline-2', driverName: 'Suresh Patil', driverPhone: '9876543241', vehicleNumber: 'MH-01-AB-1235', location: { type: 'Point', coordinates: [72.8600, 19.0900] }, status: 'available', hospitalId: createdHospitals[1]._id, equipment: ['Stretcher', 'Oxygen Cylinder', 'Defibrillator', 'First Aid Kit', 'Ventilator'] },
      { name: 'Rapid Response-1', driverName: 'Dinesh Yadav', driverPhone: '9876543242', vehicleNumber: 'MH-01-CD-5678', location: { type: 'Point', coordinates: [72.8300, 19.0400] }, status: 'busy', hospitalId: createdHospitals[2]._id, equipment: ['Stretcher', 'Oxygen Cylinder', 'Defibrillator'] },
      { name: 'MediExpress-1', driverName: 'Ramesh Gupta', driverPhone: '9876543243', vehicleNumber: 'MH-02-EF-9012', location: { type: 'Point', coordinates: [72.9000, 19.1200] }, status: 'available', hospitalId: createdHospitals[3]._id, equipment: ['Stretcher', 'Oxygen Cylinder', 'Defibrillator', 'First Aid Kit', 'Splints'] },
      { name: 'LifeSaver-1', driverName: 'Ganesh Kamath', driverPhone: '9876543244', vehicleNumber: 'MH-01-GH-3456', location: { type: 'Point', coordinates: [72.8100, 18.9800] }, status: 'offline', hospitalId: createdHospitals[4]._id, equipment: ['Stretcher', 'Oxygen Cylinder'] },
    ];

    const createdAmbulances = await Ambulance.create(ambulanceData);
    console.log(`Created ${createdAmbulances.length} ambulances`);

    const emergencyRequests = [
      {
        patientId: patients[0]._id,
        patientName: 'Rahul Sharma',
        type: 'Cardiac Arrest',
        description: 'Severe chest pain and difficulty breathing for past 30 minutes. Patient has history of heart disease.',
        location: { type: 'Point', coordinates: [72.8777, 19.0760] },
        status: 'inProgress' as const,
        hospitalId: createdHospitals[1]._id,
        ambulanceId: createdAmbulances[2]._id,
        doctorId: createdDoctors[0]._id,
        bedType: 'ICU',
        priority: 'critical' as const,
        aiScore: 9,
      },
      {
        patientId: patients[1]._id,
        patientName: 'Anita Patel',
        type: 'Accident',
        description: 'Road traffic accident. Patient has leg fracture and minor head injury. Conscious and stable.',
        location: { type: 'Point', coordinates: [72.8333, 19.0500] },
        status: 'pending' as const,
        bedType: 'emergency',
        priority: 'high' as const,
        aiScore: 7,
      },
      {
        patientId: patients[2]._id,
        patientName: 'Vikram Singh',
        type: 'High Fever',
        description: 'Persistent high fever of 104°F for 3 days with body aches and fatigue.',
        location: { type: 'Point', coordinates: [72.8500, 19.1000] },
        status: 'completed' as const,
        hospitalId: createdHospitals[0]._id,
        bedType: 'general',
        priority: 'medium' as const,
        aiScore: 4,
      },
    ];

    const createdEmergencies = await EmergencyRequest.create(emergencyRequests);
    console.log(`Created ${createdEmergencies.length} emergency requests`);

    console.log('\n========================================');
    console.log('  Database seeded successfully!');
    console.log('========================================');
    console.log('\nLogin Credentials:');
    console.log('  Admin:  admin@healthsystem.com / password123');
    console.log('  Patient: rahul.sharma@email.com / password123');
    console.log('  Patient: anita.patel@email.com / password123');
    console.log('  Patient: vikram.singh@email.com / password123');
    console.log('\nSummary:');
    console.log(`  • 1 Admin`);
    console.log(`  • 3 Patients`);
    console.log(`  • 5 Hospitals`);
    console.log(`  • ${createdDoctors.length} Doctors`);
    console.log(`  • ${createdBeds.length} Bed entries`);
    console.log(`  • ${createdAmbulances.length} Ambulances`);
    console.log(`  • ${createdEmergencies.length} Emergency requests`);
    console.log('========================================\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seed();
