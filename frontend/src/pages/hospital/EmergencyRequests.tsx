import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertCircle, Heart, Thermometer, Droplets, Wind, Clock, MapPin, User, Phone, Stethoscope, Check, X, ChevronDown, ChevronUp, Ambulance,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { emergencyRequests } from '@/data/mockData'
import { formatDate, formatTime } from '@/lib/utils'
import type { EmergencyRequest, EmergencySeverity, RequestStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const severityColors: Record<EmergencySeverity, { bg: string; text: string; border: string; glow: string; icon: any }> = {
  critical: { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/20', glow: 'shadow-red-500/20', icon: AlertCircle },
  urgent: { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/20', glow: 'shadow-amber-500/20', icon: AlertCircle },
  moderate: { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/20', glow: 'shadow-blue-500/20', icon: AlertCircle },
  low: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-emerald-500/20', glow: 'shadow-emerald-500/20', icon: AlertCircle },
}

const statusColors: Record<RequestStatus, string> = {
  pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  accepted: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  en_route: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  arrived: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  cancelled: 'bg-muted text-muted-foreground border-white/10',
}

const tabs = [
  { value: 'all', label: 'All Requests' },
  { value: 'pending', label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'en_route', label: 'En Route' },
  { value: 'completed', label: 'Completed' },
]

export default function HospitalEmergencyRequests() {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = activeTab === 'all' ? emergencyRequests : emergencyRequests.filter(r => r.status === activeTab)

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Emergency Requests</h1>
          <p className="text-muted-foreground mt-1">Manage and respond to emergency requests</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="destructive" size="lg" className="text-sm px-4 py-1.5">
            <AlertCircle className="h-4 w-4 mr-1.5" />
            {emergencyRequests.filter(r => r.status === 'pending' || r.status === 'accepted').length} Active
          </Badge>
        </div>
      </motion.div>

      <motion.div variants={item} className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.value} onClick={() => setActiveTab(tab.value)} className={cn('relative px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap', activeTab === tab.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {activeTab === tab.value && <motion.div layoutId="emergency-tab" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((req, idx) => {
            const sev = severityColors[req.severity]
            const PriorityIcon = sev.icon
            const isExpanded = expanded === req._id

            return (
              <motion.div key={req._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: idx * 0.04 }}>
                <Card className={cn('border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden', sev.glow)}>
                  <CardContent className="p-0">
                    <div className="p-5 cursor-pointer" onClick={() => setExpanded(isExpanded ? null : req._id)}>
                      <div className="flex items-start gap-4">
                        <div className={cn('p-3 rounded-xl shrink-0 relative', sev.bg, sev.border, 'border')}>
                          <PriorityIcon className={cn('h-5 w-5', sev.text)} />
                          {req.severity === 'critical' && (
                            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500">
                              <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{req.patientName}</h3>
                            <Badge variant={req.severity === 'critical' ? 'destructive' : req.severity === 'urgent' ? 'warning' : req.severity === 'moderate' ? 'info' : 'success'} size="sm" className="capitalize">{req.severity}</Badge>
                            <Badge variant={req.status === 'en_route' ? 'warning' : req.status === 'accepted' ? 'info' : req.status === 'completed' ? 'success' : 'default'} size="sm">{req.status.replace('_', ' ')}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground capitalize mb-2">{req.emergencyType} • Age {req.patientAge} • {req.patientGender}</p>
                          <p className="text-sm line-clamp-2">{req.description}</p>

                          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDate(req.createdAt)} • {formatTime(req.createdAt)}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{req.location.address}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 shrink-0">
                          {isExpanded ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                        </div>
                      </div>

                      {req.vitals && (
                        <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
                          {req.vitals.heartRate && <VitalBadge icon={<Heart className="h-3.5 w-3.5" />} label="HR" value={`${req.vitals.heartRate} bpm`} color="text-red-500" />}
                          {req.vitals.bloodPressure && <VitalBadge icon={<Droplets className="h-3.5 w-3.5" />} label="BP" value={req.vitals.bloodPressure} color="text-blue-500" />}
                          {req.vitals.oxygenLevel && <VitalBadge icon={<Wind className="h-3.5 w-3.5" />} label="SpO2" value={`${req.vitals.oxygenLevel}%`} color="text-emerald-500" />}
                          {req.vitals.temperature && <VitalBadge icon={<Thermometer className="h-3.5 w-3.5" />} label="Temp" value={`${req.vitals.temperature}°C`} color="text-amber-500" />}
                        </div>
                      )}
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                          <div className="px-5 pb-5 space-y-4 border-t border-white/10 pt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Location Details</p>
                                <div className="h-40 rounded-xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-white/10 flex items-center justify-center">
                                  <div className="text-center">
                                    <MapPin className="h-8 w-8 text-blue-500 mx-auto mb-1" />
                                    <p className="text-xs text-muted-foreground">Map Preview</p>
                                    <p className="text-[10px] text-muted-foreground">{req.location.lat.toFixed(4)}, {req.location.lng.toFixed(4)}</p>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</p>
                                <div className="flex flex-wrap gap-2">
                                  <Button variant="gradient" size="sm"><Check className="h-3.5 w-3.5 mr-1.5" />Accept</Button>
                                  <Button variant="destructive" size="sm"><X className="h-3.5 w-3.5 mr-1.5" />Reject</Button>
                                  <Button variant="outline" size="sm"><Ambulance className="h-3.5 w-3.5 mr-1.5" />Assign Ambulance</Button>
                                  <Button variant="outline" size="sm"><Stethoscope className="h-3.5 w-3.5 mr-1.5" />Assign Doctor</Button>
                                </div>
                                {req.assignedDoctor && (
                                  <div className="flex items-center gap-2 p-2 rounded-lg bg-white/20 dark:bg-white/[0.02] text-sm">
                                    <Stethoscope className="h-4 w-4 text-emerald-500" />
                                    <span>Assigned: Dr. {typeof req.assignedDoctor === 'object' ? req.assignedDoctor.name : req.assignedDoctor}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

function VitalBadge({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/20 dark:bg-white/[0.02] border border-white/10">
      <span className={color}>{icon}</span>
      <span className="text-[10px] text-muted-foreground">{label}</span>
      <span className={cn('text-xs font-semibold', color)}>{value}</span>
    </div>
  )
}
