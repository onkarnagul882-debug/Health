import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Building2,
  MapPin,
  Star,
  Clock,
  Phone,
  Ambulance,
  BedDouble,
  Stethoscope,
  HeartPulse,
  ChevronRight,
  ArrowLeft,
  Navigation,
  Shield,
  Users,
  Calendar,
  CheckCircle2,
  XCircle,
  Eye,
  Syringe,
  Monitor,
  Droplets,
  Wind,
  Activity,
  AlertTriangle,
  Share2,
  Scissors,
  Baby,
  Car,
  Coffee,
  CreditCard,
  Beaker,
  Pill,
  Scan,
  Truck,
  Flame,
  Dna,
  Hospital,
  Timer,
  Footprints,
  Sparkles,
  BadgeCheck,
  ChevronLeft,
  Image as ImageIcon,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import {
  getHospitalById,
  getBedsByHospital,
  getDoctorsByHospital,
  getAmbulancesByHospital,
  getFacilitiesByHospital,
  departments,
} from '@/data/mockData'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

const departmentIcons: Record<string, typeof Building2> = {
  cardiology: HeartPulse,
  neurology: Activity,
  orthopedics: Activity,
  pediatrics: Baby,
  oncology: Dna,
  emergency: Ambulance,
  radiology: Scan,
  anesthesiology: Syringe,
  dermatology: Eye,
  ophthalmology: Eye,
  ent: Activity,
  gastroenterology: Activity,
  pulmonology: Wind,
  nephrology: Droplets,
  urology: Activity,
  endocrinology: Activity,
  psychiatry: Activity,
  gynecology: Activity,
  'general-surgery': Scissors,
  'plastic-surgery': Scissors,
}

const facilityIcons: Record<string, typeof Building2> = {
  'emergency-247': Ambulance,
  icu: Monitor,
  'operation-theatre': Syringe,
  pharmacy: Pill,
  lab: Beaker,
  'blood-bank': Droplets,
  'ambulance-service': Truck,
  'diagnostic-center': Scan,
  cafeteria: Coffee,
  parking: Car,
  atm: CreditCard,
  mri: Scan,
  'ct-scan': Scan,
  'x-ray': Scan,
  dialysis: Droplets,
  nicu: Baby,
  picu: Baby,
  'burn-unit': Flame,
}

const bedTypeLabels: Record<string, string> = {
  icu: 'ICU', general: 'General', emergency: 'Emergency', nicu: 'NICU',
  picu: 'PICU', private: 'Private', deluxe: 'Deluxe', recovery: 'Recovery',
  operation_theatre: 'OT',
}

const bedTypeColors: Record<string, string> = {
  icu: 'from-blue-500 to-cyan-500', general: 'from-emerald-500 to-green-500',
  emergency: 'from-red-500 to-orange-500', nicu: 'from-pink-500 to-rose-500',
  picu: 'from-purple-500 to-violet-500', private: 'from-amber-500 to-yellow-500',
  deluxe: 'from-indigo-500 to-purple-500', recovery: 'from-teal-500 to-emerald-500',
  operation_theatre: 'from-gray-500 to-slate-500',
}

export default function HospitalDetails() {
  const { id } = useParams<{ id: string }>()
  const hospital = getHospitalById(id || '')
  const [expandedImage, setExpandedImage] = useState<string | null>(null)

  if (!hospital) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-5">
        <div className="p-4 rounded-2xl bg-red-500/10">
          <AlertTriangle className="h-12 w-12 text-red-500" />
        </div>
        <h2 className="text-xl font-semibold tracking-tight">Hospital not found</h2>
        <p className="text-muted-foreground/60 text-sm">The hospital you're looking for doesn't exist.</p>
        <Link to="/nearby-hospitals">
          <Button variant="outline" className="rounded-xl">
            <ArrowLeft className="h-4 w-4 mr-1.5" /> Back to hospitals
          </Button>
        </Link>
      </div>
    )
  }

  const hospitalBeds = getBedsByHospital(hospital._id)
  const hospitalDoctors = getDoctorsByHospital(hospital._id)
  const hospitalAmbulances = getAmbulancesByHospital(hospital._id)
  const hospitalFacilities = getFacilitiesByHospital(hospital._id)
  const hospitalDepartments = departments.filter((d) => hospital.departments.includes(d.id))

  const totalAvailable = hospitalBeds.filter((b) => b.status === 'available').length
  const totalOccupied = hospitalBeds.filter((b) => b.status === 'occupied').length
  const totalMaintenance = hospitalBeds.filter((b) => b.status === 'maintenance').length

  const bedTypeDistribution = ['icu', 'general', 'emergency', 'nicu', 'picu', 'private', 'deluxe', 'recovery', 'operation_theatre']
    .map((type) => {
      const bedsOfType = hospitalBeds.filter((b) => b.type === type)
      const available = bedsOfType.filter((b) => b.status === 'available').length
      const total = bedsOfType.length
      return { type, label: bedTypeLabels[type] || type, available, total }
    })
    .filter((b) => b.total > 0)

  const galleryImages = [
    `https://picsum.photos/seed/${hospital._id}-1/800/500`,
    `https://picsum.photos/seed/${hospital._id}-2/800/500`,
    `https://picsum.photos/seed/${hospital._id}-3/800/500`,
    `https://picsum.photos/seed/${hospital._id}-4/800/500`,
  ]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      {/* Back button */}
      <motion.div variants={itemVariants}>
        <Link
          to="/nearby-hospitals"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground/70 hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" /> Back to Hospitals
        </Link>
      </motion.div>

      {/* Hero Section */}
      <motion.div variants={itemVariants} className="relative h-[340px] lg:h-[460px] rounded-3xl overflow-hidden shadow-2xl">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge variant="success" size="lg" className="bg-emerald-500/90 text-white border-0 backdrop-blur-sm shadow-lg">
            <Shield className="h-3 w-3 mr-1" /> Open 24/7
          </Badge>
          <Badge variant="default" size="lg" className="bg-white/20 text-white border-0 backdrop-blur-sm shadow-lg">
            <Sparkles className="h-3 w-3 mr-1" /> Verified
          </Badge>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="text-white">
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-0 backdrop-blur-sm shadow-lg">
                  <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                  {hospital.rating}
                </Badge>
                <Badge variant="secondary" className="bg-white/15 text-white/90 border-0 backdrop-blur-sm text-xs">
                  <Calendar className="h-3 w-3 mr-1" /> Est. {hospital.establishedYear}
                </Badge>
              </div>
              <h1 className="text-3xl lg:text-5xl font-bold tracking-tight drop-shadow-sm">{hospital.name}</h1>
              <p className="text-white/70 text-sm mt-1.5 flex items-center gap-1.5 drop-shadow-sm">
                <MapPin className="h-4 w-4" />
                {hospital.address.street}, {hospital.address.city}, {hospital.address.state}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" size="lg" className="bg-white/20 text-white border-0 backdrop-blur-sm hover:bg-white/30 shadow-lg rounded-xl">
                <Share2 className="h-4 w-4 mr-1.5" /> Share
              </Button>
              <Link to={`/emergency?hospital=${hospital._id}`}>
                <Button variant="gradient-destructive" size="lg" className="shadow-xl shadow-red-500/30 rounded-xl">
                  <HeartPulse className="h-5 w-5 mr-1.5" /> One-Click Emergency
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Info Bar */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Total Beds', value: hospital.totalBeds, icon: BedDouble, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Available', value: totalAvailable, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Doctors', value: hospitalDoctors.length, icon: Stethoscope, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Departments', value: hospitalDepartments.length, icon: Building2, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Ambulances', value: hospitalAmbulances.length, icon: Ambulance, color: 'text-red-500', bg: 'bg-red-500/10' },
        ].map((stat) => (
          <Card key={stat.label} className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-lg transition-all">
            <CardContent className="p-4 lg:p-5 flex items-center gap-3.5">
              <div className={cn('p-3 rounded-xl', stat.bg)}>
                <stat.icon className={cn('h-5 w-5', stat.color)} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground/70">{stat.label}</p>
                <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Gallery */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-500/10">
                <ImageIcon className="h-4 w-4 text-blue-500" />
              </div>
              <CardTitle className="text-lg tracking-tight">Gallery</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {galleryImages.map((img, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={cn(
                    'relative h-36 lg:h-44 rounded-2xl overflow-hidden cursor-pointer group shadow-lg',
                    expandedImage === img && 'ring-2 ring-blue-500'
                  )}
                  onClick={() => setExpandedImage(expandedImage === img ? null : img)}
                >
                  <img src={img} alt={`${hospital.name} ${i + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* About + Emergency Contact */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* About */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <Hospital className="h-4 w-4 text-blue-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">About</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground/80 leading-relaxed">
                {hospital.name} is a premier healthcare institution established in {hospital.establishedYear},
                located in the heart of {hospital.address.city}. With {hospital.totalBeds} beds and
                {hospitalDoctors.length} highly qualified doctors across {hospitalDepartments.length} specialized
                departments, we provide world-class medical care with compassion and cutting-edge technology.
              </p>
              <p className="text-sm text-muted-foreground/80 leading-relaxed">
                Our hospital is equipped with state-of-the-art infrastructure including advanced ICUs, modern
                operation theatres, comprehensive diagnostic facilities, and 24/7 emergency services.
              </p>
              <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 rounded-xl px-4 py-2.5 border border-emerald-500/10">
                <BadgeCheck className="h-4 w-4" />
                <span className="font-medium">Verified by Health Ministry</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Emergency Contact */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-rose-500/5 pointer-events-none" />
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-red-500/10">
                  <Phone className="h-4 w-4 text-red-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Emergency Contact</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative p-5 rounded-2xl bg-gradient-to-br from-red-500/[0.08] to-rose-500/[0.08] border border-red-500/20 text-center group-hover:border-red-500/30 transition-colors">
                <div className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-red-500/10 blur-2xl" />
                <p className="text-3xl font-bold tracking-tight text-red-600 dark:text-red-400">{hospital.phone}</p>
                <p className="text-xs text-muted-foreground/70 mt-1">Direct Emergency Line</p>
              </div>
              <a href={`tel:${hospital.phone}`}>
                <Button variant="gradient-destructive" className="w-full rounded-xl" size="lg">
                  <Phone className="h-4 w-4 mr-2" /> Call Now
                </Button>
              </a>
              <Button variant="outline" className="w-full rounded-xl border-white/30 dark:border-white/10" size="lg">
                <Navigation className="h-4 w-4 mr-2" /> Navigate to Hospital
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Departments */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-500/10">
                <Building2 className="h-4 w-4 text-purple-500" />
              </div>
              <CardTitle className="text-lg tracking-tight">
                Departments
                <span className="text-muted-foreground/60 text-sm font-normal ml-2">({hospitalDepartments.length})</span>
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {hospitalDepartments.map((dept) => {
                const Icon = departmentIcons[dept.id] || Building2
                return (
                  <motion.div
                    key={dept.id}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className="p-4 rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:border-blue-500/20 hover:bg-blue-500/[0.02] transition-all duration-300 space-y-2.5 group/dep"
                  >
                    <div className="p-2.5 rounded-xl bg-blue-500/10 w-fit group-hover/dep:bg-blue-500/20 transition-colors">
                      <Icon className="h-4 w-4 text-blue-500" />
                    </div>
                    <p className="text-sm font-semibold">{dept.name}</p>
                    <p className="text-xs text-muted-foreground/70 leading-relaxed">{dept.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Facilities */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/10">
                <Shield className="h-4 w-4 text-emerald-500" />
              </div>
              <CardTitle className="text-lg tracking-tight">Facilities</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {hospitalFacilities.map((fac) => {
                const Icon = facilityIcons[fac.id] || CheckCircle2
                return (
                  <motion.div
                    key={fac.id}
                    whileHover={{ y: -2 }}
                    className={cn(
                      'flex items-center gap-3 p-3.5 rounded-2xl border transition-all duration-300',
                      fac.available
                        ? 'bg-white/40 dark:bg-white/[0.03] border-white/20 dark:border-white/5 hover:border-emerald-500/20 hover:bg-emerald-500/[0.02]'
                        : 'bg-white/20 dark:bg-white/[0.01] border-white/10 dark:border-white/[0.02] opacity-60'
                    )}
                  >
                    <div className={cn('p-2 rounded-xl', fac.available ? 'bg-emerald-500/10' : 'bg-red-500/10')}>
                      <Icon className={cn('h-4 w-4', fac.available ? 'text-emerald-500' : 'text-red-500')} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{fac.name}</p>
                      {fac.available ? (
                        <span className="text-[10px] text-emerald-500 flex items-center gap-0.5">
                          <CheckCircle2 className="h-2.5 w-2.5" /> Available
                        </span>
                      ) : (
                        <span className="text-[10px] text-red-500 flex items-center gap-0.5">
                          <XCircle className="h-2.5 w-2.5" /> Unavailable
                        </span>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Live Bed Availability */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blue-500/10">
                <BedDouble className="h-4 w-4 text-blue-500" />
              </div>
              <div>
                <CardTitle className="text-lg tracking-tight">Live Bed Availability</CardTitle>
                <CardDescription>Real-time bed status across all departments</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bedTypeDistribution.map((bt) => {
                const pct = bt.total > 0 ? Math.round((bt.available / bt.total) * 100) : 0
                return (
                  <motion.div
                    key={bt.type}
                    whileHover={{ y: -2, scale: 1.01 }}
                    className="relative p-5 rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:shadow-lg transition-all duration-300 overflow-hidden group/bed"
                  >
                    <div className={cn(
                      'absolute top-0 left-0 h-1 w-full bg-gradient-to-r opacity-60',
                      bedTypeColors[bt.type] || 'from-blue-500 to-gray-500'
                    )} />
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <div className={cn('p-2 rounded-xl', pct > 50 ? 'bg-emerald-500/10' : pct > 25 ? 'bg-amber-500/10' : 'bg-red-500/10')}>
                          <BedDouble className={cn('h-4 w-4', pct > 50 ? 'text-emerald-500' : pct > 25 ? 'text-amber-500' : 'text-red-500')} />
                        </div>
                        <span className="text-sm font-semibold">{bt.label}</span>
                      </div>
                      <Badge
                        variant={pct > 50 ? 'success' : pct > 25 ? 'warning' : 'destructive'}
                        size="sm"
                        className="text-[10px]"
                      >
                        {bt.available}/{bt.total}
                      </Badge>
                    </div>
                    <div className="relative h-2.5 rounded-full bg-muted/50 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' as const }}
                        className={cn(
                          'h-full rounded-full transition-all',
                          pct > 50 ? 'bg-gradient-to-r from-emerald-500 to-green-400' : pct > 25 ? 'bg-gradient-to-r from-amber-500 to-yellow-400' : 'bg-gradient-to-r from-red-500 to-rose-400'
                        )}
                      />
                    </div>
                    <p className="text-xs text-right text-muted-foreground/60 mt-1.5">{pct}% available</p>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Doctors Section */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-500/10">
                <Stethoscope className="h-4 w-4 text-purple-500" />
              </div>
              <CardTitle className="text-lg tracking-tight">
                Our Doctors
                <span className="text-muted-foreground/60 text-sm font-normal ml-2">({hospitalDoctors.length})</span>
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide -mx-1 px-1">
              {hospitalDoctors.map((doctor) => (
                <motion.div
                  key={doctor._id}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="min-w-[210px] flex-shrink-0 p-5 rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:border-purple-500/20 hover:shadow-xl transition-all duration-300 space-y-3.5"
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="relative">
                      <Avatar className="h-18 w-18 ring-2 ring-purple-500/20 group-hover:ring-purple-500/40 transition-all">
                        <AvatarImage src={doctor.image} alt={doctor.name} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-600 dark:text-purple-400 font-bold">
                          {doctor.name.split(' ').map((n) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {doctor.isAvailable && (
                        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-background" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{doctor.name}</p>
                      <p className="text-xs text-muted-foreground/70">{doctor.specialization}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground/70">
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/5 border border-amber-500/10">
                      <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                      {doctor.rating}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10">
                      <Calendar className="h-3 w-3 text-blue-500" />
                      {doctor.experience}yrs
                    </span>
                  </div>
                  {doctor.isAvailable ? (
                    <Badge variant="success" size="sm" className="w-full justify-center">
                      <BadgeCheck className="h-2.5 w-2.5 mr-1" /> Available Today
                    </Badge>
                  ) : (
                    <Badge variant="secondary" size="sm" className="w-full justify-center">
                      Not Available
                    </Badge>
                  )}
                </motion.div>
              ))}
              {hospitalDoctors.length === 0 && (
                <div className="flex items-center justify-center w-full py-8 text-sm text-muted-foreground/60">
                  No doctors listed
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Waiting Time + Location Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Estimated Waiting Time */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/10">
                  <Timer className="h-4 w-4 text-amber-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Estimated Waiting Time</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { label: 'Emergency', time: '5-10 min', pct: 25, color: 'bg-emerald-500' },
                { label: 'ICU Admission', time: '15-30 min', pct: 50, color: 'bg-amber-500' },
                { label: 'General Admission', time: '30-60 min', pct: 75, color: 'bg-blue-500' },
              ].map((wt) => (
                <div key={wt.label} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{wt.label}</span>
                    <span className="text-xs text-muted-foreground/70">{wt.time}</span>
                  </div>
                  <div className="relative h-2.5 rounded-full bg-muted/50 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${wt.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' as const }}
                      className={cn('h-full rounded-full', wt.color)}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Location Map */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <MapPin className="h-4 w-4 text-blue-500" />
                </div>
                <div>
                  <CardTitle className="text-lg tracking-tight">Location</CardTitle>
                  <CardDescription>{hospital.address.street}, {hospital.address.city}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative h-[220px] rounded-2xl overflow-hidden bg-gradient-to-br from-sky-900/90 to-indigo-900/90 border border-white/10 shadow-lg">
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
                    `,
                    backgroundSize: '35px 35px',
                  }}
                />
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.3 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <div className="relative">
                    <div className="absolute -inset-4 bg-red-500/20 rounded-full animate-ping" />
                    <div className="absolute -inset-2 bg-red-500/10 rounded-full animate-pulse" />
                    <div className="relative bg-gradient-to-br from-red-500 to-rose-600 rounded-xl p-2.5 shadow-xl border-2 border-white">
                      <Hospital className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </motion.div>
                <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-xl rounded-xl px-3 py-1.5 text-xs font-medium border border-white/20 shadow-lg">
                  <MapPin className="h-3 w-3 inline mr-1 text-blue-500" />
                  {hospital.address.street}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row gap-3">
        <Link to={`/emergency?hospital=${hospital._id}`} className="flex-1">
          <Button variant="gradient-destructive" size="xl" className="w-full text-base rounded-2xl shadow-xl shadow-red-500/20">
            <HeartPulse className="h-5 w-5 mr-2" /> One-Click Emergency Request
          </Button>
        </Link>
        <Button variant="gradient" size="xl" className="text-base rounded-2xl shadow-xl shadow-blue-500/20">
          <Ambulance className="h-5 w-5 mr-2" /> Book Ambulance
        </Button>
        <Button variant="outline" size="xl" className="text-base rounded-2xl border-white/30 dark:border-white/10">
          <Navigation className="h-5 w-5 mr-2" /> Navigate to Hospital
        </Button>
      </motion.div>
    </motion.div>
  )
}
