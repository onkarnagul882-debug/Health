import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, BarChart3, TrendingUp, Users, Building2, BedDouble, Ambulance, AlertCircle, Filter, ArrowRight, Clock, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const reportTypes = [
  { id: 'daily', label: 'Daily Summary', desc: 'Complete daily hospital activity report', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'weekly', label: 'Weekly Analytics', desc: 'Weekly performance metrics and trends', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'monthly', label: 'Monthly Report', desc: 'Comprehensive monthly analysis', icon: BarChart3, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'quarterly', label: 'Quarterly Review', desc: 'Quarterly business and operational review', icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { id: 'hospital', label: 'Hospital Stats', desc: 'Hospital-wise performance breakdown', icon: Building2, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
  { id: 'emergency', label: 'Emergency Analysis', desc: 'Emergency response and incident analysis', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
]

const generatedReports = [
  { id: 'RPT-001', name: 'Daily Operations Report', type: 'Daily', date: 'Jun 05, 2026', status: 'Ready', size: '2.4 MB' },
  { id: 'RPT-002', name: 'Weekly Performance Dashboard', type: 'Weekly', date: 'Jun 01, 2026', status: 'Ready', size: '4.8 MB' },
  { id: 'RPT-003', name: 'Monthly Financial Summary', type: 'Monthly', date: 'May 31, 2026', status: 'Generating', size: '-' },
  { id: 'RPT-004', name: 'Emergency Response Analysis', type: 'Emergency', date: 'May 28, 2026', status: 'Ready', size: '3.1 MB' },
  { id: 'RPT-005', name: 'Hospital Utilization Report', type: 'Hospital', date: 'May 25, 2026', status: 'Ready', size: '5.2 MB' },
]

export default function AdminReports() {
  const [reportName, setReportName] = useState('')
  const [reportType, setReportType] = useState('daily')

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Reports</h1>
          <p className="text-muted-foreground mt-1">Generate and download platform reports</p>
        </div>
        <Button variant="gradient"><Download className="h-4 w-4 mr-2" />Export All</Button>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {reportTypes.map((rt, idx) => (
          <motion.button key={rt.id} whileHover={{ y: -4, scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => setReportType(rt.id)} className={cn('text-left p-4 rounded-2xl border transition-all duration-300', reportType === rt.id ? 'border-blue-500/30 bg-blue-500/5 shadow-lg shadow-blue-500/10' : 'border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] hover:shadow-xl')}>
            <div className={cn('p-2.5 rounded-xl mb-3 w-fit', rt.bg)}>
              <rt.icon className={cn('h-5 w-5', rt.color)} />
            </div>
            <p className="text-sm font-semibold">{rt.label}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{rt.desc}</p>
          </motion.button>
        ))}
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-sm">Report Builder</CardTitle>
              <CardDescription>Configure and generate custom reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Report Name</label>
                  <Input value={reportName} onChange={e => setReportName(e.target.value)} placeholder="Enter report name..." />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Report Type</label>
                  <select className="flex h-11 w-full rounded-xl border border-input bg-background/50 px-4 py-2.5 text-sm" value={reportType} onChange={e => setReportType(e.target.value)}>
                    {reportTypes.map(rt => <option key={rt.id} value={rt.id}>{rt.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Start Date', value: '2026-01-01' },
                  { label: 'End Date', value: '2026-06-05' },
                  { label: 'Format', value: 'PDF' },
                ].map((f, idx) => (
                  <div key={idx}>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">{f.label}</label>
                    <Input defaultValue={f.value} />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {['Hospitals', 'Doctors', 'Beds', 'Ambulances', 'Emergencies', 'Revenue'].map(s => (
                  <label key={s} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/20 dark:bg-white/[0.02] border border-white/10 cursor-pointer hover:bg-white/30 transition-colors text-xs">
                    <input type="checkbox" defaultChecked className="rounded" />
                    {s}
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm">Preview</Button>
                <Button variant="gradient" size="sm"><Download className="h-4 w-4 mr-2" />Generate Report</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-sm">Generated Reports</CardTitle>
              <CardDescription>Recently generated reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {generatedReports.map((r, idx) => (
                <motion.div key={r.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} className="flex items-start gap-3 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] hover:bg-white/30 dark:hover:bg-white/[0.05] transition-all border border-white/5 cursor-pointer group">
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <FileText className="h-4 w-4 text-blue-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{r.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge variant={r.status === 'Ready' ? 'success' : 'warning'} size="sm" className="text-[10px]">{r.status}</Badge>
                      <span className="text-[10px] text-muted-foreground">{r.date}</span>
                      <span className="text-[10px] text-muted-foreground">{r.size}</span>
                    </div>
                  </div>
                  {r.status === 'Ready' && (
                    <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
