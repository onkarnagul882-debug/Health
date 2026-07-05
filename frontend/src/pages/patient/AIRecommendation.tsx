import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  MapPin,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Bed,
  Star,
  Map,
  Stethoscope,
  Clock,
  Ambulance,
  Heart,
  Activity,
  Info,
  X,
  ArrowRight,
  Navigation,
  Gauge,
  Shield,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { hospitals, aiRecommendations } from '@/data/mockData'

const diseases = [
  'Chest Pain / Heart Attack',
  'Stroke Symptoms',
  'Difficulty Breathing',
  'Severe Injury / Trauma',
  'Abdominal Pain',
  'Head Injury',
  'Burns',
  'Poisoning',
  'Pregnancy Complication',
  'Allergic Reaction',
  'Unconsciousness',
  'Seizure',
  'High Fever',
  'Other',
]

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 24 } },
}

const medalEmojis = ['🥇', '🥈', '🥉']

function CircularScore({ score, size = 64 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const color = score >= 90 ? '#10B981' : score >= 80 ? '#3B82F6' : score >= 70 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="currentColor" strokeWidth="4" className="text-white/10" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, ease: 'easeOut' as const, delay: 0.3 }}
        />
      </svg>
      <span className="absolute text-xs font-black" style={{ color }}>{score}</span>
    </div>
  )
}

function ScoreBar({ label, value, max, icon: Icon, color }: { label: string; value: number; max: number; icon: typeof Bed; color: string }) {
  const pct = (value / max) * 100
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <Icon className="h-3 w-3 text-muted-foreground/60" />
          <span className="font-medium">{label}</span>
        </div>
        <span className="font-mono font-bold text-sm">{value}<span className="text-muted-foreground/50 text-xs">/{max}</span></span>
      </div>
      <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' as const }}
          className="absolute inset-y-0 left-0 rounded-full shadow-lg"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}40` }}
        />
      </div>
    </div>
  )
}

function TypingText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('')
  const indexRef = useRef(0)

  useEffect(() => {
    indexRef.current = 0
    setDisplayed('')
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1))
        indexRef.current++
      } else clearInterval(interval)
    }, 20)
    return () => clearInterval(interval)
  }, [text])

  return (
    <span>
      {displayed}
      {displayed.length < text.length && (
        <span className="inline-block w-0.5 h-4 bg-blue-500 ml-0.5 animate-pulse rounded-full" />
      )}
    </span>
  )
}

export default function AIRecommendation() {
  const recommendation = aiRecommendations[0]
  const [selectedDisease, setSelectedDisease] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [selectedHospital, setSelectedHospital] = useState<string | null>(null)
  const [showFormula, setShowFormula] = useState(false)
  const [showRequestFlow, setShowRequestFlow] = useState(false)

  const filteredDiseases = diseases.filter(d =>
    d.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const scoreBreakdown = {
    bedAvailability: { value: 22, max: 30, label: 'Bed Availability', icon: Bed },
    rating: { value: 17, max: 20, label: 'Rating', icon: Star },
    distance: { value: 16, max: 20, label: 'Distance', icon: Map },
    doctorAvailability: { value: 12, max: 15, label: 'Doctor Availability', icon: Stethoscope },
    waitTime: { value: 12, max: 15, label: 'Wait Time', icon: Clock },
  }

  const bars = [
    { ...scoreBreakdown.bedAvailability, color: '#3b82f6' },
    { ...scoreBreakdown.rating, color: '#10B981' },
    { ...scoreBreakdown.distance, color: '#8b5cf6' },
    { ...scoreBreakdown.doctorAvailability, color: '#f59e0b' },
    { ...scoreBreakdown.waitTime, color: '#ef4444' },
  ]

  return (
    <div className="space-y-8 pb-28">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-500 to-emerald-500 p-7 text-white shadow-2xl shadow-blue-500/20"
      >
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/[0.06] rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-white/[0.04] rounded-full translate-y-1/2 -translate-x-1/4" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="relative flex items-start gap-5">
          <div className="rounded-2xl bg-white/15 p-3.5 backdrop-blur-xl shadow-lg">
            <Sparkles className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black tracking-tight">AI Hospital Recommendation</h1>
            <p className="text-white/70 mt-1.5 text-sm leading-relaxed max-w-lg">Smart hospital matching based on your condition and location using real-time data</p>
          </div>
          <Badge variant="secondary" className="bg-white/15 text-white border-0 backdrop-blur-xl hidden sm:flex">
            <Activity className="h-3 w-3 mr-1" /> v2.1 AI
          </Badge>
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2">
          <Badge variant="secondary" className="bg-white/15 text-white hover:bg-white/20 border-0 backdrop-blur-sm">
            <Sparkles className="h-3 w-3 mr-1" /> AI Powered
          </Badge>
          <Badge variant="secondary" className="bg-white/15 text-white hover:bg-white/20 border-0 backdrop-blur-sm">
            <Heart className="h-3 w-3 mr-1" /> Real-time Data
          </Badge>
        </div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                <MapPin className="h-3.5 w-3.5 text-white" />
              </div>
              Your Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative rounded-2xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 h-32 flex items-center justify-center overflow-hidden border border-white/20 dark:border-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.06),transparent_70%)]" />
              <div className="relative flex flex-col items-center gap-2">
                <div className="rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-2.5 shadow-lg shadow-blue-500/20">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <span className="text-sm font-bold">Marine Drive, Mumbai</span>
                <span className="text-xs text-muted-foreground font-mono">18.9218&deg; N, 72.8347&deg; E</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10">
          <CardHeader className="bg-gradient-to-r from-purple-500/5 to-blue-500/5">
            <CardTitle className="text-base">Select Disease / Condition</CardTitle>
            <CardDescription>Choose your primary symptom or condition</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <motion.button
                whileTap={{ scale: 0.99 }}
                onClick={() => setShowSearch(!showSearch)}
                className={cn(
                  'flex h-12 w-full items-center justify-between rounded-2xl border px-4 py-2 text-sm transition-all duration-300 backdrop-blur-xl bg-white/40 dark:bg-white/[0.03]',
                  showSearch ? 'border-blue-500/40 ring-2 ring-blue-500/20 shadow-lg shadow-blue-500/10' : 'border-white/20 dark:border-white/10 hover:border-blue-500/30'
                )}
              >
                <span className={cn('flex items-center gap-2', selectedDisease ? 'text-foreground font-medium' : 'text-muted-foreground')}>
                  {selectedDisease ? (
                    <>
                      <Activity className="h-4 w-4 text-blue-500" />
                      {selectedDisease}
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4" />
                      Search or select a condition...
                    </>
                  )}
                </span>
                <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform duration-300', showSearch && 'rotate-180')} />
              </motion.button>
              <AnimatePresence>
                {showSearch && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: -8, height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="absolute z-20 mt-2 w-full rounded-2xl border border-white/20 dark:border-white/10 bg-card/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
                  >
                    <div className="p-3 border-b border-white/10">
                      <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <input
                          placeholder="Search conditions..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full h-10 rounded-xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/40 transition-all"
                          autoFocus
                        />
                      </div>
                    </div>
                    <div className="max-h-56 overflow-y-auto p-2 space-y-0.5">
                      {filteredDiseases.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">No conditions found</div>
                      ) : (
                        filteredDiseases.map((disease) => (
                          <motion.button
                            key={disease}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                              setSelectedDisease(disease)
                              setShowSearch(false)
                              setSearchQuery('')
                            }}
                            className={cn(
                              'w-full rounded-xl px-4 py-3 text-left text-sm transition-all',
                              selectedDisease === disease
                                ? 'bg-gradient-to-r from-blue-500/10 to-emerald-500/10 font-bold text-blue-600 dark:text-blue-400 border border-blue-500/20'
                                : 'hover:bg-white/40 dark:hover:bg-white/[0.04] text-muted-foreground hover:text-foreground border border-transparent'
                            )}
                          >
                            {disease}
                          </motion.button>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {selectedDisease && recommendation && (
        <>
          <motion.div variants={staggerContainer} initial="hidden" animate="show">
            <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 backdrop-blur-xl overflow-hidden">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 p-2.5 shadow-lg shadow-blue-500/20">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-base">AI Analysis</CardTitle>
                    <CardDescription>Severity assessment & recommendation</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="flex-1 space-y-3">
                    <p className="text-sm font-bold flex items-center gap-2">
                      <Gauge className="h-4 w-4 text-blue-500" />
                      Severity Score
                    </p>
                    <div className="relative pt-1">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Low</span>
                        <span className="font-bold text-destructive flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" /> Critical</span>
                      </div>
                      <div className="relative h-3 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '85%' }}
                          transition={{ duration: 1.8, ease: 'easeOut' as const }}
                          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 via-orange-500 to-red-500 shadow-lg shadow-red-500/20"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white text-2xl font-black shadow-2xl shadow-red-500/30">
                      8.5
                    </div>
                  </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

                <div>
                  <p className="text-sm font-bold mb-3 flex items-center gap-2">
                    <Activity className="h-4 w-4 text-purple-500" />
                    Condition Summary
                  </p>
                  <div className="rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 p-4 backdrop-blur-xl">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      <TypingText text={recommendation.analysis} />
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Confidence', value: '94%', icon: Shield, color: 'text-blue-500' },
                    { label: 'Urgency', value: 'Critical', icon: Activity, color: 'text-red-500' },
                    { label: 'Hospitals', value: '3 matched', icon: Map, color: 'text-emerald-500' },
                  ].map((metric) => {
                    const MetricIcon = metric.icon
                    return (
                      <div key={metric.label} className="text-center rounded-xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 p-3 backdrop-blur-xl">
                        <MetricIcon className={cn('h-4 w-4 mx-auto mb-1', metric.color)} />
                        <p className="text-lg font-black">{metric.value}</p>
                        <p className="text-[10px] text-muted-foreground">{metric.label}</p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" animate="show">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Recommended Hospitals</h2>
              <Badge variant="premium" className="gap-1.5 px-3 py-1">
                <Sparkles className="h-3 w-3" /> AI Ranked
              </Badge>
            </div>

            <div className="space-y-5">
              {recommendation.recommendedHospitals.map((rec, index) => {
                const hospital = hospitals.find(h => h._id === rec.hospitalId)
                if (!hospital) return null
                const isSelected = selectedHospital === hospital._id
                const medal = medalEmojis[index]

                return (
                  <motion.div
                    key={hospital._id}
                    variants={staggerItem}
                    whileHover={{ y: -6, scale: 1.005 }}
                    layout
                    className={cn(
                      'relative rounded-2xl border transition-all duration-500 overflow-hidden backdrop-blur-xl',
                      isSelected
                        ? 'border-blue-500/40 ring-2 ring-blue-500/20 shadow-2xl shadow-blue-500/10'
                        : 'border-white/20 dark:border-white/10 hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5'
                    )}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="hospital-glow"
                        className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 pointer-events-none"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <div className="p-5">
                      <div className="flex items-start gap-5">
                        <div className="relative flex-shrink-0">
                          <div className="h-20 w-20 rounded-2xl overflow-hidden shadow-lg ring-2 ring-white/20 dark:ring-white/10">
                            <img
                              src={hospital.image}
                              alt={hospital.name}
                              className="h-full w-full object-cover"
                              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
                            />
                          </div>
                          <span className="absolute -top-2.5 -left-2.5 text-2xl drop-shadow-lg">{medal}</span>
                          <div className="absolute -bottom-2 -right-2">
                            <div className="rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg shadow-blue-500/20">
                              <Shield className="h-3 w-3 text-white" />
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-bold text-base leading-tight">{hospital.name}</h3>
                              <div className="flex items-center gap-3 mt-2 flex-wrap">
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/30 dark:bg-white/[0.03] px-2.5 py-1 rounded-full border border-white/20 dark:border-white/10">
                                  <Navigation className="h-3 w-3 text-blue-500" />
                                  {rec.distance} km
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground bg-white/30 dark:bg-white/[0.03] px-2.5 py-1 rounded-full border border-white/20 dark:border-white/10">
                                  <Clock className="h-3 w-3 text-amber-500" />
                                  {rec.eta} min
                                </div>
                                <Badge variant="success" size="sm" className="gap-1">
                                  <Bed className="h-3 w-3" />
                                  {rec.availableBeds} beds
                                </Badge>
                              </div>
                            </div>
                            <CircularScore score={rec.matchScore} />
                          </div>

                          <div className="mt-4 space-y-2">
                            {rec.reasons.map((reason, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-2.5 text-xs text-muted-foreground bg-white/20 dark:bg-white/[0.02] rounded-xl px-3 py-2 border border-white/10"
                              >
                                <span className="rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 p-0.5 shrink-0 mt-0.5 shadow-lg shadow-emerald-500/20">
                                  <CheckCircle2 className="h-3 w-3 text-white" />
                                </span>
                                <span className="leading-relaxed">{reason}</span>
                              </motion.div>
                            ))}
                          </div>

                          <div className="mt-5 space-y-3">
                            <div className="flex items-center gap-2">
                              <div className="h-px flex-1 bg-gradient-to-r from-blue-500/20 to-transparent" />
                              <p className="text-xs font-bold text-muted-foreground tracking-wider uppercase">Score Breakdown</p>
                              <div className="h-px flex-1 bg-gradient-to-l from-blue-500/20 to-transparent" />
                            </div>
                            {bars.map((bar) => (
                              <ScoreBar key={bar.label} {...bar} />
                            ))}
                          </div>

                          <motion.div className="mt-6 flex gap-3" whileHover={{ scale: 1.01 }}>
                            <Button
                              size="lg"
                              variant={isSelected ? 'gradient' : 'outline'}
                              className={cn(
                                'flex-1 rounded-2xl font-bold text-sm h-12',
                                isSelected && 'shadow-xl shadow-blue-500/20'
                              )}
                              onClick={() => setSelectedHospital(isSelected ? null : hospital._id)}
                            >
                              {isSelected ? (
                                <><CheckCircle2 className="h-4 w-4" /> Hospital Selected</>
                              ) : (
                                'Select Hospital'
                              )}
                            </Button>
                            {isSelected && (
                              <Button
                                size="lg"
                                variant="gradient-destructive"
                                className="flex-1 gap-2 rounded-2xl font-bold text-sm h-12 shadow-xl shadow-red-500/20"
                              >
                                <Ambulance className="h-4 w-4" /> Emergency Request
                              </Button>
                            )}
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" animate="show">
            <Card className="border-white/20 dark:border-white/10 overflow-hidden">
              <button
                onClick={() => setShowFormula(!showFormula)}
                className="w-full"
              >
                <CardHeader className="flex flex-row items-center justify-between hover:bg-white/20 dark:hover:bg-white/[0.02] transition-colors rounded-2xl">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 p-1.5 shadow-lg">
                      <Info className="h-3.5 w-3.5 text-white" />
                    </div>
                    <CardTitle className="text-base">How AI Score is Calculated</CardTitle>
                  </div>
                  <div className={cn('transition-transform duration-300', showFormula && 'rotate-180')}>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardHeader>
              </button>
              <AnimatePresence>
                {showFormula && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <CardContent className="pt-0 space-y-4">
                      <div className="rounded-2xl bg-gradient-to-br from-blue-500/5 to-emerald-500/5 border border-white/20 dark:border-white/10 p-5 backdrop-blur-xl">
                        <p className="text-sm font-mono font-bold mb-4 text-center tracking-tight">
                          <span className="text-blue-500">AI Score</span> = <span className="text-blue-400">Bed(30)</span> + <span className="text-emerald-400">Rating(20)</span> + <span className="text-purple-400">Distance(20)</span> + <span className="text-amber-400">Doctors(15)</span> + <span className="text-red-400">Wait(15)</span>
                        </p>
                        <div className="space-y-3">
                          {[
                            { label: 'Bed Availability', value: '30 pts', desc: 'Available beds matching your condition', color: 'bg-blue-500', gradient: 'from-blue-500/20 to-blue-600/10' },
                            { label: 'Rating', value: '20 pts', desc: 'Hospital rating & patient reviews', color: 'bg-emerald-500', gradient: 'from-emerald-500/20 to-emerald-600/10' },
                            { label: 'Distance', value: '20 pts', desc: 'Proximity to your current location', color: 'bg-purple-500', gradient: 'from-purple-500/20 to-purple-600/10' },
                            { label: 'Doctor Availability', value: '15 pts', desc: 'Available specialists for your condition', color: 'bg-amber-500', gradient: 'from-amber-500/20 to-amber-600/10' },
                            { label: 'Wait Time', value: '15 pts', desc: 'Estimated wait time in emergency', color: 'bg-red-500', gradient: 'from-red-500/20 to-red-600/10' },
                          ].map((item) => (
                            <div key={item.label} className={cn('flex items-center gap-4 text-sm rounded-xl p-3 bg-gradient-to-r border border-white/10', item.gradient)}>
                              <div className={cn('h-3 w-3 rounded-full shrink-0 shadow-lg', item.color)} />
                              <span className="flex-1 font-medium">{item.label}</span>
                              <span className="text-xs text-muted-foreground hidden sm:block">{item.desc}</span>
                              <span className="font-mono font-bold">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        </>
      )}

      {selectedHospital && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-30 lg:left-64 lg:right-0 border-t border-white/20 dark:border-white/10 bg-card/95 backdrop-blur-2xl p-4 shadow-2xl"
        >
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-emerald-500 p-3 shadow-xl shadow-blue-500/30">
                <Ambulance className="h-6 w-6 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">
                  {hospitals.find(h => h._id === selectedHospital)?.name}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Ready to dispatch emergency request
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedHospital(null)}
                className="rounded-xl h-10"
              >
                <X className="h-4 w-4 mr-1" /> Cancel
              </Button>
              <Button
                size="sm"
                variant="gradient-destructive"
                onClick={() => setShowRequestFlow(true)}
                className="rounded-xl h-10 gap-1.5 shadow-lg"
              >
                <Ambulance className="h-4 w-4" /> Emergency Request
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      <AnimatePresence>
        {showRequestFlow && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="relative w-full max-w-md mx-4 rounded-2xl border border-white/20 dark:border-white/10 bg-card/95 backdrop-blur-2xl shadow-2xl p-7"
            >
              <button
                onClick={() => setShowRequestFlow(false)}
                className="absolute right-4 top-4 rounded-xl p-2 text-muted-foreground hover:bg-white/40 dark:hover:bg-white/[0.04] transition-all"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="text-center space-y-5">
                <div className="mx-auto rounded-full bg-gradient-to-br from-red-500 to-orange-500 p-4 w-fit shadow-2xl shadow-red-500/30">
                  <Ambulance className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-xl font-bold">Confirm Emergency Request</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  An emergency request will be sent to{' '}
                  <span className="font-bold text-foreground">
                    {hospitals.find(h => h._id === selectedHospital)?.name}
                  </span>
                  . An ambulance will be dispatched to your location immediately.
                </p>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="flex-1 h-12 rounded-xl" onClick={() => setShowRequestFlow(false)}>
                    Cancel
                  </Button>
                  <Button variant="destructive" className="flex-1 h-12 rounded-xl gap-2">
                    <ArrowRight className="h-4 w-4" /> Send Request
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
