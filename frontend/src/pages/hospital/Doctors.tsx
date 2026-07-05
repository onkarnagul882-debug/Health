import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Star, MapPin, Clock, Phone, Mail, Stethoscope, Award, Briefcase, GraduationCap } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { doctors } from '@/data/mockData'
import { getInitials, formatDate } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const specializations = [...new Set(doctors.map(d => d.specialization))]

function AnimatedCounter({ value, label, icon: Icon, color }: { value: number; label: string; icon: any; color: string }) {
  return (
    <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all">
      <CardContent className="p-5 flex items-center gap-4">
        <div className={cn('p-3 rounded-xl', color.replace('text-', 'bg-').replace('500', '500/10'))}>
          <Icon className={cn('h-5 w-5', color)} />
        </div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function HospitalDoctors() {
  const [search, setSearch] = useState('')
  const [activeSpec, setActiveSpec] = useState<string | null>(null)

  const filtered = doctors.filter(d => {
    if (activeSpec && d.specialization !== activeSpec) return false
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.specialization.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const stats = [
    { value: doctors.length, label: 'Total Doctors', icon: Stethoscope, color: 'text-blue-500' },
    { value: specializations.length, label: 'Specializations', icon: Award, color: 'text-emerald-500' },
    { value: doctors.filter(d => d.isAvailable).length, label: 'Available Now', icon: Briefcase, color: 'text-amber-500' },
    { value: Math.round(doctors.reduce((a, d) => a + d.experience, 0) / doctors.length), label: 'Avg Experience (yrs)', icon: GraduationCap, color: 'text-purple-500' },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Doctors</h1>
          <p className="text-muted-foreground mt-1">Manage hospital doctors and specialists</p>
        </div>
        <Button variant="gradient">+ Add Doctor</Button>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {stats.map((s, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
            <AnimatedCounter {...s} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search doctors..." className="pl-10 h-10 bg-white/40 dark:bg-white/[0.02] border-white/20 dark:border-white/5" />
        </div>
        <div className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto flex-wrap">
          <button onClick={() => setActiveSpec(null)} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap', !activeSpec ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {!activeSpec && <motion.div layoutId="spec-pill" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">All</span>
          </button>
          {specializations.map(spec => (
            <button key={spec} onClick={() => setActiveSpec(spec)} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap', activeSpec === spec ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
              {activeSpec === spec && <motion.div layoutId="spec-pill" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="relative z-10">{spec}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((doc, idx) => (
            <motion.div key={doc._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -5 }} whileTap={{ scale: 0.98 }}>
              <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl cursor-pointer group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-bl-full" />
                <CardContent className="p-5 relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-[2px]">
                        <div className="w-full h-full rounded-full bg-background" />
                      </div>
                      <Avatar className="h-16 w-16 border-2 border-white/50">
                        <AvatarImage src={doc.image} alt={doc.name} />
                        <AvatarFallback className="text-sm">{getInitials(doc.name)}</AvatarFallback>
                      </Avatar>
                      <span className={cn('absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-background', doc.isAvailable ? 'bg-emerald-500' : 'bg-muted-foreground')}>
                        {doc.isAvailable && <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg truncate">{doc.name}</h3>
                      <p className="text-sm text-muted-foreground">{doc.specialization}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={cn('h-3 w-3', i < Math.floor(doc.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30')} />
                          ))}
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">{doc.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <GraduationIcon className="h-3.5 w-3.5 text-blue-500" />
                      <span>{doc.qualifications.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
                      <span>{doc.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-amber-500" />
                      <span>{doc.availability.days[0]}–{doc.availability.days[doc.availability.days.length - 1]} • {doc.availability.startTime}–{doc.availability.endTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex-1 h-1.5 bg-white/20 dark:bg-white/5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${(doc.experience / 25) * 100}%` }} transition={{ duration: 1, delay: idx * 0.1 }} className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full" />
                    </div>
                    <span className="text-[10px] font-medium text-muted-foreground">{doc.experience}y</span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <Badge variant={doc.isAvailable ? 'success' : 'secondary'} size="sm">{doc.isAvailable ? 'Available' : 'Unavailable'}</Badge>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon-sm"><Phone className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon-sm"><Mail className="h-3.5 w-3.5" /></Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

function GraduationIcon(props: any) { return <GraduationCap {...props} /> }
