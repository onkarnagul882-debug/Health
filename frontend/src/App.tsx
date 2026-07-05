import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { AuthLayout } from '@/components/layout/AuthLayout'
import Login from '@/pages/auth/Login'
import Register from '@/pages/auth/Register'
import NotFound from '@/pages/NotFound'

import PatientDashboard from '@/pages/patient/Dashboard'
import NearbyHospitals from '@/pages/patient/NearbyHospitals'
import HospitalDetails from '@/pages/patient/HospitalDetails'
import Emergency from '@/pages/patient/Emergency'
import AIRecommendation from '@/pages/patient/AIRecommendation'
import Ambulance from '@/pages/patient/Ambulance'
import MyRequests from '@/pages/patient/MyRequests'
import SOS from '@/pages/patient/SOS'
import VoiceAssistant from '@/pages/patient/VoiceAssistant'
import PatientProfile from '@/pages/patient/Profile'
import PatientSettings from '@/pages/patient/Settings'

import HospitalDashboard from '@/pages/hospital/Dashboard'
import HospitalBeds from '@/pages/hospital/Beds'
import HospitalDoctors from '@/pages/hospital/Doctors'
import HospitalEmergencyRequests from '@/pages/hospital/EmergencyRequests'
import HospitalAmbulances from '@/pages/hospital/Ambulances'
import HospitalReports from '@/pages/hospital/Reports'
import HospitalSettingsPage from '@/pages/hospital/Settings'

import AmbulanceDashboard from '@/pages/ambulance/Dashboard'
import AmbulanceRequests from '@/pages/ambulance/Requests'

import AdminDashboard from '@/pages/admin/Dashboard'
import AdminUsers from '@/pages/admin/Users'
import AdminHospitals from '@/pages/admin/Hospitals'
import AdminDoctors from '@/pages/admin/Doctors'
import AdminBeds from '@/pages/admin/Beds'
import AdminAmbulances from '@/pages/admin/Ambulances'
import AdminEmergencyRequests from '@/pages/admin/EmergencyRequests'
import AdminAnalytics from '@/pages/admin/Analytics'
import AdminReports from '@/pages/admin/Reports'
import AdminSettingsPage from '@/pages/admin/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
        <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />

        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<PatientDashboard />} />
          <Route path="/nearby-hospitals" element={<NearbyHospitals />} />
          <Route path="/hospital/:id" element={<HospitalDetails />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/ai-recommendation" element={<AIRecommendation />} />
          <Route path="/ambulance" element={<Ambulance />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/voice-assistant" element={<VoiceAssistant />} />
          <Route path="/profile" element={<PatientProfile />} />
          <Route path="/settings" element={<PatientSettings />} />

          <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
          <Route path="/hospital/beds" element={<HospitalBeds />} />
          <Route path="/hospital/doctors" element={<HospitalDoctors />} />
          <Route path="/hospital/emergency-requests" element={<HospitalEmergencyRequests />} />
          <Route path="/hospital/ambulances" element={<HospitalAmbulances />} />
          <Route path="/hospital/reports" element={<HospitalReports />} />
          <Route path="/hospital/settings" element={<HospitalSettingsPage />} />

          <Route path="/ambulance/dashboard" element={<AmbulanceDashboard />} />
          <Route path="/ambulance/requests" element={<AmbulanceRequests />} />

          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/hospitals" element={<AdminHospitals />} />
          <Route path="/admin/doctors" element={<AdminDoctors />} />
          <Route path="/admin/beds" element={<AdminBeds />} />
          <Route path="/admin/ambulances" element={<AdminAmbulances />} />
          <Route path="/admin/emergency-requests" element={<AdminEmergencyRequests />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
