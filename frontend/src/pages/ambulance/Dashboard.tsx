import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Truck, MapPin, Clock, User, Phone, Heart, Stethoscope, Navigation, Check, X, AlertCircle, Activity,
  Thermometer, Wind, Droplets, ArrowRight, Hospital,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { ambulances, emergencyRequests } from '@/data/mockData'
import { formatDate, formatTime, getInitials } from '@/lib/utils'
import type { AmbulanceStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const statusOptions: { value: AmbulanceStatus; label: string; color: string; icon: any }[] = [
  { value: 'available', label: 'Available', color: 'from-emerald-500 to-emerald-600', icon: Check },
  { value: 'en_route', label: 'En Route', color: 'from-blue-500 to-blue-600', icon: Navigation },
  { value: 'offline', label: 'Offline', color: 'from-muted-foreground to-muted-foreground', icon: X },
]

export default function AmbulanceDashboard() {
  const [status, setStatus] = useState<AmbulanceStatus>('available')
  const currentAmbulance = ambulances[0]
  const currentRequest = emergencyRequests[0]

  const activeStatus = statusOptions.find(s => s.value === status)!

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Ambulance Dashboard</h1>
          <p className="text-muted-foreground mt-1">Vehicle: {currentAmbulance.vehicleNumber}</p>
        </div>
      </motion.div>

      <motion.div variants={item} className="flex flex-col lg:flex-row gap-4">
        <Card className="flex-1 border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-4">Status</p>
            <div className="grid grid-cols-3 gap-3">
              {statusOptions.map(opt => {
                const StatusIcon = opt.icon
                const isActive = status === opt.value
                return (
                  <motion.button
                    key={opt.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStatus(opt.value)}
                    className={cn(
                      'relative flex flex-col items-center gap-2 p-5 rounded-2xl border transition-all duration-300',
                      isActive
                        ? `bg-gradient-to-br ${opt.color} text-white shadow-lg border-transparent`
                        : 'bg-white/20 dark:bg-white/[0.02] border-white/10 hover:border-white/20'
                    )}
                  >
                    {isActive && (
                      <motion.div layoutId="status-bg" className="absolute inset-0 rounded-2xl bg-gradient-to-br" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <StatusIcon className={cn('h-8 w-8', isActive ? 'text-white' : 'text-muted-foreground')} />
                      <span className={cn('text-sm font-semibold', isActive ? 'text-white' : '')}>{opt.label}</span>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="flex-1 border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardContent className="p-6">
            <p className="text-sm font-medium text-muted-foreground mb-4">Quick Stats</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Trip Duration', value: '4h 32m', icon: Clock, color: 'text-blue-500' },
                { label: 'Distance Today', value: '47 km', icon: Navigation, color: 'text-emerald-500' },
                { label: 'Patients Today', value: '3', icon: User, color: 'text-amber-500' },
                { label: 'Avg Response', value: '8 min', icon: Activity, color: 'text-purple-500' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div className={cn('p-2 rounded-lg', s.color.replace('text-', 'bg-').replace('500', '500/10'))}>
                    <s.icon className={cn('h-4 w-4', s.color)} />
                  </div>
                  <div>
                    <p className="text-lg font-bold">{s.value}</p>
                    <p className="text-[10px] text-muted-foreground">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={item}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertCircle className="h-5 w-5 text-red-500" />
              Current Request
            </CardTitle>
            <Badge variant="destructive" size="sm" className="text-xs"><Activity className="h-3 w-3 mr-1 animate-pulse" />LIVE</Badge>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="space-y-4 lg:col-span-2">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-red-500/5 to-amber-500/5 border border-red-500/10">
                  <div className="p-3 rounded-xl bg-red-500/10">
                    <AlertCircle className="h-6 w-6 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold">{currentRequest.patientName}</h3>
                      <Badge variant="destructive" size="sm" className="capitalize">{currentRequest.severity}</Badge>
                      <Badge variant="warning" size="sm" className="capitalize">{currentRequest.status.replace('_', ' ')}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground capitalize">{currentRequest.emergencyType} • Age {currentRequest.patientAge} • {currentRequest.patientGender}</p>
                    <p className="text-sm mt-1">{currentRequest.description}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{currentRequest.location.address}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatTime(currentRequest.createdAt)}</span>
                    </div>
                  </div>
                </div>

                {currentRequest.vitals && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {currentRequest.vitals.heartRate && (
                      <div className="p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2 mb-1"><Heart className="h-4 w-4 text-red-500" /><span className="text-[10px] text-muted-foreground">Heart Rate</span></div>
                        <p className="text-lg font-bold text-red-500">{currentRequest.vitals.heartRate} <span className="text-xs font-normal text-muted-foreground">bpm</span></p>
                      </div>
                    )}
                    {currentRequest.vitals.bloodPressure && (
                      <div className="p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2 mb-1"><Droplets className="h-4 w-4 text-blue-500" /><span className="text-[10px] text-muted-foreground">Blood Pressure</span></div>
                        <p className="text-lg font-bold text-blue-500">{currentRequest.vitals.bloodPressure}</p>
                      </div>
                    )}
                    {currentRequest.vitals.oxygenLevel && (
                      <div className="p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2 mb-1"><Wind className="h-4 w-4 text-emerald-500" /><span className="text-[10px] text-muted-foreground">SpO2</span></div>
                        <p className="text-lg font-bold text-emerald-500">{currentRequest.vitals.oxygenLevel}<span className="text-xs font-normal text-muted-foreground">%</span></p>
                      </div>
                    )}
                    {currentRequest.vitals.temperature && (
                      <div className="p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                        <div className="flex items-center gap-2 mb-1"><Thermometer className="h-4 w-4 text-amber-500" /><span className="text-[10px] text-muted-foreground">Temperature</span></div>
                        <p className="text-lg font-bold text-amber-500">{currentRequest.vitals.temperature}<span className="text-xs font-normal text-muted-foreground">°C</span></p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button variant="gradient" size="lg" className="flex-1"><Navigation className="h-5 w-5 mr-2" />Start Navigation</Button>
                  <Button variant="outline" size="lg"><Phone className="h-5 w-5" /></Button>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Route Map</p>
                <div className="h-64 rounded-2xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-white/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-10 w-10 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm font-medium">Map View</p>
                    <p className="text-xs text-muted-foreground mt-1">Turn-by-turn navigation</p>
                    <div className="flex items-center justify-center gap-2 mt-3 text-xs">
                      <Badge variant="info" size="sm">3.2 km</Badge>
                      <Badge variant="warning" size="sm">8 min ETA</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/5 to-blue-500/5 border border-emerald-500/10">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Destination</p>
                  <div className="flex items-start gap-3">
                    <Hospital className="h-5 w-5 text-emerald-500 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">Lilavati Hospital</p>
                      <p className="text-xs text-muted-foreground">Bandra Reclamation, Mumbai</p>
                      <p className="text-xs text-muted-foreground mt-1">Available Beds: 42</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
