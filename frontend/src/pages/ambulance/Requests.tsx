import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Clock, MapPin, User, Phone, AlertCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { emergencyRequests } from '@/data/mockData'
import { formatDate, formatTime } from '@/lib/utils'
import type { RequestStatus } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const tabs = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'en_route', label: 'En Route' },
  { value: 'completed', label: 'Completed' },
]

const statusColors: Record<RequestStatus, { label: string; bg: string; dot: string }> = {
  pending: { label: 'Pending', bg: 'bg-amber-500/10 text-amber-500 border-amber-500/20', dot: 'bg-amber-500' },
  accepted: { label: 'Accepted', bg: 'bg-blue-500/10 text-blue-500 border-blue-500/20', dot: 'bg-blue-500' },
  en_route: { label: 'En Route', bg: 'bg-purple-500/10 text-purple-500 border-purple-500/20', dot: 'bg-purple-500' },
  arrived: { label: 'Arrived', bg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', dot: 'bg-emerald-500' },
  completed: { label: 'Completed', bg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20', dot: 'bg-emerald-500' },
  cancelled: { label: 'Cancelled', bg: 'bg-muted text-muted-foreground border-white/10', dot: 'bg-muted-foreground' },
}

const severityConfig = {
  critical: 'bg-red-500/10 text-red-500 border-red-500/20',
  urgent: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  moderate: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  low: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
}

const timelineSteps = ['Request Received', 'Accepted', 'En Route', 'Arrived', 'Completed']

export default function AmbulanceRequests() {
  const [activeTab, setActiveTab] = useState('all')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [driverNotes, setDriverNotes] = useState<Record<string, string>>({})

  const filtered = activeTab === 'all' ? emergencyRequests : emergencyRequests.filter(r => r.status === activeTab)

  const getTimelineStatus = (status: RequestStatus) => {
    const order = ['pending', 'accepted', 'en_route', 'arrived', 'completed']
    const idx = order.indexOf(status)
    return { current: idx >= 0 ? idx : 0, steps: timelineSteps }
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Requests</h1>
          <p className="text-muted-foreground mt-1">View and manage ambulance service requests</p>
        </div>
        <Badge variant="destructive" size="lg">
          <AlertCircle className="h-4 w-4 mr-1.5" />
          {emergencyRequests.filter(r => r.status === 'pending' || r.status === 'accepted').length} Active
        </Badge>
      </motion.div>

      <motion.div variants={item} className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.value} onClick={() => setActiveTab(tab.value)} className={cn('relative px-4 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap', activeTab === tab.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {activeTab === tab.value && <motion.div layoutId="amb-request-tab" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((req, idx) => {
            const isExpanded = expanded === req._id
            const st = statusColors[req.status]
            const timeline = getTimelineStatus(req.status)

            return (
              <motion.div key={req._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: idx * 0.04 }}>
                <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-5 cursor-pointer" onClick={() => setExpanded(isExpanded ? null : req._id)}>
                      <div className="flex items-start gap-4">
                        <div className={cn('p-3 rounded-xl shrink-0', severityConfig[req.severity])}>
                          <AlertCircle className="h-5 w-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{req.patientName}</h3>
                            <Badge variant={req.severity === 'critical' ? 'destructive' : req.severity === 'urgent' ? 'warning' : 'info'} size="sm" className="capitalize">{req.severity}</Badge>
                            <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border', st.bg)}>{st.label}</span>
                          </div>
                          <p className="text-sm text-muted-foreground capitalize mb-1">{req.emergencyType} • Age {req.patientAge} • {req.patientGender}</p>
                          <p className="text-sm line-clamp-2">{req.description}</p>

                          <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDate(req.createdAt)} • {formatTime(req.createdAt)}</span>
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{req.location.address}</span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <div className="flex gap-2">
                            {req.status === 'pending' && (
                              <>
                                <Button variant="gradient" size="sm" className="h-8 px-3"><Check className="h-3.5 w-3.5 mr-1" />Accept</Button>
                                <Button variant="destructive" size="sm" className="h-8 px-3"><X className="h-3.5 w-3.5 mr-1" />Reject</Button>
                              </>
                            )}
                            {req.status === 'accepted' && (
                              <Button variant="gradient" size="sm" className="h-8 px-3"><Navigation className="h-3.5 w-3.5 mr-1" />En Route</Button>
                            )}
                            {req.status === 'en_route' && (
                              <Button variant="gradient" size="sm" className="h-8 px-3"><Check className="h-3.5 w-3.5 mr-1" />Arrived</Button>
                            )}
                          </div>
                          {isExpanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/10">
                        {timeline.steps.map((step, sIdx) => (
                          <div key={step} className="flex items-center gap-1 flex-1">
                            <div className={cn('h-2 w-2 rounded-full shrink-0', sIdx <= timeline.current ? 'bg-emerald-500' : 'bg-muted-foreground/30')} />
                            <span className={cn('text-[10px] hidden md:inline', sIdx <= timeline.current ? 'text-emerald-500 font-medium' : 'text-muted-foreground')}>{step}</span>
                            {sIdx < timeline.steps.length - 1 && <div className={cn('h-px flex-1', sIdx < timeline.current ? 'bg-emerald-500' : 'bg-muted-foreground/20')} />}
                          </div>
                        ))}
                      </div>
                    </div>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                          <div className="px-5 pb-5 space-y-4 border-t border-white/10 pt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Patient Details</p>
                                <div className="grid grid-cols-2 gap-2">
                                  {[
                                    { label: 'Name', value: req.patientName },
                                    { label: 'Age', value: req.patientAge.toString() },
                                    { label: 'Gender', value: req.patientGender },
                                    { label: 'Type', value: req.emergencyType },
                                  ].map((info, i) => (
                                    <div key={i} className="p-2 rounded-lg bg-white/20 dark:bg-white/[0.02]">
                                      <p className="text-[10px] text-muted-foreground">{info.label}</p>
                                      <p className="text-xs font-medium capitalize">{info.value}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Driver Notes</p>
                                <div className="flex items-center gap-2 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                                  <MessageSquare className="h-4 w-4 text-muted-foreground shrink-0" />
                                  <input
                                    className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-muted-foreground/50"
                                    placeholder="Add notes about this request..."
                                    value={driverNotes[req._id] || ''}
                                    onChange={e => setDriverNotes(p => ({ ...p, [req._id]: e.target.value }))}
                                  />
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
    </motion.div>
  )
}

function Navigation(props: any) { return <MapPin {...props} /> }
