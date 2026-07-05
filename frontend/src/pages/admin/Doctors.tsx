import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Star, Stethoscope, Award, GraduationCap, Briefcase, Plus, Mail, Phone, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { doctors, hospitals } from '@/data/mockData'
import { getInitials } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const specializations = [...new Set(doctors.map(d => d.specialization))]

export default function AdminDoctors() {
  const [search, setSearch] = useState('')
  const [activeSpec, setActiveSpec] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = doctors.filter(d => {
    if (activeSpec && d.specialization !== activeSpec) return false
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()) && !d.specialization.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Doctors</h1>
          <p className="text-muted-foreground mt-1">Manage all doctors across hospitals</p>
        </div>
        <Button variant="gradient" onClick={() => setDialogOpen(true)}><Plus className="h-4 w-4 mr-2" />Add Doctor</Button>
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search doctors..." className="pl-10 h-10 bg-white/40 dark:bg-white/[0.02] border-white/20 dark:border-white/5" />
        </div>
        <div className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto flex-wrap">
          <button onClick={() => setActiveSpec(null)} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all', !activeSpec ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {!activeSpec && <motion.div layoutId="admin-spec" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">All</span>
          </button>
          {specializations.map(spec => (
            <button key={spec} onClick={() => setActiveSpec(spec)} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all', activeSpec === spec ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
              {activeSpec === spec && <motion.div layoutId="admin-spec" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="relative z-10">{spec}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((doc, idx) => {
            const hospital = hospitals.find(h => h._id === doc.hospitalId)
            return (
              <motion.div key={doc._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -5 }}>
                <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="relative">
                        <Avatar className="h-14 w-14 border-2 border-white/30">
                          <AvatarImage src={doc.image} />
                          <AvatarFallback>{getInitials(doc.name)}</AvatarFallback>
                        </Avatar>
                        <span className={cn('absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-background', doc.isAvailable ? 'bg-emerald-500' : 'bg-muted-foreground')} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold">{doc.name}</h3>
                        <p className="text-sm text-muted-foreground">{doc.specialization}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={cn('h-3 w-3', i < Math.floor(doc.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30')} />
                          ))}
                          <span className="text-xs text-muted-foreground ml-1">{doc.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 mb-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2"><GraduationCap className="h-3.5 w-3.5 text-blue-500" />{doc.qualifications.join(', ')}</div>
                      <div className="flex items-center gap-2"><Briefcase className="h-3.5 w-3.5 text-emerald-500" />{doc.experience} years</div>
                      <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-amber-500" />{hospital?.name || 'N/A'}</div>
                      <div className="flex items-center gap-2"><Stethoscope className="h-3.5 w-3.5 text-purple-500" />₹{doc.consultationFee}/visit</div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <Badge variant={doc.isAvailable ? 'success' : 'secondary'} size="sm">{doc.isAvailable ? 'Available' : 'Unavailable'}</Badge>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon-sm"><Mail className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon-sm"><Phone className="h-3.5 w-3.5" /></Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader onClose={() => setDialogOpen(false)}>
            <DialogTitle>Add New Doctor</DialogTitle>
            <DialogDescription>Register a new doctor on the platform.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Full Name" icon={<Stethoscope className="h-4 w-4" />} />
              <Input placeholder="Specialization" />
            </div>
            <Input placeholder="Email" icon={<Mail className="h-4 w-4" />} />
            <Input placeholder="Phone" icon={<Phone className="h-4 w-4" />} />
            <Input placeholder="Experience (years)" type="number" />
            <Input placeholder="Consultation Fee (₹)" type="number" />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button variant="gradient" size="sm" onClick={() => setDialogOpen(false)}>Add Doctor</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
