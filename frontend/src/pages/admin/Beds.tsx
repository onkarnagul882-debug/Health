import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, BedDouble, Wifi, Tv, Monitor, Wind, Heart, Thermometer, Syringe, Pill, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { beds, bedTypes } from '@/data/mockData'
import { formatDate } from '@/lib/utils'
import type { BedType, BedStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const statusConfig: Record<BedStatus, { label: string; variant: 'success' | 'info' | 'warning' | 'default'; dot: string }> = {
  available: { label: 'Available', variant: 'success', dot: 'bg-emerald-500' },
  occupied: { label: 'Occupied', variant: 'info', dot: 'bg-blue-500' },
  maintenance: { label: 'Maintenance', variant: 'warning', dot: 'bg-amber-500' },
  reserved: { label: 'Reserved', variant: 'default', dot: 'bg-purple-500' },
}

const featureIcons: Record<string, any> = { 'Ventilator': Wind, 'Heart Monitor': Heart, 'Oxygen Support': Thermometer, 'TV': Tv, 'WiFi': Wifi, 'Monitor': Monitor, 'Syringe': Syringe, 'Pill': Pill }

export default function AdminBeds() {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState<BedType | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<BedStatus | 'all'>('all')

  const filtered = beds.filter(b => {
    if (filterType !== 'all' && b.type !== filterType) return false
    if (filterStatus !== 'all' && b.status !== filterStatus) return false
    if (search && !b.bedNumber.toLowerCase().includes(search.toLowerCase()) && !b.hospitalName.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const stats = [
    { label: 'Total', value: beds.length, color: 'text-blue-500' },
    { label: 'Available', value: beds.filter(b => b.status === 'available').length, color: 'text-emerald-500' },
    { label: 'Occupied', value: beds.filter(b => b.status === 'occupied').length, color: 'text-blue-500' },
    { label: 'Maintenance', value: beds.filter(b => b.status === 'maintenance').length, color: 'text-amber-500' },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent mb-1">Beds</h1>
        <p className="text-muted-foreground">Manage all beds across hospitals</p>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {stats.map((s, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }}>
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={cn('p-3 rounded-xl', s.color.replace('text-', 'bg-').replace('500', '500/10'))}>
                  <BedDouble className={cn('h-5 w-5', s.color)} />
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

      <motion.div variants={item} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search beds..." className="pl-10 h-10 bg-white/40 dark:bg-white/[0.02] border-white/20 dark:border-white/5" />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value as BedType | 'all')} className="h-10 px-3 rounded-xl bg-white/40 dark:bg-white/[0.02] border border-white/20 dark:border-white/5 text-sm">
          <option value="all">All Types</option>
          {bedTypes.map(bt => <option key={bt.value} value={bt.value}>{bt.label}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as BedStatus | 'all')} className="h-10 px-3 rounded-xl bg-white/40 dark:bg-white/[0.02] border border-white/20 dark:border-white/5 text-sm">
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
          <option value="maintenance">Maintenance</option>
          <option value="reserved">Reserved</option>
        </select>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((bed, idx) => (
            <motion.div key={bed._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -4 }}>
              <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden cursor-pointer group">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <BedDouble className="h-4 w-4 text-muted-foreground" />
                      <h3 className="font-semibold">{bed.bedNumber}</h3>
                    </div>
                    <Badge variant={statusConfig[bed.status].variant} size="sm">{statusConfig[bed.status].label}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{bed.hospitalName}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <span>{bed.ward} • Floor {bed.floor}</span>
                    <span className="ml-auto font-semibold text-foreground">₹{bed.pricePerDay.toLocaleString()}<span className="text-[10px] text-muted-foreground">/day</span></span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {bed.features.map((f, i) => {
                      const Icon = featureIcons[f]
                      return <span key={i} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/20 dark:bg-white/5 text-[10px]">{Icon && <Icon className="h-3 w-3" />}{f}</span>
                    })}
                  </div>
                  {bed.lastMaintenance && <p className="text-[10px] text-muted-foreground mt-2">Maintenance: {formatDate(bed.lastMaintenance)}</p>}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
