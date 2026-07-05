import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HeartPulse,
  Activity,
  AlertTriangle,
  Clock,
  MapPin,
  Ambulance,
  Building2,
  Stethoscope,
  Phone,
  XCircle,
  ChevronDown,
  ChevronUp,
  Heart,
  Droplets,
  Wind,
  Thermometer,
  Timer,
  Calendar,
  Search,
  Navigation,
  Brain,
  Baby,
  Gauge,
  Ban,
  CheckCircle2,
  Inbox,
  Sparkles,
  Shield,
  Footprints,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { formatDate, formatTime, formatDateTime } from '@/lib/utils'
import {
  emergencyRequests,
  getHospitalById,
  getDoctorById,
  getAmbulanceById,
} from '@/data/mockData'
import type { EmergencyRequest, EmergencyType, EmergencySeverity, RequestStatus } from '@/types'

const tabs = [
  { value: 'all', label: 'All Requests' },
  { value: 'pending', label: 'Pending' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

const severityColors: Record<EmergencySeverity, string> = {
  critical: 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30',
  urgent: 'bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30',
  moderate: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30',
}

const severityGlowColors: Record<EmergencySeverity, string> = {
  critical: 'shadow-red-500/20',
  urgent: 'shadow-orange-500/20',
  moderate: 'shadow-yellow-500/20',
  low: 'shadow-green-500/20',
}

const statusSteps: { key: RequestStatus; label: string }[] = [
  { key: 'pending', label: 'Pending' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'en_route', label: 'En Route' },
  { key: 'arrived', label: 'Arrived' },
  { key: 'completed', label: 'Completed' },
]

const emergencyIcons: Record<EmergencyType, typeof HeartPulse> = {
  cardiac: HeartPulse,
  stroke: Brain,
  trauma: Activity,
  respiratory: Gauge,
  neurological: Brain,
  maternal: Heart,
  pediatric: Heart,
  burn: AlertTriangle,
  poisoning: AlertTriangle,
  other: Activity,
}

const statusColors: Record<RequestStatus, string> = {
  pending: 'bg-yellow-500',
  accepted: 'bg-blue-500',
  en_route: 'bg-indigo-500',
  arrived: 'bg-purple-500',
  completed: 'bg-emerald-500',
  cancelled: 'bg-red-500',
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] as const } },
}

function getStatusIndex(status: RequestStatus) {
  if (status === 'cancelled') return -1
  return statusSteps.findIndex((s) => s.key === status)
}

export default function MyRequests() {
  const [activeTab, setActiveTab] = useState('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    let list = [...emergencyRequests]
    if (activeTab !== 'all') {
      if (activeTab === 'active') {
        list = list.filter((r) => ['pending', 'accepted', 'en_route', 'arrived'].includes(r.status))
      } else {
        list = list.filter((r) => r.status === activeTab)
      }
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      list = list.filter((r) =>
        r.patientName.toLowerCase().includes(q) ||
        r.emergencyType.toLowerCase().includes(q) ||
        r.location.address.toLowerCase().includes(q)
      )
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }, [activeTab, searchQuery])

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      {/* Header */}
      <motion.div variants={cardVariants} className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">My Requests</h1>
          <p className="text-muted-foreground/70 text-sm mt-1.5">Track and manage your emergency requests</p>
        </div>
        <div className="relative w-full lg:w-72 group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60 group-focus-within:text-blue-500 transition-colors" />
          <input
            placeholder="Search requests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-2xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
          />
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={cardVariants}>
        <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 backdrop-blur-xl">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value
            const count = tab.value === 'all'
              ? emergencyRequests.length
              : tab.value === 'active'
                ? emergencyRequests.filter((r) => ['pending', 'accepted', 'en_route', 'arrived'].includes(r.status)).length
                : emergencyRequests.filter((r) => r.status === tab.value).length
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300',
                  isActive
                    ? 'bg-white/60 dark:bg-white/10 text-foreground shadow-lg shadow-black/5'
                    : 'text-muted-foreground/70 hover:text-foreground hover:bg-white/20 dark:hover:bg-white/[0.04]'
                )}
              >
                {tab.label}
                <span className={cn(
                  'ml-1.5 text-xs px-1.5 py-0.5 rounded-full transition-all',
                  isActive ? 'bg-blue-500/10 text-blue-500' : 'bg-muted-foreground/10'
                )}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Request Cards */}
      <motion.div variants={containerVariants} className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((req) => (
            <motion.div
              key={req._id}
              layout
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
            >
              <Card className={cn(
                'overflow-hidden border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl transition-all duration-500',
                expandedId === req._id ? 'shadow-2xl' : 'shadow-md hover:shadow-xl'
              )}>
                <CardContent className="p-0">
                  {/* Main Row */}
                  <motion.div
                    className="p-5 lg:p-6 cursor-pointer"
                    onClick={() => toggleExpand(req._id)}
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                  >
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div className={cn(
                        'p-3.5 rounded-2xl shadow-lg transition-all duration-300',
                        severityColors[req.severity].split(' ')[0],
                        severityGlowColors[req.severity]
                      )}>
                        {(() => {
                          const Icon = emergencyIcons[req.emergencyType] || Activity
                          return <Icon className="h-5 w-5" />
                        })()}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <h3 className="text-base font-semibold">{req.patientName}</h3>
                              <Badge
                                variant={req.severity === 'critical' ? 'destructive' : req.severity === 'urgent' ? 'warning' : 'info'}
                                size="sm"
                                className="text-[10px]"
                              >
                                {req.severity}
                              </Badge>
                              <span className="text-xs text-muted-foreground/60">
                                <Calendar className="h-3 w-3 inline mr-0.5" />
                                Age: {req.patientAge}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground/80 mt-0.5 capitalize flex items-center gap-1.5">
                              <Sparkles className="h-3 w-3 text-blue-400" />
                              {req.emergencyType.replace('_', ' ')}
                            </p>
                          </div>

                          {/* Status Badge */}
                          <div className="flex items-center gap-3">
                            <Badge
                              variant={req.status === 'pending' ? 'warning' : req.status === 'cancelled' ? 'destructive' : req.status === 'completed' ? 'success' : 'info'}
                              size="md"
                              className="text-xs capitalize shadow-lg"
                            >
                              {req.status === 'en_route' ? 'En Route' : req.status}
                            </Badge>
                            <div className="text-muted-foreground/40 lg:hidden">
                              {expandedId === req._id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </div>
                          </div>
                        </div>

                        {/* Bottom row */}
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2.5 text-xs text-muted-foreground/70">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-3 w-3 text-blue-400" />
                            {formatDate(req.createdAt)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3 text-amber-400" />
                            {formatTime(req.createdAt)}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-3 w-3 text-red-400" />
                            {req.location.address}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Footprints className="h-3 w-3 text-purple-400" />
                            ID: {req._id.slice(-6).toUpperCase()}
                          </span>
                        </div>
                      </div>

                      {/* Expand indicator (desktop) */}
                      <div className="hidden lg:flex text-muted-foreground/40">
                        {expandedId === req._id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </div>
                    </div>
                  </motion.div>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {expandedId === req._id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden border-t border-white/10 dark:border-white/5"
                      >
                        <div className="p-5 lg:p-6 space-y-5">
                          {/* Progress Indicator */}
                          {req.status !== 'cancelled' && (
                            <div className="space-y-3">
                              <p className="text-xs font-semibold text-muted-foreground/70 uppercase tracking-[0.1em]">Progress</p>
                              <div className="flex items-center gap-0">
                                {statusSteps.map((step, i) => {
                                  const currentIdx = getStatusIndex(req.status)
                                  const isCompleted = currentIdx >= i
                                  const isCurrent = currentIdx === i
                                  return (
                                    <div key={step.key} className="flex items-center flex-1">
                                      <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: i * 0.1, type: 'spring' }}
                                        className={cn(
                                          'flex items-center justify-center h-8 w-8 rounded-full text-xs font-bold border-2 transition-all flex-shrink-0',
                                          isCompleted
                                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                                            : isCurrent
                                              ? 'border-blue-500 text-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20 animate-pulse'
                                              : 'border-white/20 dark:border-white/10 text-muted-foreground/50 bg-white/20 dark:bg-white/[0.02]'
                                        )}
                                      >
                                        {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                                      </motion.div>
                                      {i < statusSteps.length - 1 && (
                                        <div className={cn(
                                          'h-0.5 flex-1 mx-1.5 rounded-full',
                                          isCompleted ? 'bg-emerald-500/50' : 'bg-white/10 dark:bg-white/[0.05]'
                                        )} />
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                              <div className="flex justify-between text-[10px] text-muted-foreground/50 px-0.5">
                                {statusSteps.map((step) => (
                                  <span key={step.key}>{step.label}</span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Cancelled status */}
                          {req.status === 'cancelled' && (
                            <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20 flex items-center gap-3 text-sm">
                              <div className="p-2 rounded-xl bg-red-500/10">
                                <Ban className="h-4 w-4 text-red-500" />
                              </div>
                              <span className="text-red-600 dark:text-red-400 font-medium">This request has been cancelled</span>
                            </div>
                          )}

                          {/* Assigned Resources */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {req.hospitalId && (
                              <motion.div
                                whileHover={{ y: -2 }}
                                className="p-4 rounded-2xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 flex items-center gap-3.5 hover:shadow-lg transition-all"
                              >
                                <div className="p-2.5 rounded-xl bg-blue-500/10">
                                  <Building2 className="h-4 w-4 text-blue-500" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs text-muted-foreground/70">Hospital</p>
                                  <p className="text-sm font-semibold truncate">
                                    {typeof req.hospitalId === 'string'
                                      ? getHospitalById(req.hospitalId)?.name || 'N/A'
                                      : req.hospitalId.name}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                            {req.ambulanceId && (
                              <motion.div
                                whileHover={{ y: -2 }}
                                className="p-4 rounded-2xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 flex items-center gap-3.5 hover:shadow-lg transition-all"
                              >
                                <div className="p-2.5 rounded-xl bg-amber-500/10">
                                  <Ambulance className="h-4 w-4 text-amber-500" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs text-muted-foreground/70">Ambulance</p>
                                  <p className="text-sm font-semibold truncate">
                                    {typeof req.ambulanceId === 'string'
                                      ? getAmbulanceById(req.ambulanceId)?.vehicleNumber || 'N/A'
                                      : req.ambulanceId.vehicleNumber}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                            {req.assignedDoctor && (
                              <motion.div
                                whileHover={{ y: -2 }}
                                className="p-4 rounded-2xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 flex items-center gap-3.5 hover:shadow-lg transition-all"
                              >
                                <div className="p-2.5 rounded-xl bg-purple-500/10">
                                  <Stethoscope className="h-4 w-4 text-purple-500" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs text-muted-foreground/70">Doctor</p>
                                  <p className="text-sm font-semibold truncate">
                                    {typeof req.assignedDoctor === 'string'
                                      ? getDoctorById(req.assignedDoctor)?.name || 'N/A'
                                      : req.assignedDoctor.name}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </div>

                          {/* Vitals */}
                          {req.vitals && (
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground/70 uppercase tracking-[0.1em] mb-3">Vitals</p>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {req.vitals.heartRate && (
                                  <motion.div
                                    whileHover={{ y: -2 }}
                                    className="p-4 rounded-2xl bg-red-500/[0.03] border border-red-500/10 text-center hover:shadow-lg transition-all"
                                  >
                                    <HeartPulse className="h-5 w-5 text-red-500 mx-auto mb-1.5" />
                                    <p className="text-2xl font-bold tracking-tight">{req.vitals.heartRate}</p>
                                    <p className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">BPM</p>
                                  </motion.div>
                                )}
                                {req.vitals.bloodPressure && (
                                  <motion.div
                                    whileHover={{ y: -2 }}
                                    className="p-4 rounded-2xl bg-blue-500/[0.03] border border-blue-500/10 text-center hover:shadow-lg transition-all"
                                  >
                                    <Droplets className="h-5 w-5 text-blue-500 mx-auto mb-1.5" />
                                    <p className="text-2xl font-bold tracking-tight">{req.vitals.bloodPressure}</p>
                                    <p className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">BP</p>
                                  </motion.div>
                                )}
                                {req.vitals.oxygenLevel && (
                                  <motion.div
                                    whileHover={{ y: -2 }}
                                    className="p-4 rounded-2xl bg-emerald-500/[0.03] border border-emerald-500/10 text-center hover:shadow-lg transition-all"
                                  >
                                    <Wind className="h-5 w-5 text-emerald-500 mx-auto mb-1.5" />
                                    <p className="text-2xl font-bold tracking-tight">{req.vitals.oxygenLevel}%</p>
                                    <p className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">SpO₂</p>
                                  </motion.div>
                                )}
                                {req.vitals.temperature && (
                                  <motion.div
                                    whileHover={{ y: -2 }}
                                    className="p-4 rounded-2xl bg-amber-500/[0.03] border border-amber-500/10 text-center hover:shadow-lg transition-all"
                                  >
                                    <Thermometer className="h-5 w-5 text-amber-500 mx-auto mb-1.5" />
                                    <p className="text-2xl font-bold tracking-tight">{req.vitals.temperature}°C</p>
                                    <p className="text-[10px] text-muted-foreground/70 uppercase tracking-wider">Temp</p>
                                  </motion.div>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Location Mini Map */}
                          <div className="relative h-[140px] rounded-2xl overflow-hidden bg-gradient-to-br from-sky-900/90 to-indigo-900/90 border border-white/10 shadow-lg">
                            <div
                              className="absolute inset-0 opacity-[0.06]"
                              style={{
                                backgroundImage: `
                                  linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
                                  linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
                                `,
                                backgroundSize: '25px 25px',
                              }}
                            />
                            <motion.div
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              transition={{ type: 'spring' }}
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                            >
                              <div className="relative">
                                <div className="absolute -inset-3 bg-red-500/20 rounded-full animate-ping" />
                                <div className="relative bg-gradient-to-br from-red-500 to-rose-600 rounded-xl p-2 border-2 border-white shadow-xl">
                                  <MapPin className="h-4 w-4 text-white" />
                                </div>
                              </div>
                            </motion.div>
                            <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-xl rounded-xl px-3 py-1.5 text-[10px] font-medium border border-white/20 shadow-lg">
                              <MapPin className="h-3 w-3 inline mr-1 text-blue-500" />
                              {req.location.address}
                            </div>
                          </div>

                          {/* Timestamps */}
                          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground/60">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="h-3 w-3 text-blue-400" />
                              Created: {formatDateTime(req.createdAt)}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Timer className="h-3 w-3 text-amber-400" />
                              Last Updated: {formatDateTime(req.updatedAt)}
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-2.5 pt-1">
                            {req.status === 'en_route' || req.status === 'accepted' ? (
                              <>
                                <Button size="md" variant="gradient" className="rounded-xl gap-1.5 shadow-lg">
                                  <Navigation className="h-3.5 w-3.5" /> Track Ambulance
                                </Button>
                                <Button size="md" variant="outline" className="rounded-xl gap-1.5 border-white/30 dark:border-white/10">
                                  <Phone className="h-3.5 w-3.5" /> Call Hospital
                                </Button>
                              </>
                            ) : null}
                            {(req.status === 'pending' || req.status === 'accepted') && (
                              <Button size="md" variant="destructive" className="rounded-xl gap-1.5">
                                <XCircle className="h-3.5 w-3.5" /> Cancel Request
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 gap-5"
        >
          <div className="p-5 rounded-3xl bg-white/20 dark:bg-white/[0.02] border border-white/20 dark:border-white/5">
            <Inbox className="h-16 w-16 text-muted-foreground/30" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold tracking-tight">No requests found</h3>
            <p className="text-sm text-muted-foreground/60 mt-1">
              {searchQuery ? 'No results match your search' : 'Your emergency requests will appear here'}
            </p>
          </div>
          {searchQuery && (
            <Button variant="ghost" onClick={() => setSearchQuery('')}>
              Clear Search
            </Button>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}
