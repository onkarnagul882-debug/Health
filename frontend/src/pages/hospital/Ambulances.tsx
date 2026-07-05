import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Truck, MapPin, Clock, User, Phone, Wrench, Navigation, ChevronDown, ChevronUp, Gauge, Shield,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { ambulances } from '@/data/mockData'
import { getInitials, formatDate } from '@/lib/utils'
import type { Ambulance, AmbulanceStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const statusConfig: Record<AmbulanceStatus, { label: string; color: string; dot: string }> = {
  available: { label: 'Available', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', dot: 'bg-emerald-500' },
  en_route: { label: 'En Route', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20', dot: 'bg-blue-500' },
  busy: { label: 'Busy', color: 'bg-red-500/10 text-red-500 border-red-500/20', dot: 'bg-red-500' },
  offline: { label: 'Offline', color: 'bg-muted text-muted-foreground border-white/10', dot: 'bg-muted-foreground' },
  maintenance: { label: 'Maintenance', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20', dot: 'bg-amber-500' },
}

const typeColors: Record<string, string> = {
  basic: 'bg-blue-500/10 text-blue-500',
  advanced: 'bg-purple-500/10 text-purple-500',
  mobile_icu: 'bg-emerald-500/10 text-emerald-500',
  helicopter: 'bg-amber-500/10 text-amber-500',
}

export default function HospitalAmbulances() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [assignOpen, setAssignOpen] = useState(false)
  const [selectedAmb, setSelectedAmb] = useState<Ambulance | null>(null)

  const stats = [
    { label: 'Total', value: ambulances.length, icon: Truck, color: 'text-blue-500' },
    { label: 'Available', value: ambulances.filter(a => a.status === 'available').length, icon: Shield, color: 'text-emerald-500' },
    { label: 'En Route', value: ambulances.filter(a => a.status === 'en_route').length, icon: Navigation, color: 'text-blue-500' },
    { label: 'Busy', value: ambulances.filter(a => a.status === 'busy').length, icon: Gauge, color: 'text-red-500' },
  ]

  const openAssign = (amb: Ambulance) => {
    setSelectedAmb(amb)
    setAssignOpen(true)
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Ambulances</h1>
          <p className="text-muted-foreground mt-1">Manage ambulance fleet and track live status</p>
        </div>
        <Button variant="gradient">+ Add Ambulance</Button>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {stats.map((s, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all cursor-pointer">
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

      <motion.div variants={item} className="space-y-4">
        <AnimatePresence mode="popLayout">
          {ambulances.map((amb, idx) => {
            const isExpanded = expanded === amb._id
            const st = statusConfig[amb.status]

            return (
              <motion.div key={amb._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: idx * 0.04 }}>
                <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-5 cursor-pointer" onClick={() => setExpanded(isExpanded ? null : amb._id)}>
                      <div className="flex items-start gap-4">
                        <div className="relative shrink-0">
                          <Avatar className="h-14 w-14 border-2 border-white/30">
                            <AvatarImage src={`https://picsum.photos/seed/${amb.driverName}/200/200`} alt={amb.driverName} />
                            <AvatarFallback>{getInitials(amb.driverName)}</AvatarFallback>
                          </Avatar>
                          <span className={cn('absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-background', st.dot)}>
                            {amb.status === 'available' && <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{amb.vehicleNumber}</h3>
                            <Badge variant={amb.status === 'available' ? 'success' : amb.status === 'en_route' ? 'info' : amb.status === 'busy' ? 'destructive' : 'secondary'} size="sm">{st.label}</Badge>
                            <span className={cn('px-2 py-0.5 text-[10px] font-medium rounded-full', typeColors[amb.type])}>{amb.type.replace('_', ' ').toUpperCase()}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">Driver: {amb.driverName}</p>

                          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><User className="h-3 w-3" />{amb.driverName}</span>
                            <span className="flex items-center gap-1"><Phone className="h-3 w-3" />{amb.driverPhone}</span>
                            {amb.eta && (
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />ETA: {amb.eta} min</span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {amb.equipment.map((eq, i) => (
                              <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/30 dark:bg-white/5 text-[10px] font-medium">
                                <Wrench className="h-3 w-3" />{eq}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-start gap-2 shrink-0">
                          <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); openAssign(amb) }}>
                            <Navigation className="h-3.5 w-3.5 mr-1" />Assign
                          </Button>
                          {isExpanded ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
                        </div>
                      </div>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                          <div className="px-5 pb-5 space-y-4 border-t border-white/10 pt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Live Location</p>
                                <div className="h-44 rounded-xl bg-gradient-to-br from-blue-500/10 to-emerald-500/10 border border-white/10 flex items-center justify-center">
                                  <div className="text-center">
                                    <MapPin className="h-8 w-8 text-blue-500 mx-auto mb-1" />
                                    <p className="text-xs text-muted-foreground">Tracking Map</p>
                                    {amb.currentLocation && (
                                      <p className="text-[10px] text-muted-foreground">{amb.currentLocation.lat.toFixed(4)}, {amb.currentLocation.lng.toFixed(4)}</p>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Vehicle Info</p>
                                <div className="grid grid-cols-2 gap-2">
                                  {[
                                    { label: 'Type', value: amb.type.replace('_', ' ').toUpperCase() },
                                    { label: 'Status', value: st.label },
                                    { label: 'Driver', value: amb.driverName },
                                    { label: 'Contact', value: amb.driverPhone },
                                  ].map((info, i) => (
                                    <div key={i} className="p-2 rounded-lg bg-white/20 dark:bg-white/[0.02]">
                                      <p className="text-[10px] text-muted-foreground">{info.label}</p>
                                      <p className="text-xs font-medium">{info.value}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader onClose={() => setAssignOpen(false)}>
            <DialogTitle>Assign Ambulance</DialogTitle>
            <DialogDescription>Assign {selectedAmb?.vehicleNumber} to an emergency request.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <select className="flex h-11 w-full rounded-xl border border-input bg-background/50 px-4 py-2.5 text-sm">
              <option value="">Select emergency request...</option>
              {[{ id: 'req-1', name: 'Rajesh Sharma - Cardiac' }, { id: 'req-2', name: 'Priya Patel - Trauma' }].map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
            <Input placeholder="Additional notes..." />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setAssignOpen(false)}>Cancel</Button>
              <Button variant="gradient" size="sm" onClick={() => setAssignOpen(false)}>Assign Now</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
