import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Truck, MapPin, Wrench, Phone, User, Clock, Navigation, Gauge, Shield } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { ambulances } from '@/data/mockData'
import { getInitials } from '@/lib/utils'
import type { AmbulanceStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const statusConfig: Record<AmbulanceStatus, { label: string; variant: 'success' | 'info' | 'destructive' | 'secondary' | 'warning'; dot: string }> = {
  available: { label: 'Available', variant: 'success', dot: 'bg-emerald-500' },
  en_route: { label: 'En Route', variant: 'info', dot: 'bg-blue-500' },
  busy: { label: 'Busy', variant: 'destructive', dot: 'bg-red-500' },
  offline: { label: 'Offline', variant: 'secondary', dot: 'bg-muted-foreground' },
  maintenance: { label: 'Maintenance', variant: 'warning', dot: 'bg-amber-500' },
}

const typeColors: Record<string, string> = {
  basic: 'bg-blue-500/10 text-blue-500', advanced: 'bg-purple-500/10 text-purple-500',
  mobile_icu: 'bg-emerald-500/10 text-emerald-500', helicopter: 'bg-amber-500/10 text-amber-500',
}

export default function AdminAmbulances() {
  const [search, setSearch] = useState('')

  const filtered = ambulances.filter(a =>
    a.vehicleNumber.toLowerCase().includes(search.toLowerCase()) ||
    a.driverName.toLowerCase().includes(search.toLowerCase())
  )

  const stats = [
    { label: 'Total', value: ambulances.length, icon: Truck, color: 'text-blue-500' },
    { label: 'Available', value: ambulances.filter(a => a.status === 'available').length, icon: Shield, color: 'text-emerald-500' },
    { label: 'En Route', value: ambulances.filter(a => a.status === 'en_route').length, icon: Navigation, color: 'text-blue-500' },
    { label: 'Busy', value: ambulances.filter(a => a.status === 'busy').length, icon: Gauge, color: 'text-red-500' },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent mb-1">Ambulances</h1>
        <p className="text-muted-foreground">Manage fleet across all hospitals</p>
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
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ambulances..." className="pl-10 h-10 bg-white/40 dark:bg-white/[0.02] border-white/20 dark:border-white/5" />
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((amb, idx) => (
            <motion.div key={amb._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -4 }}>
              <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12 border-2 border-white/30">
                        <AvatarImage src={`https://picsum.photos/seed/${amb.driverName}/200/200`} />
                        <AvatarFallback>{getInitials(amb.driverName)}</AvatarFallback>
                      </Avatar>
                      <span className={cn('absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-background', statusConfig[amb.status].dot)}>
                        {amb.status === 'available' && <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h3 className="font-semibold text-sm">{amb.vehicleNumber}</h3>
                        <Badge variant={statusConfig[amb.status].variant} size="sm">{statusConfig[amb.status].label}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground"><User className="h-3 w-3 inline mr-0.5" />{amb.driverName}</p>
                      <p className="text-xs text-muted-foreground"><Phone className="h-3 w-3 inline mr-0.5" />{amb.driverPhone}</p>
                    </div>
                    <span className={cn('px-2 py-0.5 text-[10px] font-medium rounded-full shrink-0', typeColors[amb.type])}>{amb.type.replace('_', ' ').toUpperCase()}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {amb.equipment.slice(0, 4).map((eq, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/20 dark:bg-white/5 text-[10px]"><Wrench className="h-3 w-3" />{eq}</span>
                    ))}
                    {amb.equipment.length > 4 && <span className="text-[10px] text-muted-foreground">+{amb.equipment.length - 4}</span>}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{amb.currentLocation ? `${amb.currentLocation.lat.toFixed(2)}, ${amb.currentLocation.lng.toFixed(2)}` : 'N/A'}</span>
                    {amb.eta && <span className="flex items-center gap-1"><Clock className="h-3 w-3" />ETA: {amb.eta} min</span>}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <motion.div variants={item}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader><CardTitle className="text-sm flex items-center gap-2"><MapPin className="h-4 w-4 text-blue-500" />Live Fleet Map</CardTitle></CardHeader>
          <CardContent>
            <div className="h-64 rounded-xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-white/10 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-10 w-10 text-blue-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Live Tracking Map</p>
                <p className="text-xs text-muted-foreground mt-1">{ambulances.length} vehicles online</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
