import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  MapPin,
  Star,
  Clock,
  Ambulance,
  BedDouble,
  Stethoscope,
  HeartPulse,
  SlidersHorizontal,
  Building2,
  Phone,
  Monitor,
  Wind,
  Hospital,
  Navigation,
  X,
  ArrowUpDown,
  ChevronDown,
  Footprints,
  Timer,
  Shield,
  Sparkles,
  Filter,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { hospitals, getBedsByHospital, getDoctorsByHospital } from '@/data/mockData'

const sortOptions = [
  { value: 'distance', label: 'Distance' },
  { value: 'rating', label: 'Rating' },
  { value: 'availability', label: 'Bed Availability' },
]

const departments = [
  'All', 'Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Oncology', 'Emergency',
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] as const } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

const hospitalPositions = [
  { top: '22%', left: '32%' },
  { top: '38%', left: '58%' },
  { top: '58%', left: '22%' },
  { top: '32%', left: '72%' },
  { top: '62%', left: '62%' },
  { top: '48%', left: '42%' },
]

export default function NearbyHospitals() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('All')
  const [sortBy, setSortBy] = useState('distance')
  const [showFilters, setShowFilters] = useState(false)

  const processedHospitals = useMemo(() => {
    let filtered = [...hospitals]
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter((h) => h.name.toLowerCase().includes(q) || h.address.city.toLowerCase().includes(q))
    }
    if (selectedDept !== 'All') {
      const deptKey = selectedDept.toLowerCase().replace(' ', '-')
      filtered = filtered.filter((h) => h.departments.includes(deptKey))
    }
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating
        case 'availability': return b.availableBeds - a.availableBeds
        default: return a.name.localeCompare(b.name)
      }
    })
    return filtered
  }, [searchQuery, selectedDept, sortBy])

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Nearby Hospitals</h1>
        <p className="text-muted-foreground/70 text-sm mt-1.5 leading-relaxed">
          Find the best hospitals near you with real-time bed availability
        </p>
      </motion.div>

      {/* Map Placeholder */}
      <motion.div
        variants={itemVariants}
        className="relative h-[320px] lg:h-[420px] rounded-3xl overflow-hidden bg-gradient-to-br from-sky-900 via-blue-900 to-indigo-900 dark:from-sky-950 dark:via-blue-950 dark:to-indigo-950 border border-white/10 shadow-2xl"
      >
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {hospitals.slice(0, 6).map((h, i) => {
          const pos = hospitalPositions[i]
          if (!pos) return null
          return (
            <motion.div
              key={h._id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 200 }}
              className="absolute z-10 flex flex-col items-center"
              style={{ top: pos.top, left: pos.left }}
            >
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-3 bg-blue-500/20 rounded-full blur-md group-hover:bg-blue-500/30 transition-all" />
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="relative bg-white dark:bg-gray-900 rounded-xl p-2.5 shadow-xl border-2 border-blue-500/50 group-hover:border-blue-500 transition-all"
                >
                  <Hospital className="h-5 w-5 text-blue-600" />
                </motion.div>
                <div className="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/95 dark:bg-gray-900/95 text-xs font-medium rounded-xl px-3 py-1.5 shadow-xl whitespace-nowrap border backdrop-blur-xl">
                  {h.name}
                </div>
              </div>
              <div className="h-3 w-0.5 bg-blue-400/30 rounded-full mt-1" />
            </motion.div>
          )
        })}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <div className="relative">
            <div className="absolute -inset-5 bg-blue-500/20 rounded-full animate-ping" />
            <div className="absolute -inset-3 bg-blue-500/10 rounded-full animate-pulse" />
            <div className="relative h-5 w-5 bg-blue-500 rounded-full border-[3px] border-white shadow-xl shadow-blue-500/50" />
          </div>
        </motion.div>
        <div className="absolute bottom-5 left-5 bg-background/80 backdrop-blur-xl rounded-xl px-3.5 py-2 text-xs font-medium border border-white/20 shadow-lg">
          <MapPin className="h-3 w-3 inline mr-1.5 text-blue-500" />
          Your Location
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div variants={itemVariants} className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1 group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60 group-focus-within:text-blue-500 transition-colors" />
            <Input
              placeholder="Search hospitals by name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10 backdrop-blur-xl rounded-2xl text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-12 rounded-2xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl px-4 pr-11 text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ArrowUpDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/60 pointer-events-none" />
            </div>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                'h-12 rounded-2xl border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl transition-all',
                showFilters && 'border-blue-500/50 bg-blue-500/10'
              )}
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 pt-2">
                {departments.map((dept) => (
                  <motion.button
                    key={dept}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedDept(dept)}
                    className={cn(
                      'px-4 py-2 rounded-xl text-xs font-medium border transition-all duration-300',
                      selectedDept === dept
                        ? 'bg-blue-500 text-white border-blue-500 shadow-lg shadow-blue-500/20'
                        : 'bg-white/40 dark:bg-white/[0.03] text-muted-foreground border-white/30 dark:border-white/10 backdrop-blur-xl hover:border-blue-500/30'
                    )}
                  >
                    {dept}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results count */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground/70">
          Showing <span className="font-semibold text-foreground">{processedHospitals.length}</span> of {hospitals.length} hospitals
        </p>
      </motion.div>

      {/* Hospital Cards */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {processedHospitals.map((hospital) => {
          const hospitalBeds = getBedsByHospital(hospital._id)
          const hospitalDoctors = getDoctorsByHospital(hospital._id)
          const availableBeds = hospitalBeds.filter((b) => b.status === 'available')
          const icuBeds = availableBeds.filter((b) => b.type === 'icu').length
          const generalBeds = availableBeds.filter((b) => b.type === 'general').length
          const emergencyBeds = availableBeds.filter((b) => b.type === 'emergency').length
          const oxygenBeds = availableBeds.filter((b) => b.features.some((f) => f.toLowerCase().includes('oxygen'))).length
          const ventilatorBeds = availableBeds.filter((b) => b.features.some((f) => f.toLowerCase().includes('ventilator'))).length

          return (
            <motion.div key={hospital._id} variants={cardVariants} layout>
              <Card className="group relative overflow-hidden h-full flex flex-col border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                {/* Gradient border accent */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-blue-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Image */}
                <div className="relative h-48 overflow-hidden rounded-t-2xl">
                  <img
                    src={hospital.image}
                    alt={hospital.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge variant="success" size="sm" className="bg-emerald-500/90 text-white border-0 backdrop-blur-sm shadow-lg">
                      <Shield className="h-2.5 w-2.5 mr-1" /> Open 24/7
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-white font-bold text-lg leading-tight drop-shadow-sm">{hospital.name}</h3>
                      <p className="text-white/70 text-xs flex items-center gap-1 mt-0.5 drop-shadow-sm">
                        <MapPin className="h-3 w-3" />
                        {hospital.address.city}, {hospital.address.state}
                      </p>
                    </div>
                    <Badge variant="default" size="lg" className="bg-white/20 text-white border-0 backdrop-blur-sm shadow-lg ml-2 flex-shrink-0">
                      <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {hospital.rating}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-5 flex-1 flex flex-col gap-4">
                  {/* Distance & Info */}
                  <div className="flex items-center gap-3 text-xs text-muted-foreground/80">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10">
                      <Footprints className="h-3.5 w-3.5 text-blue-500" />
                      {Math.floor(Math.random() * 10) + 1} km
                    </span>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/5 border border-amber-500/10">
                      <Timer className="h-3.5 w-3.5 text-amber-500" />
                      {Math.floor(Math.random() * 20) + 5} min
                    </span>
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-500/5 border border-purple-500/10">
                      <Stethoscope className="h-3.5 w-3.5 text-purple-500" />
                      {hospitalDoctors.length} Dr.
                    </span>
                  </div>

                  {/* Bed Availability Grid */}
                  <div className="grid grid-cols-5 gap-2">
                    {[
                      { label: 'ICU', value: icuBeds, color: 'bg-blue-500', max: 5 },
                      { label: 'General', value: generalBeds, color: 'bg-emerald-500', max: 10 },
                      { label: 'Emergency', value: emergencyBeds, color: 'bg-red-500', max: 3 },
                      { label: 'Oxygen', value: oxygenBeds, color: 'bg-purple-500', max: 8 },
                      { label: 'Ventilator', value: ventilatorBeds, color: 'bg-amber-500', max: 4 },
                    ].map((bed) => (
                      <div key={bed.label} className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-muted/30 group/bed hover:bg-muted/50 transition-colors">
                        <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min((bed.value / Math.max(bed.max, 1)) * 100, 100)}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' as const }}
                            className={cn('h-full rounded-full', bed.color)}
                          />
                        </div>
                        <span className="text-xs font-bold tabular-nums">{bed.value}</span>
                        <span className="text-[8px] text-muted-foreground/60 uppercase tracking-wider">{bed.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5 mt-auto pt-1">
                    <Link to={`/nearby-hospitals/${hospital._id}`} className="flex-1">
                      <Button variant="outline" size="md" className="w-full text-xs rounded-xl border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-sm hover:bg-white/60 dark:hover:bg-white/[0.06]">
                        View Details
                      </Button>
                    </Link>
                    <Link to={`/emergency?hospital=${hospital._id}`}>
                      <Button variant="gradient" size="md" className="text-xs rounded-xl shadow-lg shadow-blue-500/20">
                        <HeartPulse className="h-3.5 w-3.5 mr-1.5" />
                        Book Emergency
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Empty State */}
      {processedHospitals.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-16 gap-4"
        >
          <div className="p-4 rounded-2xl bg-muted/30">
            <Building2 className="h-12 w-12 text-muted-foreground/30" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight">No hospitals found</h3>
          <p className="text-sm text-muted-foreground/60">Try adjusting your search or filters</p>
          <Button
            variant="ghost"
            onClick={() => { setSearchQuery(''); setSelectedDept('All') }}
          >
            Clear Filters
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}
