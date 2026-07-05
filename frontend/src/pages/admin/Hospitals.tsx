import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Building2, MapPin, Star, Phone, Mail, Check, X, Plus, Shield, Users, BedDouble, Truck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { hospitals } from '@/data/mockData'
import { formatDate, getInitials } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export default function AdminHospitals() {
  const [search, setSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = hospitals.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.address.city.toLowerCase().includes(search.toLowerCase())
  )

  const stats = [
    { label: 'Total Hospitals', value: hospitals.length, icon: Building2, color: 'text-blue-500' },
    { label: 'Verified', value: hospitals.filter(h => h.isVerified).length, icon: Shield, color: 'text-emerald-500' },
    { label: 'Active', value: hospitals.filter(h => h.isActive).length, icon: Check, color: 'text-emerald-500' },
    { label: 'Avg Rating', value: (hospitals.reduce((a, h) => a + h.rating, 0) / hospitals.length).toFixed(1), icon: Star, color: 'text-amber-500' },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Hospitals</h1>
          <p className="text-muted-foreground mt-1">Manage registered hospitals on the platform</p>
        </div>
        <Button variant="gradient" onClick={() => setDialogOpen(true)}><Plus className="h-4 w-4 mr-2" />Add Hospital</Button>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {stats.map((s, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }}>
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={cn('p-3 rounded-xl', s.color.replace('text-', 'bg-').replace('500', '500/10'))}>
                  <s.icon className={cn('h-5 w-5', s.color)} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={item}>
        <div className="relative max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search hospitals..." className="pl-10 h-10 bg-white/40 dark:bg-white/[0.02] border-white/20 dark:border-white/5" />
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((h, idx) => (
            <motion.div key={h._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -5 }}>
              <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden group cursor-pointer">
                <div className="h-32 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <Badge variant={h.isVerified ? 'success' : 'warning'} size="sm">
                      {h.isVerified ? 'Verified' : 'Unverified'}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-medium text-white">{h.rating}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4 -mt-6 relative z-10">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shrink-0">
                      {getInitials(h.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm truncate">{h.name}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3 shrink-0" />{h.address.city}, {h.address.state}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {[
                      { icon: BedDouble, label: 'Beds', value: `${h.availableBeds}/${h.totalBeds}` },
                      { icon: Users, label: 'Depts', value: h.departments.length.toString() },
                      { icon: Truck, label: 'Emergency', value: h.emergencyService ? '24/7' : 'No' },
                    ].map((d, i) => (
                      <div key={i} className="text-center p-2 rounded-lg bg-white/20 dark:bg-white/[0.02]">
                        <d.icon className="h-3.5 w-3.5 mx-auto mb-0.5 text-muted-foreground" />
                        <p className="text-xs font-semibold">{d.value}</p>
                        <p className="text-[10px] text-muted-foreground">{d.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-muted-foreground pt-3 border-t border-white/10">
                    <Phone className="h-3 w-3" />{h.phone}
                    <span className="ml-auto">{h.establishedYear}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader onClose={() => setDialogOpen(false)}>
            <DialogTitle>Add New Hospital</DialogTitle>
            <DialogDescription>Register a new hospital on the platform.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input placeholder="Hospital Name" icon={<Building2 className="h-4 w-4" />} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Email" icon={<Mail className="h-4 w-4" />} />
              <Input placeholder="Phone" icon={<Phone className="h-4 w-4" />} />
            </div>
            <Input placeholder="Address" icon={<MapPin className="h-4 w-4" />} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="City" />
              <Input placeholder="State" />
            </div>
            <Input placeholder="Total Beds" type="number" />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button variant="gradient" size="sm" onClick={() => setDialogOpen(false)}>Add Hospital</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
