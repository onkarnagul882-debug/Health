import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  Brain,
  Car,
  Flame,
  Baby,
  Skull,
  Pen,
  Mic,
  Phone,
  MapPin,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertTriangle,
  Loader2,
  CheckCircle2,
  Hospital,
  Ambulance,
  Bell,
  Navigation,
  X,
  Circle,
  StopCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

interface EmergencyType {
  id: string
  label: string
  description: string
  icon: typeof Heart
  gradient: string
  iconColor: string
  glowColor: string
}

const emergencyTypes: EmergencyType[] = [
  { id: 'heart-attack', label: 'Heart Attack', description: 'Chest pain, shortness of breath', icon: Heart, gradient: 'from-red-500/20 to-red-600/5', iconColor: 'text-red-500', glowColor: 'shadow-red-500/20' },
  { id: 'stroke', label: 'Stroke', description: 'Facial drooping, slurred speech', icon: Brain, gradient: 'from-purple-500/20 to-purple-600/5', iconColor: 'text-purple-500', glowColor: 'shadow-purple-500/20' },
  { id: 'accident', label: 'Accident', description: 'Road traffic accident, injury', icon: Car, gradient: 'from-orange-500/20 to-orange-600/5', iconColor: 'text-orange-500', glowColor: 'shadow-orange-500/20' },
  { id: 'burn', label: 'Burn', description: 'Thermal, chemical, electrical burns', icon: Flame, gradient: 'from-red-500/20 to-orange-500/5', iconColor: 'text-red-400', glowColor: 'shadow-red-400/20' },
  { id: 'pregnancy', label: 'Pregnancy', description: 'Labor, complications, bleeding', icon: Baby, gradient: 'from-pink-500/20 to-pink-600/5', iconColor: 'text-pink-500', glowColor: 'shadow-pink-500/20' },
  { id: 'poisoning', label: 'Poisoning', description: 'Ingestion, overdose, toxins', icon: Skull, gradient: 'from-yellow-500/20 to-yellow-600/5', iconColor: 'text-yellow-500', glowColor: 'shadow-yellow-500/20' },
  { id: 'custom', label: 'Custom', description: 'Other emergency situation', icon: Pen, gradient: 'from-gray-500/20 to-gray-600/5', iconColor: 'text-gray-400', glowColor: 'shadow-gray-400/20' },
]

const mockContacts = [
  { id: '1', name: 'Priya Sharma', phone: '+91 98765 43210', avatar: 'https://picsum.photos/seed/priya/100/100', relation: 'Wife' },
  { id: '2', name: 'Amit Patel', phone: '+91 98765 43211', avatar: 'https://picsum.photos/seed/amit/100/100', relation: 'Brother' },
  { id: '3', name: 'Dr. Mehta', phone: '+91 98765 43212', avatar: 'https://picsum.photos/seed/dr-mehta/100/100', relation: 'Family Doctor' },
  { id: '4', name: 'Neha Singh', phone: '+91 98765 43213', avatar: 'https://picsum.photos/seed/neha/100/100', relation: 'Neighbor' },
]

const mockHistory = [
  { id: '1', type: 'Cardiac', date: '2026-06-05T10:00:00Z', status: 'Completed', hospital: 'Lilavati Hospital' },
  { id: '2', type: 'Accident', date: '2026-05-28T14:30:00Z', status: 'Completed', hospital: 'Kokilaben Hospital' },
  { id: '3', type: 'Stroke', date: '2026-04-15T08:00:00Z', status: 'Completed', hospital: 'Nanavati Hospital' },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 24 } },
}

function PulseRing({ delay = 0, className }: { delay?: number; className?: string }) {
  return (
    <motion.span
      className={cn('absolute inset-0 rounded-full border-2 border-red-500/40', className)}
      initial={{ scale: 1, opacity: 0.6 }}
      animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' as const, delay }}
    />
  )
}

export default function Emergency() {
  const [showConfirm, setShowConfirm] = useState(false)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [transcription, setTranscription] = useState('')
  const [showHistory, setShowHistory] = useState(false)
  const [isDispatching, setIsDispatching] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isVoiceActive) {
      const phrases = ['I need...', 'I need help...', 'I need help, chest pain...', 'I need help, chest pain, emergency...']
      let i = 0
      intervalRef.current = setInterval(() => {
        if (i < phrases.length) {
          setTranscription(phrases[i]); i++
        } else if (intervalRef.current) clearInterval(intervalRef.current)
      }, 1200)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setTranscription('')
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [isVoiceActive])

  function handleSOS() { setShowConfirm(true) }

  function confirmSOS() {
    setShowConfirm(false)
    setIsDispatching(true)
    setTimeout(() => setIsDispatching(false), 4000)
  }

  return (
    <div className="space-y-8 pb-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Emergency</h1>
          <p className="text-muted-foreground text-sm mt-1">Quick access to emergency services</p>
        </div>
        <Badge variant="destructive" className="animate-pulse gap-1.5 px-3 py-1.5 rounded-xl">
          <span className="h-2 w-2 rounded-full bg-destructive-foreground animate-ping" />
          Emergency Mode
        </Badge>
      </motion.div>

      <AnimatePresence>
        {isDispatching && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-2xl border border-red-500/30 bg-gradient-to-r from-red-500/10 to-transparent p-5 flex items-center gap-4 backdrop-blur-xl shadow-lg shadow-red-500/5"
          >
            <div className="relative">
              <Loader2 className="h-6 w-6 animate-spin text-destructive" />
              <span className="absolute inset-0 h-6 w-6 rounded-full animate-ping bg-destructive/20" />
            </div>
            <div>
              <span className="font-semibold text-destructive">Auto-detecting your location...</span>
              <p className="text-muted-foreground text-sm mt-0.5">Dispatching nearest emergency services to your location</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={staggerContainer} initial="hidden" animate="show" className="flex flex-col items-center py-6">
        <motion.button
          variants={staggerItem}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleSOS}
          className="relative group"
        >
          <PulseRing delay={0} />
          <PulseRing delay={0.8} />
          <PulseRing delay={1.6} />
          <div className="relative flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center rounded-full bg-gradient-to-br from-red-600 via-red-500 to-red-400 shadow-2xl shadow-red-500/50 cursor-pointer group-hover:shadow-red-500/70 transition-shadow duration-300">
            <motion.span
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="text-5xl sm:text-6xl font-black text-white tracking-[0.15em] drop-shadow-lg"
            >
              SOS
            </motion.span>
          </div>
          <motion.p
            initial={{ opacity: 0.6 }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-5 text-sm font-semibold text-destructive text-center tracking-widest uppercase"
          >
            TAP FOR EMERGENCY
          </motion.p>
        </motion.button>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Emergency Type</h2>
          <Badge variant="premium" size="sm" className="gap-1">
            <Circle className="h-2.5 w-2.5 fill-current" /> Select one
          </Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {emergencyTypes.map((type) => {
            const Icon = type.icon
            const isSelected = selectedType === type.id
            return (
              <motion.button
                key={type.id}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedType(isSelected ? null : type.id)}
                className={cn(
                  'relative rounded-2xl border p-5 text-left transition-all duration-300 backdrop-blur-xl',
                  'bg-white/40 dark:bg-white/[0.03]',
                  isSelected
                    ? 'border-red-500/40 ring-2 ring-red-500/20 shadow-xl shadow-red-500/10'
                    : 'border-white/20 dark:border-white/10 hover:border-red-500/20 hover:shadow-lg hover:shadow-red-500/5'
                )}
              >
                {isSelected && (
                  <motion.div
                    layoutId="em-type-glow"
                    className={cn('absolute inset-0 rounded-2xl bg-gradient-to-br opacity-40', type.gradient)}
                    initial={false}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={cn(
                  'relative rounded-xl p-3 w-fit mb-3 bg-gradient-to-br shadow-lg',
                  type.gradient,
                  isSelected ? type.glowColor : 'shadow-black/5'
                )}>
                  <Icon className={cn('h-5 w-5', type.iconColor)} />
                </div>
                <h3 className="relative text-sm font-bold">{type.label}</h3>
                <p className="relative text-xs text-muted-foreground/80 mt-1.5 line-clamp-2 leading-relaxed">{type.description}</p>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="absolute top-3 right-3"
                  >
                    <div className="rounded-full bg-gradient-to-br from-red-500 to-red-600 p-1 shadow-lg shadow-red-500/30">
                      <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                    </div>
                  </motion.div>
                )}
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="overflow-hidden border-white/20 dark:border-white/10">
          <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-red-500/5 to-transparent">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <Mic className="h-4 w-4 text-red-500" />
                Voice Input
              </CardTitle>
              <CardDescription>Describe your emergency</CardDescription>
            </div>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => setIsVoiceActive(!isVoiceActive)}
              className={cn(
                'relative flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300',
                isVoiceActive
                  ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-xl shadow-red-500/30'
                  : 'bg-white/40 dark:bg-white/5 text-muted-foreground hover:bg-white/60 dark:hover:bg-white/10 border border-white/20 dark:border-white/10'
              )}
            >
              {isVoiceActive ? <StopCircle className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              {isVoiceActive && (
                <span className="absolute inset-0 rounded-2xl animate-ping bg-red-500/30" />
              )}
            </motion.button>
          </CardHeader>
          <CardContent>
            {isVoiceActive ? (
              <div className="space-y-4">
                <div className="flex items-end gap-1 h-16 justify-center">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [12, 32 + Math.random() * 28, 12] }}
                      transition={{ duration: 0.5 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.04, ease: 'easeInOut' }}
                      className="w-1.5 rounded-full bg-gradient-to-t from-red-400 to-red-600"
                    />
                  ))}
                </div>
                {transcription && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-center text-muted-foreground italic bg-white/40 dark:bg-white/[0.02] rounded-xl px-4 py-3 border border-white/20 dark:border-white/10"
                  >
                    &ldquo;{transcription}&rdquo;
                  </motion.p>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center py-6 text-muted-foreground gap-2">
                <Mic className="h-8 w-8 opacity-40" />
                <p className="text-sm">Tap the microphone to describe your emergency via voice</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={staggerContainer} initial="hidden" animate="show">
          <Card className="border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="h-4 w-4 text-blue-500" />
                Emergency Contacts
              </CardTitle>
              <CardDescription>Quick access to notify</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-none snap-x snap-mandatory">
                {mockContacts.map((contact) => (
                  <motion.div
                    key={contact.id}
                    variants={staggerItem}
                    className="flex-shrink-0 w-40 snap-start rounded-2xl border border-white/20 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl p-4 text-center space-y-3 hover:shadow-xl hover:border-white/30 dark:hover:border-white/20 transition-all duration-300"
                  >
                    <div className="relative mx-auto w-fit">
                      <Avatar className="mx-auto h-12 w-12 ring-2 ring-white/50 dark:ring-white/10">
                        <AvatarImage src={contact.avatar} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-emerald-500 text-white text-xs font-bold">
                          {contact.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-gray-900" />
                    </div>
                    <div>
                      <p className="text-sm font-bold truncate">{contact.name}</p>
                      <p className="text-[11px] text-muted-foreground">{contact.relation}</p>
                    </div>
                    <p className="text-[11px] text-muted-foreground/70 truncate font-mono">{contact.phone}</p>
                    <Button size="sm" variant="outline" className="w-full h-8 text-xs gap-1.5 rounded-xl border-blue-500/20 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all">
                      <Phone className="h-3 w-3 text-blue-500" /> Call
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate="show">
          <Card className="border-white/20 dark:border-white/10">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-500" />
                Current Location
              </CardTitle>
              <CardDescription>Your shared location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative rounded-2xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 h-36 flex items-center justify-center mb-4 overflow-hidden border border-white/20 dark:border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.08),transparent_70%)]" />
                <div className="relative flex flex-col items-center gap-2">
                  <div className="rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-3 shadow-lg shadow-blue-500/30">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-sm font-medium">42, Marine Drive, Mumbai</span>
                  <span className="text-xs text-muted-foreground font-mono">18.9218&deg; N, 72.8347&deg; E</span>
                </div>
                <Badge variant="success" className="absolute top-3 right-3 text-[10px] gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Navigation className="h-3.5 w-3.5 text-emerald-500" />
                <span>Maharashtra, 400001</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-red-500/20 bg-gradient-to-br from-red-500/5 to-transparent backdrop-blur-xl">
          <CardContent className="p-6">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-5 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-lg shadow-2xl shadow-red-500/30 flex items-center justify-center gap-3 hover:shadow-red-500/40 transition-shadow"
            >
              <Phone className="h-6 w-6 animate-pulse" />
              Call Emergency
            </motion.button>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10">
          <CardHeader className="bg-gradient-to-r from-amber-500/5 to-transparent">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Emergency Instructions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Stay calm and assess the situation',
                'Call emergency services immediately',
                'Provide clear location details',
                'Do not move the patient unless necessary',
                'Follow dispatcher instructions',
                'Keep emergency contacts informed',
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, type: 'spring', stiffness: 260, damping: 24 }}
                  className="flex items-start gap-3 text-sm p-3 rounded-xl bg-white/30 dark:bg-white/[0.02] border border-white/20 dark:border-white/10 hover:bg-white/50 dark:hover:bg-white/[0.04] transition-colors"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-white text-xs font-bold shadow-lg shadow-amber-500/20">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full"
          >
            <CardHeader className="flex flex-row items-center justify-between hover:bg-white/20 dark:hover:bg-white/[0.02] transition-colors rounded-2xl">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <CardTitle className="text-base">Recent Emergency History</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" size="sm">{mockHistory.length} events</Badge>
                {showHistory ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
              </div>
            </CardHeader>
          </button>
          <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <CardContent className="pt-0 space-y-3">
                  {mockHistory.map((item) => (
                    <div key={item.id} className="group flex items-center justify-between rounded-2xl border border-white/20 dark:border-white/10 bg-white/30 dark:bg-white/[0.02] p-4 hover:bg-white/50 dark:hover:bg-white/[0.04] transition-all hover:shadow-md">
                      <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-gradient-to-br from-red-500/20 to-red-600/10 p-2.5 group-hover:scale-110 transition-transform">
                          <Hospital className="h-4 w-4 text-red-500" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{item.type}</p>
                          <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                            <Clock className="h-3 w-3" />
                            {item.hospital}
                          </p>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1.5">
                        <span className="text-xs text-muted-foreground font-mono">
                          {new Date(item.date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                        </span>
                        <Badge variant="success" size="sm" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" /> {item.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent>
          <DialogHeader onClose={() => setShowConfirm(false)}>
            <DialogTitle>Confirm Emergency</DialogTitle>
            <DialogDescription>This will immediately alert emergency services and your emergency contacts.</DialogDescription>
          </DialogHeader>
          <div className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-500/20 p-5 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-red-500 to-red-600 p-2.5 shadow-lg shadow-red-500/30 shrink-0">
                  <AlertTriangle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-destructive">Emergency services will be dispatched</p>
                  <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                    Your location will be shared with emergency responders and your listed emergency contacts.
                    An ambulance will be dispatched to your location immediately.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Ambulance className="h-3.5 w-3.5" />
              <span>Ambulance will be dispatched to your location</span>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-12 rounded-xl" onClick={() => setShowConfirm(false)}>
                Cancel
              </Button>
              <Button variant="destructive" className="flex-1 h-12 rounded-xl gap-2 text-base" onClick={confirmSOS}>
                <Phone className="h-4 w-4" /> Confirm Emergency
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
