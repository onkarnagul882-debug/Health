import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BedDouble, Search, Plus, X, Filter, Wifi, Tv, Monitor, Thermometer, Wind, Syringe, Heart, Droplets, Pill,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { beds, bedTypes } from '@/data/mockData'
import type { Bed, BedType, BedStatus } from '@/types'
import { formatDate } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const statusConfig: Record<BedStatus, { label: string; color: string; dot: string }> = {
  available: { label: 'Available', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', dot: 'bg-emerald-500' },
  occupied: { label: 'Occupied', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20', dot: 'bg-blue-500' },
  maintenance: { label: 'Maintenance', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20', dot: 'bg-amber-500' },
  reserved: { label: 'Reserved', color: 'bg-purple-500/10 text-purple-500 border-purple-500/20', dot: 'bg-purple-500' },
}

const featureIcons: Record<string, React.ReactNode> = {
  'Ventilator': <Wind className="h-3.5 w-3.5" />,
  'Heart Monitor': <Heart className="h-3.5 w-3.5" />,
  'Oxygen Support': <Thermometer className="h-3.5 w-3.5" />,
  'TV': <Tv className="h-3.5 w-3.5" />,
  'WiFi': <Wifi className="h-3.5 w-3.5" />,
  'Monitor': <Monitor className="h-3.5 w-3.5" />,
  'Syringe': <Syringe className="h-3.5 w-3.5" />,
}

export default function HospitalBeds() {
  const [activeTab, setActiveTab] = useState<BedType | 'all'>('all')
  const [search, setSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null)

  const bedTypeList: { value: BedType | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    ...bedTypes.map(bt => ({ value: bt.value, label: bt.label })),
  ]

  const filtered = beds.filter(b => {
    if (activeTab !== 'all' && b.type !== activeTab) return false
    if (search && !b.bedNumber.toLowerCase().includes(search.toLowerCase()) && !b.hospitalName.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const stats = [
    { label: 'Total Beds', value: beds.length.toString(), color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Available', value: beds.filter(b => b.status === 'available').length.toString(), color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Occupied', value: beds.filter(b => b.status === 'occupied').length.toString(), color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Maintenance', value: beds.filter(b => b.status === 'maintenance').length.toString(), color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ]

  const openEdit = (bed: Bed) => {
    setSelectedBed(bed)
    setDialogOpen(true)
  }

  const openAdd = () => {
    setSelectedBed(null)
    setDialogOpen(true)
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Bed Management</h1>
          <p className="text-muted-foreground mt-1">Manage hospital bed inventory and availability</p>
        </div>
        <Button variant="gradient" onClick={openAdd}>
          <Plus className="h-4 w-4 mr-2" />Add Bed
        </Button>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {stats.map((s, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all cursor-pointer">
              <CardContent className="p-5 flex items-center gap-4">
                <div className={cn('p-3 rounded-xl', s.bg)}>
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
        <div className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto">
          {bedTypeList.map(tab => (
            <button key={tab.value} onClick={() => setActiveTab(tab.value)} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap', activeTab === tab.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
              {activeTab === tab.value && (
                <motion.div layoutId="bed-tab" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((bed, idx) => (
            <motion.div key={bed._id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -5 }} whileTap={{ scale: 0.98 }}>
              <Card onClick={() => openEdit(bed)} className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl cursor-pointer group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full" />
                <CardContent className="p-5 relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{bed.bedNumber}</h3>
                        <span className={cn('flex h-2 w-2 rounded-full', statusConfig[bed.status].dot)}>
                          <span className={cn('absolute h-2 w-2 rounded-full animate-ping opacity-75', statusConfig[bed.status].dot.replace('bg-', 'bg-'))} />
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{bed.hospitalName}</p>
                    </div>
                    <Badge variant={bed.status === 'available' ? 'success' : bed.status === 'occupied' ? 'info' : bed.status === 'maintenance' ? 'warning' : 'default'} size="sm" className="shrink-0">{statusConfig[bed.status].label}</Badge>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {bed.features.map((f, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/30 dark:bg-white/5 text-[10px] font-medium">
                        {featureIcons[f] || <Pill className="h-3 w-3" />}
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Monitor className="h-3 w-3" /> Ward {bed.ward}</span>
                      <span className="flex items-center gap-1"><BedDouble className="h-3 w-3" /> Floor {bed.floor}</span>
                    </div>
                    <p className="font-semibold text-sm bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-transparent">₹{bed.pricePerDay.toLocaleString()}<span className="text-[10px] text-muted-foreground">/day</span></p>
                  </div>

                  {bed.lastMaintenance && (
                    <p className="text-[10px] text-muted-foreground mt-2">Last maintenance: {formatDate(bed.lastMaintenance)}</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader onClose={() => setDialogOpen(false)}>
            <DialogTitle>{selectedBed ? 'Edit Bed' : 'Add New Bed'}</DialogTitle>
            <DialogDescription>{selectedBed ? 'Update bed information and status.' : 'Fill in the details to add a new bed.'}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Bed Number" defaultValue={selectedBed?.bedNumber} icon={<BedDouble className="h-4 w-4" />} />
              <div>
                <select className="flex h-11 w-full rounded-xl border border-input bg-background/50 px-4 py-2.5 text-sm transition-all" defaultValue={selectedBed?.type || 'general'}>
                  {bedTypes.map(bt => <option key={bt.value} value={bt.value}>{bt.label}</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Ward" defaultValue={selectedBed?.ward} />
              <Input placeholder="Floor" type="number" defaultValue={selectedBed?.floor} />
            </div>
            <Input placeholder="Price per day (₹)" type="number" defaultValue={selectedBed?.pricePerDay} />
            <div className="flex flex-wrap gap-2">
              {['Ventilator', 'Heart Monitor', 'Oxygen Support', 'TV', 'WiFi'].map(f => (
                <label key={f} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 dark:bg-white/[0.02] border border-white/10 cursor-pointer hover:bg-white/30 transition-colors text-xs">
                  <input type="checkbox" defaultChecked={selectedBed?.features.includes(f)} className="rounded" />
                  {f}
                </label>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-2">
              <label className="flex items-center gap-2 text-sm">
                <select className="h-9 rounded-lg border border-input bg-background/50 px-3 text-sm" defaultValue={selectedBed?.status || 'available'}>
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="reserved">Reserved</option>
                </select>
              </label>
              <div className="ml-auto flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)}>Cancel</Button>
                <Button variant="gradient" size="sm" onClick={() => setDialogOpen(false)}>{selectedBed ? 'Update' : 'Add'} Bed</Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
