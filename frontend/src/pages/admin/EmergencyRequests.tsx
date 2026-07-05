import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, Heart, Thermometer, Wind, Droplets, Clock, MapPin, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { emergencyRequests } from '@/data/mockData'
import { formatDate, formatTime } from '@/lib/utils'
import type { EmergencySeverity, RequestStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const severityColors: Record<EmergencySeverity, { bg: string; text: string; border: string; glow: string }> = {
  critical: { bg: 'bg-red-500/10', text: 'text-red-500', border: 'border-red-500/20', glow: 'shadow-red-500/20' },
  urgent: { bg: 'bg-amber-500/10', text: 'text-amber-500', border: 'border-amber-500/20', glow: 'shadow-amber-500/20' },
  moderate: { bg: 'bg-blue-500/10', text: 'text-blue-500', border: 'border-blue-500/20', glow: 'shadow-blue-500/20' },
  low: { bg: 'bg-emerald-500/10', text: 'text-emerald-500', border: 'border-emerald-500/20', glow: 'shadow-emerald-500/20' },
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
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export default function AdminEmergencyRequests() {
  const [activeTab, setActiveTab] = useState('all')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = activeTab === 'all' ? emergencyRequests
    : activeTab === 'active' ? emergencyRequests.filter(r => r.status !== 'completed' && r.status !== 'cancelled')
    : emergencyRequests.filter(r => r.status === activeTab)

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Emergency Requests</h1>
          <p className="text-muted-foreground mt-1">Monitor all emergency requests across the platform</p>
        </div>
        <Badge variant="destructive" size="lg"><AlertCircle className="h-4 w-4 mr-1.5" />{emergencyRequests.filter(r => r.status !== 'completed' && r.status !== 'cancelled').length} Active</Badge>
      </motion.div>

      <motion.div variants={item} className="flex gap-1 bg-muted/50 p-1 rounded-xl">
        {tabs.map(tab => (
          <button key={tab.value} onClick={() => setActiveTab(tab.value)} className={cn('relative px-4 py-2 text-sm font-medium rounded-lg transition-all', activeTab === tab.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {activeTab === tab.value && <motion.div layoutId="admin-ertab" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((req, idx) => {
            const sev = severityColors[req.severity]
            const isExpanded = expanded === req._id
            return (
              <motion.div key={req._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: idx * 0.04 }}>
                <Card className={cn('border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden', sev.glow)}>
                  <CardContent className="p-0">
                    <div className="p-5 cursor-pointer" onClick={() => setExpanded(isExpanded ? null : req._id)}>
                      <div className="flex items-start gap-4">
                        <div className={cn('p-3 rounded-xl shrink-0 relative border', sev.bg, sev.border)}>
                          <AlertCircle className={cn('h-5 w-5', sev.text)} />
                          {req.severity === 'critical' && <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"><span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" /></span>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{req.patientName}</h3>
                            <Badge variant={req.severity === 'critical' ? 'destructive' : req.severity === 'urgent' ? 'warning' : 'info'} size="sm" className="capitalize">{req.severity}</Badge>
                            <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border', statusColors[req.status])}>{req.status.replace('_', ' ')}</span>
                          </div>
                          <p className="text-sm text-muted-foreground capitalize mb-1">{req.emergencyType} • Age {req.patientAge} • {req.patientGender}</p>
                          <p className="text-sm line-clamp-2">{req.description}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span><Clock className="h-3 w-3 inline mr-0.5" />{formatDate(req.createdAt)} • {formatTime(req.createdAt)}</span>
                            <span><MapPin className="h-3 w-3 inline mr-0.5" />{req.location.address}</span>
                          </div>
                        </div>
                        {isExpanded ? <ChevronUp className="h-5 w-5 text-muted-foreground shrink-0" /> : <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />}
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
                          <div className="px-5 pb-5 space-y-3 border-t border-white/10 pt-4">
                            <div className="grid grid-cols-2 gap-3">
                              {[
                                { label: 'Patient', value: req.patientName },
                                { label: 'Age', value: req.patientAge.toString() },
                                { label: 'Gender', value: req.patientGender },
                                { label: 'Type', value: req.emergencyType },
                                { label: 'Status', value: req.status.replace('_', ' ') },
                                { label: 'Location', value: req.location.address },
                              ].map((info, i) => (
                                <div key={i} className="p-2 rounded-lg bg-white/20 dark:bg-white/[0.02]">
                                  <p className="text-[10px] text-muted-foreground">{info.label}</p>
                                  <p className="text-xs font-medium capitalize">{info.value}</p>
                                </div>
                              ))}
                            </div>
                            <div className="flex gap-2 pt-1">
                              <Button variant="gradient" size="sm">Assign Hospital</Button>
                              <Button variant="outline" size="sm">View Details</Button>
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
