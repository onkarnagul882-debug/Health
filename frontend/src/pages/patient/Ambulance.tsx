import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Ambulance as AmbulanceIcon,
  Phone,
  MapPin,
  Navigation,
  Clock,
  Gauge,
  MessageCircle,
  X,
  SendHorizonal,
  ChevronDown,
  ChevronUp,
  Wifi,
  CheckCircle2,
  Loader2,
  Circle,
  User,
  Heart,
  Truck,
  Stethoscope,
  Syringe,
  Monitor,
  Activity,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { ambulances as mockAmbulances } from '@/data/mockData'

interface ChatMessage {
  id: string
  sender: 'driver' | 'user'
  text: string
  time: string
}

const mockChat: ChatMessage[] = [
  { id: '1', sender: 'driver', text: 'Hello! I am on my way to your location.', time: '10:02 AM' },
  { id: '2', sender: 'user', text: 'Please hurry, it is an emergency.', time: '10:03 AM' },
  { id: '3', sender: 'driver', text: 'I will be there in about 5 minutes. Please stay calm.', time: '10:03 AM' },
  { id: '4', sender: 'driver', text: 'Can you confirm the exact address?', time: '10:04 AM' },
  { id: '5', sender: 'user', text: '42, Marine Drive, near the Taj hotel.', time: '10:04 AM' },
]

const quickReplies = ['Where are you?', 'How long?', 'Is patient stable?']

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 24 } },
}

const statusColors: Record<string, string> = {
  available: 'bg-emerald-500',
  en_route: 'bg-amber-500',
  busy: 'bg-red-500',
  offline: 'bg-gray-400',
  maintenance: 'bg-gray-400',
}

const typeBadge: Record<string, { label: string; variant: 'secondary' | 'info' | 'destructive' | 'warning'; icon: typeof Truck }> = {
  basic: { label: 'Basic', variant: 'secondary', icon: Truck },
  advanced: { label: 'Advanced', variant: 'info', icon: Stethoscope },
  mobile_icu: { label: 'Mobile ICU', variant: 'destructive', icon: Monitor },
  helicopter: { label: 'Helicopter', variant: 'warning', icon: Heart },
}

const eqIconMap: Record<string, typeof Syringe> = {
  Defibrillator: Heart,
  Ventilator: Monitor,
  'ECG Monitor': Activity,
  'Oxygen Cylinder': Circle,
  Stretcher: Truck,
  'First Aid Kit': Syringe,
  'ECG': Activity,
  'Infusion Pump': Syringe,
  'Portable Ultrasound': Monitor,
  'Advanced Ventilator': Monitor,
  'Multi-parameter Monitor': Monitor,
  Splints: Syringe,
}

function getEqIcon(name: string) {
  return eqIconMap[name] || Syringe
}

function StatusDot({ status }: { status: string }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping', statusColors[status])} />
      <span className={cn('relative inline-flex h-2.5 w-2.5 rounded-full', statusColors[status])} />
    </span>
  )
}

export default function AmbulancePage() {
  const [trackingId, setTrackingId] = useState<string | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChat)
  const [chatInput, setChatInput] = useState('')
  const [expandedEquip, setExpandedEquip] = useState<string | null>(null)
  const [requesting, setRequesting] = useState(false)
  const [requestDone, setRequestDone] = useState(false)
  const [eta, setEta] = useState(8)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  useEffect(() => {
    if (!trackingId) return
    const interval = setInterval(() => {
      setEta(prev => Math.max(0, prev - 1))
    }, 30000)
    return () => clearInterval(interval)
  }, [trackingId])

  const statusCounts = {
    available: mockAmbulances.filter(a => a.status === 'available').length,
    en_route: mockAmbulances.filter(a => a.status === 'en_route').length,
    busy: mockAmbulances.filter(a => a.status === 'busy').length,
  }

  function handleSendMessage() {
    if (!chatInput.trim()) return
    const newMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
    }
    setChatMessages(prev => [...prev, newMsg])
    setChatInput('')
    setTimeout(() => {
      const reply: ChatMessage = {
        id: String(Date.now() + 1),
        sender: 'driver',
        text: 'Understood. I will update you shortly.',
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      }
      setChatMessages(prev => [...prev, reply])
    }, 1500)
  }

  function handleQuickReply(text: string) {
    const newMsg: ChatMessage = {
      id: String(Date.now()),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
    }
    setChatMessages(prev => [...prev, newMsg])
  }

  function handleRequestAmbulance() {
    setRequesting(true)
    setTimeout(() => {
      setRequesting(false)
      setRequestDone(true)
      setTimeout(() => setRequestDone(false), 3000)
    }, 3000)
  }

  const trackedAmbulance = trackingId ? mockAmbulances.find(a => a._id === trackingId) : null

  function formatTime(date: string) {
    return new Date(date).toLocaleString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
  }

  return (
    <div className="space-y-8 pb-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold tracking-tight">Ambulance Services</h1>
        <p className="text-muted-foreground text-sm mt-1">Track and request ambulances near you</p>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show" className="grid grid-cols-3 gap-4">
        {[
          { label: 'Available', count: statusCounts.available, color: 'bg-emerald-500', dotColor: 'text-emerald-500', gradient: 'from-emerald-500/20 to-emerald-600/5' },
          { label: 'En Route', count: statusCounts.en_route, color: 'bg-amber-500', dotColor: 'text-amber-500', gradient: 'from-amber-500/20 to-amber-600/5' },
          { label: 'Busy', count: statusCounts.busy, color: 'bg-red-500', dotColor: 'text-red-500', gradient: 'from-red-500/20 to-red-600/5' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            variants={staggerItem}
            whileHover={{ y: -4 }}
            className={cn('rounded-2xl border border-white/20 dark:border-white/10 p-4 text-center backdrop-blur-xl bg-gradient-to-br', stat.gradient)}
          >
            <span className={cn('mx-auto h-3 w-3 rounded-full flex mb-2', stat.color)}>
              <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping', stat.color)} />
              <span className={cn('relative inline-flex h-3 w-3 rounded-full', stat.color)} />
            </span>
            <p className="text-3xl font-black">{stat.count}</p>
            <p className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <div className="relative rounded-2xl border border-white/20 dark:border-white/10 overflow-hidden backdrop-blur-xl bg-gradient-to-br from-blue-500/5 to-emerald-500/5">
          <div className="aspect-video bg-gradient-to-br from-muted/80 to-muted/50 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.06),transparent_70%)]" />
            <div className="relative text-center">
              <div className="rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-4 mx-auto mb-2 shadow-2xl shadow-blue-500/20">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <p className="text-lg font-bold">Map View</p>
              <p className="text-sm text-muted-foreground mt-1">{mockAmbulances.length} ambulances in your area</p>
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex justify-between gap-2 text-[10px] text-muted-foreground bg-card/80 backdrop-blur-xl rounded-xl px-3 py-2 border border-white/20 dark:border-white/10">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Available</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> En Route</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" /> Busy</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-500" /> You</span>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Nearby Ambulances</h2>
          <Badge variant="premium" className="gap-1.5 px-3 py-1">
            <Wifi className="h-3 w-3" /> Live
          </Badge>
        </div>

        <div className="space-y-4">
          {mockAmbulances.map((amb, index) => {
            const isTracking = trackingId === amb._id
            const typeInfo = typeBadge[amb.type]
            const isExpanded = expandedEquip === amb._id
            const TypeIcon = typeInfo.icon

            return (
              <motion.div
                key={amb._id}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className={cn(
                  'rounded-2xl border transition-all duration-300 backdrop-blur-xl',
                  isTracking
                    ? 'border-blue-500/40 ring-2 ring-blue-500/20 shadow-2xl shadow-blue-500/10 bg-gradient-to-br from-blue-500/5 to-emerald-500/5'
                    : 'border-white/20 dark:border-white/10 hover:border-blue-500/20 hover:shadow-xl bg-white/40 dark:bg-white/[0.02]'
                )}
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <Avatar className="h-14 w-14 ring-2 ring-white/30 dark:ring-white/10 shadow-lg">
                        <AvatarImage src={`https://picsum.photos/seed/driver${index + 1}/100/100`} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-emerald-500 text-white text-sm font-bold">
                          {amb.driverName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className={cn(
                        'absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background',
                        statusColors[amb.status]
                      )}>
                        <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping', statusColors[amb.status])} />
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-base font-bold">{amb.driverName}</p>
                          <p className="text-xs text-muted-foreground font-mono mt-0.5">{amb.vehicleNumber}</p>
                        </div>
                        <div className="text-right flex flex-col items-end gap-1.5 shrink-0">
                          <Badge variant={typeInfo.variant} size="sm" className="gap-1.5 shadow-lg">
                            <TypeIcon className="h-3 w-3" />
                            {typeInfo.label}
                          </Badge>
                          <Badge
                            variant="outline"
                            size="sm"
                            className={cn(
                              'gap-1.5 border-white/20 dark:border-white/10',
                              amb.status === 'available' && 'text-emerald-600 dark:text-emerald-400',
                              amb.status === 'en_route' && 'text-amber-600 dark:text-amber-400',
                              amb.status === 'busy' && 'text-red-600 dark:text-red-400'
                            )}
                          >
                            <StatusDot status={amb.status} />
                            {amb.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-3 flex-wrap">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/30 dark:bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/20 dark:border-white/10">
                          <Navigation className="h-3 w-3 text-blue-500" />
                          {amb.eta ?? '—'} min
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/30 dark:bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/20 dark:border-white/10">
                          <MapPin className="h-3 w-3 text-emerald-500" />
                          2.3 km
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/30 dark:bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/20 dark:border-white/10">
                          <Phone className="h-3 w-3 text-amber-500" />
                          {amb.driverPhone}
                        </div>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setExpandedEquip(isExpanded ? null : amb._id)}
                        className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <div className={cn('transition-transform duration-300', isExpanded && 'rotate-180')}>
                          <ChevronDown className="h-3.5 w-3.5" />
                        </div>
                        Equipment ({amb.equipment.length})
                      </motion.button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-wrap gap-2 mt-3">
                              {amb.equipment.map((eq) => {
                                const EqIcon = getEqIcon(eq)
                                return (
                                  <Badge key={eq} variant="secondary" size="sm" className="gap-1.5 border border-white/20 dark:border-white/10">
                                    <EqIcon className="h-3 w-3" />
                                    {eq}
                                  </Badge>
                                )
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="flex gap-3 mt-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 gap-2 rounded-xl h-10"
                          onClick={() => setChatOpen(true)}
                        >
                          <Phone className="h-3.5 w-3.5 text-blue-500" /> Call Driver
                        </Button>
                        <Button
                          size="sm"
                          variant={isTracking ? 'gradient' : 'secondary'}
                          className={cn('flex-1 gap-2 rounded-xl h-10', isTracking && 'shadow-xl')}
                          onClick={() => setTrackingId(isTracking ? null : amb._id)}
                        >
                          <Navigation className="h-3.5 w-3.5" />
                          {isTracking ? 'Tracking' : 'Track'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {trackedAmbulance && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-emerald-500/5 backdrop-blur-xl p-6 space-y-5 shadow-2xl shadow-blue-500/10"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold flex items-center gap-2.5">
                <div className="rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 p-2 shadow-lg">
                  <Navigation className="h-4 w-4 text-white" />
                </div>
                Live Tracking
              </h3>
              <Badge variant="success" className="animate-pulse gap-1.5 px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live
              </Badge>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 backdrop-blur-xl">
              <Avatar className="h-14 w-14 ring-2 ring-blue-500/30 shadow-lg">
                <AvatarImage src={`https://picsum.photos/seed/driver-${trackedAmbulance.vehicleNumber}/100/100`} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-emerald-500 text-white">
                  {trackedAmbulance.driverName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-bold text-base">{trackedAmbulance.driverName}</p>
                <p className="text-xs text-muted-foreground font-mono">{trackedAmbulance.vehicleNumber}</p>
                <p className="text-xs text-muted-foreground">{trackedAmbulance.driverPhone}</p>
              </div>
              <Badge variant="info" size="sm" className="gap-1.5">
                <User className="h-3 w-3" /> Driver
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 p-5 text-center backdrop-blur-xl hover:shadow-lg transition-all">
                <Clock className="h-5 w-5 text-blue-500 mx-auto mb-2" />
                <motion.p
                  key={eta}
                  initial={{ scale: 1.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-3xl font-black"
                >
                  {eta}
                </motion.p>
                <p className="text-xs text-muted-foreground font-medium">min ETA</p>
              </div>
              <div className="rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 p-5 text-center backdrop-blur-xl hover:shadow-lg transition-all">
                <Gauge className="h-5 w-5 text-emerald-500 mx-auto mb-2" />
                <p className="text-3xl font-black">42</p>
                <p className="text-xs text-muted-foreground font-medium">km/h Speed</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 gap-2 rounded-xl h-11" onClick={() => setChatOpen(true)}>
                <MessageCircle className="h-4 w-4 text-blue-500" /> Emergency Chat
              </Button>
              <Button size="sm" variant="outline" className="flex-1 gap-2 rounded-xl h-11">
                <Phone className="h-4 w-4 text-emerald-500" /> Call Driver
              </Button>
              <Button size="sm" variant="destructive" className="flex-1 gap-2 rounded-xl h-11" onClick={() => setTrackingId(null)}>
                <X className="h-4 w-4" /> Cancel
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                <AmbulanceIcon className="h-3.5 w-3.5 text-white" />
              </div>
              Request Ambulance
            </CardTitle>
            <CardDescription>Your location will be shared automatically</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-br from-blue-500/5 to-emerald-500/5 border border-white/20 dark:border-white/10 p-4 flex items-center gap-4 backdrop-blur-xl">
              <div className="rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 p-2.5 shadow-lg shrink-0">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">42, Marine Drive, Mumbai</p>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">18.9218&deg; N, 72.8347&deg; E</p>
              </div>
              <Badge variant="premium" size="sm" className="shrink-0">
                Auto-detected
              </Badge>
            </div>

            <AnimatePresence mode="wait">
              {requestDone ? (
                <motion.div
                  key="done"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="flex flex-col items-center py-6 gap-3"
                >
                  <div className="rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 p-5 shadow-2xl shadow-emerald-500/30">
                    <CheckCircle2 className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">Ambulance Requested!</p>
                  <p className="text-sm text-muted-foreground">Driver assigned. ETA: 8 minutes</p>
                  <Badge variant="success" size="lg" className="animate-pulse gap-2 mt-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    En Route
                  </Badge>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Button
                    size="xl"
                    className="w-full gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-emerald-500 text-white shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/30 font-bold text-lg h-14"
                    disabled={requesting}
                    onClick={handleRequestAmbulance}
                  >
                    {requesting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Connecting to nearest ambulance...</span>
                      </>
                    ) : (
                      <>
                        <AmbulanceIcon className="h-6 w-6" />
                        Request Ambulance
                      </>
                    )}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, x: 400 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 400 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-md border-l border-white/20 dark:border-white/10 bg-card/95 backdrop-blur-2xl shadow-2xl flex flex-col"
          >
            <div className="p-5 border-b border-white/20 dark:border-white/10 flex items-center justify-between bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
              <div>
                <h3 className="font-bold text-sm flex items-center gap-2">
                  <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                    <MessageCircle className="h-3.5 w-3.5 text-white" />
                  </div>
                  Emergency Chat
                </h3>
                {trackedAmbulance && (
                  <p className="text-xs text-muted-foreground mt-1 ml-1">
                    Chatting with <span className="font-medium text-foreground">{trackedAmbulance.driverName}</span>
                  </p>
                )}
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="rounded-xl p-2 text-muted-foreground hover:bg-white/40 dark:hover:bg-white/[0.04] transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {chatMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn('flex', msg.sender === 'user' ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-lg',
                      msg.sender === 'user'
                        ? 'bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-br-sm shadow-blue-500/20'
                        : 'bg-white/40 dark:bg-white/[0.04] text-foreground rounded-bl-sm border border-white/20 dark:border-white/10'
                    )}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <p className={cn('text-[10px] mt-1.5 font-medium', msg.sender === 'user' ? 'text-white/60' : 'text-muted-foreground')}>
                      {msg.time}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-white/20 dark:border-white/10 space-y-3 bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className="shrink-0 rounded-full bg-white/40 dark:bg-white/[0.04] border border-white/20 dark:border-white/10 px-4 py-1.5 text-xs text-muted-foreground hover:bg-white/60 dark:hover:bg-white/[0.08] hover:border-blue-500/30 transition-all"
                  >
                    {reply}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  placeholder="Type a message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 h-11 rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all"
                />
                <Button
                  className="h-11 w-11 rounded-2xl p-0 bg-gradient-to-br from-blue-500 to-emerald-500 shadow-lg"
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                >
                  <SendHorizonal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
