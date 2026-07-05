import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart,
  Building2,
  BedDouble,
  Activity,
  Phone,
  MapPin,
  Star,
  Clock,
  Ambulance,
  AlertTriangle,
  Bot,
  ChevronRight,
  HeartPulse,
  Shield,
  Brain,
  Gauge,
  ArrowRight,
  Thermometer,
  Stethoscope,
  Users,
  Navigation,
  Droplets,
  Sparkles,
  Hospital,
  Timer,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/hooks/useAuth'
import {
  hospitals,
  doctors,
  ambulances,
  emergencyRequests,
  aiRecommendations,
  dashboardStats,
  getHospitalById,
  getDoctorById,
  getBedsByHospital,
} from '@/data/mockData'
import type { EmergencyType, EmergencySeverity, RequestStatus } from '@/types'

const severityColors: Record<EmergencySeverity, string> = {
  critical: 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30',
  urgent: 'bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30',
  moderate: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30',
}

const statusColors: Record<RequestStatus, string> = {
  pending: 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400',
  accepted: 'bg-blue-500/20 text-blue-600 dark:text-blue-400',
  en_route: 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-400',
  arrived: 'bg-purple-500/20 text-purple-600 dark:text-purple-400',
  completed: 'bg-green-500/20 text-green-600 dark:text-green-400',
  cancelled: 'bg-red-500/20 text-red-600 dark:text-red-400',
}

const statusGlow: Record<RequestStatus, string> = {
  pending: 'shadow-yellow-500/20',
  accepted: 'shadow-blue-500/20',
  en_route: 'shadow-indigo-500/20',
  arrived: 'shadow-purple-500/20',
  completed: 'shadow-green-500/20',
  cancelled: 'shadow-red-500/20',
}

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

const quickActions = [
  { label: 'Find Hospital', icon: Building2, href: '/nearby-hospitals', gradient: 'from-blue-500 to-cyan-500', desc: 'Browse hospitals near you' },
  { label: 'Book Ambulance', icon: Ambulance, href: '/ambulance', gradient: 'from-amber-500 to-orange-500', desc: 'Request emergency transport' },
  { label: 'AI Assistant', icon: Bot, href: '/ai-assistant', gradient: 'from-purple-500 to-pink-500', desc: 'Get health recommendations' },
  { label: 'SOS Emergency', icon: AlertTriangle, href: '/emergency', gradient: 'from-red-500 to-rose-600', desc: 'Instant emergency alert' },
]

const healthTips = [
  'Stay hydrated — drink at least 8 glasses of water daily',
  'Quick response to chest pain can save lives',
  'Keep emergency numbers handy on your phone',
  'Know the nearest hospital route from your location',
  'Monitor blood pressure regularly',
]

function getTimeBasedGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

function getTimeBasedIcon() {
  const h = new Date().getHours()
  if (h < 12) return '🌅'
  if (h < 17) return '☀️'
  return '🌙'
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

const counterVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  useMemo(() => {
    let start = 0
    const duration = 800
    const step = Math.ceil(value / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= value) {
        setDisplay(value)
        clearInterval(timer)
      } else {
        setDisplay(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [value])
  return <>{display}{suffix}</>
}

function StatRing({ value, label, icon: Icon, color, bg, sublabel }: {
  value: number; label: string; icon: typeof Heart; color: string; bg: string; sublabel?: string
}) {
  return (
    <motion.div variants={counterVariants} whileHover={{ y: -4, scale: 1.02 }}>
      <Card className="group relative overflow-hidden border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-white/5 dark:to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <CardContent className="relative p-5 lg:p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground/80 uppercase tracking-[0.12em]">{label}</p>
              <p className="text-3xl lg:text-4xl font-bold tracking-tight">
                <AnimatedCounter value={value} />
              </p>
              {sublabel && <p className="text-xs text-muted-foreground/60">{sublabel}</p>}
            </div>
            <div className={cn('relative p-3.5 rounded-2xl', bg)}>
              <div className="absolute inset-0 rounded-2xl bg-white/20 dark:bg-white/5 blur-sm" />
              <Icon className={cn('relative h-6 w-6', color)} />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#2563EB]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function Dashboard() {
  const user = useAuthStore((s) => s.user)
  const [healthTip] = useState(() => healthTips[Math.floor(Math.random() * healthTips.length)])
  const stats = dashboardStats
  const nearByHospitals = hospitals.slice(0, 4)
  const pendingRequests = emergencyRequests.filter((r) => r.status !== 'completed' && r.status !== 'cancelled').slice(0, 5)
  const availAmbulances = ambulances.filter((a) => a.status === 'available' || a.status === 'en_route').slice(0, 4)
  const topRec = aiRecommendations[0]
  const activeRequests = emergencyRequests.filter((r) => r.status === 'pending' || r.status === 'accepted' || r.status === 'en_route').length

  const [isLoading] = useState(false)

  if (isLoading) {
    return (
      <div className="space-y-6 pb-8">
        <Skeleton className="h-44 rounded-2xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 rounded-2xl lg:col-span-2" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      {/* Welcome Card */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-[#2563EB] via-[#2563EB]/90 to-[#10B981]/80 text-white shadow-2xl shadow-blue-500/20">
          <div className="absolute inset-0">
            <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>
          <CardContent className="relative p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="h-16 w-16 ring-2 ring-white/30 ring-offset-2 ring-offset-blue-600 shadow-xl">
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback className="bg-white/20 text-white text-xl font-bold">
                      {user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-400 border-2 border-blue-600 flex items-center justify-center">
                    <Shield className="h-2.5 w-2.5 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm text-blue-100/80">{getTimeBasedIcon()}</span>
                    <p className="text-sm text-blue-100/80 font-medium">{getTimeBasedGreeting()},</p>
                  </div>
                  <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">{user?.name || 'Guest'}</h1>
                  <p className="text-sm text-blue-100/80 mt-1.5 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                    {healthTip}
                  </p>
                </div>
              </div>
              <Link to="/emergency">
                <Button
                  variant="gradient-destructive"
                  size="lg"
                  className="relative shadow-xl shadow-red-500/30 hover:shadow-red-500/40 group"
                >
                  <span className="absolute inset-0 rounded-xl bg-red-500/20 blur-xl group-hover:blur-2xl transition-all" />
                  <AlertTriangle className="h-5 w-5 relative" />
                  <span className="relative">SOS Emergency</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Stats */}
      <motion.div variants={itemVariants}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatRing value={stats.totalHospitals} label="Nearby Hospitals" icon={Building2} color="text-blue-500" bg="bg-blue-500/10" sublabel="In your area" />
          <StatRing value={stats.availableBeds} label="Available Beds" icon={BedDouble} color="text-emerald-500" bg="bg-emerald-500/10" sublabel="Across hospitals" />
          <StatRing value={activeRequests} label="Active Requests" icon={Activity} color="text-orange-500" bg="bg-orange-500/10" sublabel="In progress" />
          <StatRing value={3} label="Emergency Contacts" icon={Phone} color="text-purple-500" bg="bg-purple-500/10" sublabel="Saved contacts" />
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nearby Hospitals Preview */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl overflow-hidden group">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <Building2 className="h-4 w-4 text-blue-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Nearby Hospitals</CardTitle>
              </div>
              <Link to="/nearby-hospitals">
                <Button variant="ghost" size="sm" className="text-xs gap-1.5">
                  View All <ChevronRight className="h-3 w-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide -mx-1 px-1">
                {nearByHospitals.map((hospital) => (
                  <motion.div
                    key={hospital._id}
                    whileHover={{ y: -6, scale: 1.01 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="min-w-[260px] flex-shrink-0 rounded-2xl border border-white/30 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] backdrop-blur-sm p-5 space-y-3.5 hover:shadow-xl hover:border-blue-500/30 dark:hover:border-blue-500/20 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-blue-500/10">
                          <Hospital className="h-4 w-4 text-blue-500" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm leading-tight">{hospital.name}</h4>
                          <p className="text-[10px] text-muted-foreground/70">{hospital.address.city}</p>
                        </div>
                      </div>
                      <Badge variant="premium" size="sm" className="flex items-center gap-0.5">
                        <Star className="h-2.5 w-2.5 fill-current" />
                        {hospital.rating}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5 p-2 rounded-lg bg-muted/30">
                        <BedDouble className="h-3 w-3 text-emerald-500" />
                        <span>{hospital.availableBeds} beds free</span>
                      </div>
                      <div className="flex items-center gap-1.5 p-2 rounded-lg bg-muted/30">
                        <Stethoscope className="h-3 w-3 text-purple-500" />
                        <span>{getBedsByHospital(hospital._id).length} ICU beds</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      {['ICU', 'Emergency', 'General'].slice(0, 3).map((type) => {
                        const count = getBedsByHospital(hospital._id).filter(
                          (b) => b.type.toLowerCase().includes(type.toLowerCase()) && b.status === 'available'
                        ).length
                        return (
                          <Badge key={type} variant="outline" size="sm" className="text-[10px]">
                            {type}: {count}
                          </Badge>
                        )
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Recommendation */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl overflow-hidden group">
            {topRec && (() => {
              const rec = topRec.recommendedHospitals[0]
              const hospital = getHospitalById(rec.hospitalId as string)
              return (
                <>
                  <div className="relative p-5 pb-3">
                    <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-purple-500/10 blur-3xl" />
                    <div className="flex items-center gap-2.5 mb-1">
                      <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                        <Bot className="h-4 w-4 text-purple-500" />
                      </div>
                      <CardTitle className="text-lg tracking-tight">AI Recommendation</CardTitle>
                    </div>
                    <p className="text-xs text-muted-foreground/70 ml-[2.25rem]">Based on your emergency type</p>
                  </div>
                  <CardContent className="space-y-4 pt-1">
                    <div className="relative rounded-2xl bg-gradient-to-br from-blue-500/[0.08] to-purple-500/[0.08] border border-blue-500/20 dark:border-blue-500/10 p-4 group-hover:border-blue-500/30 transition-colors">
                      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      <div className="relative space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-blue-500/10">
                            <Hospital className="h-3.5 w-3.5 text-blue-500" />
                          </div>
                          <p className="text-sm font-semibold">{hospital?.name}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="premium" size="sm">
                            AI Score: {rec.matchScore}%
                          </Badge>
                          <Badge variant="info" size="sm">
                            <MapPin className="h-2.5 w-2.5 mr-0.5" />
                            {rec.distance} km
                          </Badge>
                          <Badge variant="success" size="sm">
                            <Timer className="h-2.5 w-2.5 mr-0.5" />
                            ETA {rec.eta} min
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground/80 leading-relaxed">{rec.reasons[0]}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/nearby-hospitals/${rec.hospitalId}`} className="flex-1">
                        <Button variant="gradient" size="sm" className="w-full gap-1.5">
                          View Details <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                      <Link to="/ai-assistant">
                        <Button variant="outline" size="sm">
                          <Bot className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </>
              )
            })()}
            {!topRec && (
              <CardContent className="flex flex-col items-center justify-center h-full py-10 gap-3">
                <Bot className="h-10 w-10 text-muted-foreground/30" />
                <p className="text-sm text-muted-foreground/60">No recommendations yet</p>
              </CardContent>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Emergency Contacts */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-red-500/10">
                  <Phone className="h-4 w-4 text-red-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Emergency Contacts</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {[
                { name: 'Rajesh Sharma', relation: 'Self', phone: '9876543210' },
                { name: 'Priya Sharma', relation: 'Spouse', phone: '9876543211' },
                { name: 'Amit Sharma', relation: 'Brother', phone: '9876543212' },
              ].map((contact) => (
                <motion.div
                  key={contact.name}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:border-red-500/20 hover:bg-red-500/[0.03] transition-all duration-300"
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10 ring-2 ring-red-500/10 group-hover:ring-red-500/30 transition-all">
                      <AvatarFallback className="bg-gradient-to-br from-red-500/20 to-orange-500/20 text-red-600 dark:text-red-400 text-xs font-bold">
                        {contact.name.split(' ').map((n) => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-background" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{contact.name}</p>
                    <p className="text-xs text-muted-foreground/70">{contact.relation} • {contact.phone}</p>
                  </div>
                  <a href={`tel:${contact.phone}`}>
                    <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-all">
                      <Phone className="h-4 w-4 text-red-500" />
                    </Button>
                  </a>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Emergency Requests */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/10">
                  <Activity className="h-4 w-4 text-amber-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Recent Requests</CardTitle>
              </div>
              <Link to="/my-requests">
                <Button variant="ghost" size="sm" className="text-xs gap-1.5">
                  View All <ChevronRight className="h-3 w-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-1.5">
                {pendingRequests.map((req, idx) => {
                  const Icon = emergencyIcons[req.emergencyType] || Activity
                  return (
                    <motion.div
                      key={req._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="group flex items-center gap-3.5 p-3.5 rounded-xl hover:bg-white/30 dark:hover:bg-white/[0.03] border border-transparent hover:border-white/20 dark:hover:border-white/5 transition-all duration-300 cursor-pointer"
                    >
                      <div className={cn('p-2.5 rounded-xl', severityColors[req.severity].split(' ')[0])}>
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2.5">
                          <p className="text-sm font-semibold truncate">{req.patientName}</p>
                          <Badge
                            variant={req.severity === 'critical' ? 'destructive' : req.severity === 'urgent' ? 'warning' : 'info'}
                            size="sm"
                            className="text-[10px]"
                          >
                            {req.severity}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground/60">{req.patientAge}y</span>
                        </div>
                        <div className="flex items-center gap-2.5 mt-0.5">
                          <p className="text-xs text-muted-foreground/70 capitalize">{req.emergencyType.replace('_', ' ')}</p>
                          <span className="text-muted-foreground/20">•</span>
                          <p className="text-xs text-muted-foreground/60 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(req.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={req.status === 'pending' ? 'warning' : req.status === 'en_route' ? 'default' : 'success'}
                        size="sm"
                        className={cn('text-[10px] capitalize', statusGlow[req.status])}
                      >
                        {req.status.replace('_', ' ')}
                      </Badge>
                    </motion.div>
                  )
                })}
                {pendingRequests.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-10 gap-2">
                    <HeartPulse className="h-10 w-10 text-muted-foreground/20" />
                    <p className="text-sm text-muted-foreground/60">No recent requests</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Nearby Ambulances */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/10">
                  <Ambulance className="h-4 w-4 text-amber-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Nearby Ambulances</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {availAmbulances.map((amb) => (
                <motion.div
                  key={amb._id}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:border-amber-500/20 transition-all duration-300"
                >
                  <div className={cn(
                    'p-2.5 rounded-xl relative',
                    amb.status === 'available' ? 'bg-emerald-500/10' : 'bg-amber-500/10'
                  )}>
                    <Ambulance className={cn(
                      'h-5 w-5',
                      amb.status === 'available' ? 'text-emerald-500' : 'text-amber-500'
                    )} />
                    <span className={cn(
                      'absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background',
                      amb.status === 'available' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{amb.driverName}</p>
                    <p className="text-xs text-muted-foreground/70">{amb.vehicleNumber} • {amb.type.replace('_', ' ')}</p>
                  </div>
                  <Badge
                    variant={amb.status === 'available' ? 'success' : 'warning'}
                    size="sm"
                    className="text-[10px]"
                  >
                    {amb.status === 'available' ? 'Ready' : `${amb.eta || '...'} min`}
                  </Badge>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <Sparkles className="h-4 w-4 text-blue-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Quick Actions</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action) => (
                  <Link key={action.label} to={action.href}>
                    <motion.div
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className={cn(
                        'relative overflow-hidden rounded-2xl p-4 text-white bg-gradient-to-br cursor-pointer group',
                        action.gradient
                      )}
                    >
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative flex flex-col items-center gap-2.5">
                        <div className="p-2.5 rounded-xl bg-white/15 backdrop-blur-sm">
                          <action.icon className="h-6 w-6" />
                        </div>
                        <div className="text-center">
                          <span className="text-sm font-semibold block">{action.label}</span>
                          <span className="text-[10px] text-white/70 mt-0.5 block">{action.desc}</span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Hospital Bed Occupancy */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/10">
                <BedDouble className="h-4 w-4 text-emerald-500" />
              </div>
              <CardTitle className="text-lg tracking-tight">Hospital Bed Occupancy</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {hospitals.slice(0, 6).map((h, idx) => {
                const occupancyPct = Math.round(((h.totalBeds - h.availableBeds) / h.totalBeds) * 100)
                return (
                  <motion.div
                    key={h._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div className="p-1.5 rounded-lg bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
                          <Hospital className="h-3.5 w-3.5 text-blue-500" />
                        </div>
                        <span className="text-sm font-medium truncate">{h.name}</span>
                      </div>
                      <div className="flex items-center gap-3 ml-3">
                        <span className="text-xs text-muted-foreground/70 whitespace-nowrap">
                          <span className="font-semibold text-emerald-500">{h.availableBeds}</span> / {h.totalBeds}
                        </span>
                        <span className={cn(
                          'text-xs font-semibold tabular-nums w-12 text-right',
                          occupancyPct > 85 ? 'text-red-500' : occupancyPct > 65 ? 'text-amber-500' : 'text-emerald-500'
                        )}>
                          {occupancyPct}%
                        </span>
                      </div>
                    </div>
                    <div className="relative h-2 rounded-full bg-muted/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${occupancyPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.08, ease: [0.25, 0.4, 0.25, 1] as const }}
                        className={cn(
                          'h-full rounded-full transition-all duration-500',
                          occupancyPct > 85 ? 'bg-gradient-to-r from-red-500 to-red-400' : occupancyPct > 65 ? 'bg-gradient-to-r from-amber-500 to-amber-400' : 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                        )}
                      />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
