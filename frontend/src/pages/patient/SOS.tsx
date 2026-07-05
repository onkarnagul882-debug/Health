import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  MapPin,
  Bell,
  Ambulance,
  Hospital,
  Phone,
  Clock,
  CheckCircle2,
  Loader2,
  ChevronDown,
  ChevronUp,
  X,
  Shield,
  Radio,
  Satellite,
  Navigation,
  Users,
  Circle,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

const emergencyContacts = [
  { id: '1', name: 'Priya Sharma', phone: '+91 98765 43210', relation: 'Wife' },
  { id: '2', name: 'Amit Patel', phone: '+91 98765 43211', relation: 'Brother' },
  { id: '3', name: 'Dr. Mehta', phone: '+91 98765 43212', relation: 'Family Doctor' },
]

const sosHistory = [
  { id: '1', date: '2026-06-05T10:00:00Z', status: 'Resolved', type: 'Cardiac Emergency' },
  { id: '2', date: '2026-05-28T14:30:00Z', status: 'Resolved', type: 'Accident' },
  { id: '3', date: '2026-04-15T08:00:00Z', status: 'Resolved', type: 'False Alarm' },
]

const dispatchSteps = [
  { icon: Radio, label: 'Alerting Emergency Services...', duration: 1000 },
  { icon: Satellite, label: 'Finding Nearby Hospitals...', duration: 2000 },
  { icon: Ambulance, label: 'Dispatching Ambulance...', duration: 3000 },
  { icon: Users, label: 'Notifying Emergency Contacts...', duration: 4000 },
]

function PulseRing({ delay = 0, size = 280 }: { delay?: number; size?: number }) {
  return (
    <motion.div
      className="absolute rounded-full border-2 border-red-500/30"
      style={{ width: size, height: size, left: '50%', top: '50%', marginLeft: -size / 2, marginTop: -size / 2 }}
      initial={{ scale: 0.8, opacity: 0.5 }}
      animate={{ scale: [0.8, 2.2, 0.8], opacity: [0.5, 0, 0.5] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' as const, delay }}
    />
  )
}

export default function SOS() {
  const [activated, setActivated] = useState(false)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  function handleSOSPress() {
    setCountdown(3)
    let count = 3
    intervalRef.current = setInterval(() => {
      count--
      if (count <= 0) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setCountdown(null)
        activateSOS()
      } else {
        setCountdown(count)
      }
    }, 1000)
  }

  function activateSOS() {
    setActivated(true)
    setCurrentStep(0)
    dispatchSteps.forEach((_, index) => {
      timeoutRef.current = setTimeout(() => {
        setCurrentStep(index + 1)
      }, (index + 1) * 1500)
    })
  }

  function cancelSOS() {
    setShowCancelConfirm(false)
    setActivated(false)
    setCountdown(null)
    setCurrentStep(0)
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }

  return (
    <div className="space-y-8 pb-8">
      {!activated && countdown === null && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">SOS Emergency</h1>
            <p className="text-muted-foreground text-sm mt-1">Instant emergency alert system</p>
          </div>
          <Badge variant="destructive" className="animate-pulse gap-1.5 px-3 py-1.5 rounded-xl">
            <span className="h-2 w-2 rounded-full bg-destructive-foreground animate-ping" />
            Active
          </Badge>
        </motion.div>
      )}

      {countdown !== null ? (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          className="flex flex-col items-center justify-center py-16"
        >
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <PulseRing delay={0} size={320} />
            <PulseRing delay={0.9} size={320} />
            <PulseRing delay={1.8} size={320} />
            <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full bg-gradient-to-br from-red-600 via-red-500 to-red-400 shadow-2xl shadow-red-500/60">
              <motion.span
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className="text-8xl sm:text-9xl font-black text-white tracking-[0.15em] drop-shadow-2xl"
              >
                {countdown}
              </motion.span>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="mt-8 text-xl font-bold text-muted-foreground"
          >
            Emergency dispatch in {countdown}...
          </motion.p>
        </motion.div>
      ) : activated ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring' as const, stiffness: 200, damping: 15 }}
            className="flex flex-col items-center py-6"
          >
            <div className="relative">
              <PulseRing delay={0} size={220} />
              <PulseRing delay={0.9} size={220} />
              <PulseRing delay={1.8} size={220} />
              <div className="relative flex h-44 w-44 sm:h-48 sm:w-48 items-center justify-center rounded-full bg-gradient-to-br from-red-600 via-red-500 to-red-400 shadow-2xl shadow-red-500/50">
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-5xl sm:text-6xl font-black text-white tracking-[0.15em] drop-shadow-xl"
                >
                  SOS
                </motion.span>
              </div>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-6 text-xl font-black text-destructive"
            >
              EMERGENCY ACTIVATED
            </motion.p>
            <p className="text-sm text-muted-foreground mt-1">Help is on the way</p>
          </motion.div>

          <Card className="border-red-500/20 bg-gradient-to-br from-red-500/5 to-transparent backdrop-blur-xl overflow-hidden">
            <CardContent className="p-5 space-y-5">
              {dispatchSteps.map((step, index) => {
                const StepIcon = step.icon
                const isActive = index < currentStep
                const isCurrent = index === currentStep
                const isPending = index > currentStep

                return (
                  <motion.div
                    key={step.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.12, type: 'spring', stiffness: 260, damping: 24 }}
                    className={cn(
                      'flex items-center gap-4 p-3 rounded-2xl transition-all border',
                      isActive && 'bg-emerald-500/10 border-emerald-500/20',
                      isCurrent && 'bg-blue-500/10 border-blue-500/20 shadow-lg shadow-blue-500/5',
                      isPending && 'bg-white/30 dark:bg-white/[0.02] border-white/20 dark:border-white/10'
                    )}
                  >
                    <div className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-500',
                      isActive && 'bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20',
                      isCurrent && 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/20',
                      isPending && 'bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10'
                    )}>
                      {isActive ? (
                        <CheckCircle2 className="h-5 w-5 text-white" />
                      ) : isCurrent ? (
                        <Loader2 className="h-5 w-5 text-white animate-spin" />
                      ) : (
                        <StepIcon className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex-1">
                      <span className={cn(
                        'text-sm font-bold',
                        isActive && 'text-emerald-600 dark:text-emerald-400',
                        isCurrent && 'text-blue-600 dark:text-blue-400',
                        isPending && 'text-muted-foreground'
                      )}>
                        {step.label}
                      </span>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="text-xs text-emerald-600/70 dark:text-emerald-400/70 mt-0.5"
                        >
                          Completed successfully
                        </motion.p>
                      )}
                    </div>
                    {isActive && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
                    {isCurrent && (
                      <span className="flex h-5 w-5">
                        <span className="animate-ping absolute h-5 w-5 rounded-full bg-blue-500/30" />
                        <Loader2 className="h-5 w-5 animate-spin text-blue-500 relative" />
                      </span>
                    )}
                  </motion.div>
                )
              })}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <div className="rounded-lg bg-gradient-to-br from-red-500 to-orange-500 p-1.5 shadow-lg">
                    <MapPin className="h-3.5 w-3.5 text-white" />
                  </div>
                  Live Location Sharing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative rounded-2xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 h-32 flex items-center justify-center overflow-hidden border border-white/20 dark:border-white/10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.06),transparent_70%)]" />
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2">
                      <Navigation className="h-5 w-5 text-red-500 animate-pulse" />
                      <span className="text-sm font-bold text-red-500">Sharing Live Location</span>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">18.9218&deg; N, 72.8347&deg; E</span>
                    <Badge variant="success" className="animate-pulse text-[10px] gap-1 mt-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                    <Bell className="h-3.5 w-3.5 text-white" />
                  </div>
                  Emergency Contacts Notified
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {emergencyContacts.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between rounded-xl border border-white/20 dark:border-white/10 bg-white/30 dark:bg-white/[0.02] p-3 backdrop-blur-xl hover:bg-white/50 dark:hover:bg-white/[0.04] transition-all">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                        <Users className="h-3.5 w-3.5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{contact.name}</p>
                        <p className="text-xs text-muted-foreground">{contact.relation} &bull; {contact.phone}</p>
                      </div>
                    </div>
                    <Badge variant="success" size="sm" className="gap-1.5">
                      <CheckCircle2 className="h-3 w-3" /> Notified
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="destructive"
              size="xl"
              className="w-full rounded-2xl shadow-2xl shadow-red-500/20 gap-3 text-base h-14"
              onClick={() => setShowCancelConfirm(true)}
            >
              <X className="h-5 w-5" /> Cancel SOS
            </Button>
          </motion.div>
        </motion.div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring' as const, stiffness: 200, damping: 15 }}
            className="flex flex-col items-center py-12"
          >
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.88 }}
              onClick={handleSOSPress}
              className="relative group"
            >
              <PulseRing delay={0} size={300} />
              <PulseRing delay={0.9} size={300} />
              <PulseRing delay={1.8} size={300} />
              <div className="relative flex h-56 w-56 sm:h-64 sm:w-64 items-center justify-center rounded-full bg-gradient-to-br from-red-600 via-red-500 to-red-400 shadow-2xl shadow-red-500/50 cursor-pointer group-hover:shadow-red-500/70 transition-all duration-300">
                <motion.span
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-6xl sm:text-7xl font-black text-white tracking-[0.15em] drop-shadow-2xl"
                >
                  SOS
                </motion.span>
              </div>
              <motion.p
                initial={{ opacity: 0.6 }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="mt-8 text-lg font-bold text-destructive text-center tracking-wider uppercase"
              >
                Tap to activate emergency alert
              </motion.p>
              <p className="text-sm text-muted-foreground text-center mt-2 max-w-xs mx-auto">
                Emergency services will be dispatched automatically to your location
              </p>
            </motion.button>
          </motion.div>

          <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
              <CardTitle className="text-base flex items-center gap-2">
                <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                  <Shield className="h-3.5 w-3.5 text-white" />
                </div>
                When you trigger SOS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: Radio, text: 'Emergency services are alerted immediately', color: 'from-red-500/20 to-red-600/10' },
                  { icon: Navigation, text: 'Your live location is shared with responders', color: 'from-blue-500/20 to-blue-600/10' },
                  { icon: Bell, text: 'Emergency contacts are notified via SMS & call', color: 'from-amber-500/20 to-amber-600/10' },
                  { icon: Hospital, text: 'Nearest hospitals are notified to prepare for arrival', color: 'from-purple-500/20 to-purple-600/10' },
                  { icon: Ambulance, text: 'Ambulance is dispatched to your location', color: 'from-emerald-500/20 to-emerald-600/10' },
                ].map((item, i) => {
                  const ItemIcon = item.icon
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className={cn('flex items-start gap-3 text-sm rounded-xl p-3 bg-gradient-to-r border border-white/20 dark:border-white/10', item.color)}
                    >
                      <div className="rounded-full bg-white/40 dark:bg-white/[0.04] p-1.5 shrink-0">
                        <ItemIcon className="h-3.5 w-3.5 text-foreground" />
                      </div>
                      <span className="leading-relaxed">{item.text}</span>
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl overflow-hidden">
            <button onClick={() => setShowHistory(!showHistory)} className="w-full">
              <CardHeader className="flex flex-row items-center justify-between hover:bg-white/20 dark:hover:bg-white/[0.02] transition-colors rounded-2xl">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <CardTitle className="text-base">SOS History</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" size="sm">{sosHistory.length} events</Badge>
                  <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform duration-300', showHistory && 'rotate-180')} />
                </div>
              </CardHeader>
            </button>
            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <CardContent className="pt-0 space-y-3">
                    {sosHistory.map((item) => (
                      <div key={item.id} className="group flex items-center justify-between rounded-2xl border border-white/20 dark:border-white/10 bg-white/30 dark:bg-white/[0.02] p-4 hover:bg-white/50 dark:hover:bg-white/[0.04] transition-all hover:shadow-md">
                        <div className="flex items-center gap-4">
                          <div className="rounded-xl p-2.5 bg-gradient-to-br from-red-500/20 to-red-600/10 group-hover:scale-110 transition-transform">
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          </div>
                          <div>
                            <p className="text-sm font-bold">{item.type}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              {' '}at{' '}
                              {new Date(item.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                            </p>
                          </div>
                        </div>
                        <Badge variant="success" size="sm" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" /> {item.status}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </>
      )}

      <Dialog open={showCancelConfirm} onOpenChange={setShowCancelConfirm}>
        <DialogContent>
          <DialogHeader onClose={() => setShowCancelConfirm(false)}>
            <DialogTitle>Cancel SOS</DialogTitle>
            <DialogDescription>Are you sure you want to cancel the emergency alert?</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 p-5 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 p-2.5 shadow-lg shadow-amber-500/20 shrink-0">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-amber-600 dark:text-amber-400">Emergency services have been notified</p>
                  <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                    Cancelling will send a false alarm notification to all responders and contacts.
                    Please only cancel if this was a mistake.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-12 rounded-xl font-bold" onClick={() => setShowCancelConfirm(false)}>
                <Shield className="h-4 w-4 mr-2" /> Keep Active
              </Button>
              <Button variant="destructive" className="flex-1 h-12 rounded-xl gap-2" onClick={cancelSOS}>
                <X className="h-4 w-4" /> Yes, Cancel SOS
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
