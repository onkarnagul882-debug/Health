import Notification from '../models/Notification';

interface NotificationInput {
  userId: string;
  type: string;
  title: string;
  message: string;
  data?: Record<string, unknown>;
}

export const createNotification = async (input: NotificationInput) => {
  try {
    const notification = await Notification.create({
      userId: input.userId,
      type: input.type,
      title: input.title,
      message: input.message,
      data: input.data || {},
    });
    return notification;
  } catch (error) {
    console.error('Create notification error:', error);
    throw error;
  }
};

export const sendPushNotification = async (userId: string, title: string, body: string): Promise<void> => {
  try {
    console.log(`[PUSH] To user ${userId}: ${title} - ${body}`);
  } catch (error) {
    console.error('Push notification error:', error);
  }
};

export const sendEmailNotification = async (email: string, subject: string, htmlContent: string): Promise<void> => {
  try {
    console.log(`[EMAIL] To ${email}: ${subject}`);
    console.log(`[EMAIL] Body: ${htmlContent.substring(0, 100)}...`);
  } catch (error) {
    console.error('Email notification error:', error);
  }
};

export const sendSMSNotification = async (phone: string, message: string): Promise<void> => {
  try {
    console.log(`[SMS] To ${phone}: ${message}`);
  } catch (error) {
    console.error('SMS notification error:', error);
  }
};

export const notifyEmergencyTeam = async (
  hospitalId: string,
  emergencyId: string,
  patientName: string,
  patientLocation: { latitude: number; longitude: number },
  emergencyType: string
): Promise<void> => {
  try {
    console.log(`[EMERGENCY TEAM] Hospital ${hospitalId} notified for emergency ${emergencyId}`);
    console.log(`[EMERGENCY TEAM] Patient: ${patientName}, Type: ${emergencyType}`);
    console.log(`[EMERGENCY TEAM] Location: ${patientLocation.latitude}, ${patientLocation.longitude}`);
  } catch (error) {
    console.error('Emergency team notification error:', error);
  }
};

export const notifyAmbulanceDispatch = async (
  ambulanceId: string,
  emergencyId: string,
  patientLocation: { latitude: number; longitude: number }
): Promise<void> => {
  try {
    console.log(`[AMBULANCE DISPATCH] Ambulance ${ambulanceId} dispatched to emergency ${emergencyId}`);
    console.log(`[AMBULANCE DISPATCH] Patient location: ${patientLocation.latitude}, ${patientLocation.longitude}`);
  } catch (error) {
    console.error('Ambulance dispatch notification error:', error);
  }
};
