import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
} from 'recharts'
import { Download, FileText, TrendingUp, TrendingDown, Calendar, ArrowUpRight, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const admissionsData = [
  { month: 'Jan', admissions: 420, discharges: 390 }, { month: 'Feb', admissions: 450, discharges: 430 },
  { month: 'Mar', admissions: 470, discharges: 460 }, { month: 'Apr', admissions: 490, discharges: 480 },
  { month: 'May', admissions: 510, discharges: 495 }, { month: 'Jun', admissions: 530, discharges: 510 },
]

const occupancyData = [
  { month: 'Jan', general: 65, icu: 78, private: 55, emergency: 82 },
  { month: 'Feb', general: 68, icu: 75, private: 58, emergency: 85 },
  { month: 'Mar', general: 72, icu: 80, private: 60, emergency: 88 },
  { month: 'Apr', general: 70, icu: 82, private: 62, emergency: 86 },
  { month: 'May', general: 75, icu: 85, private: 65, emergency: 90 },
  { month: 'Jun', general: 78, icu: 88, private: 68, emergency: 92 },
]

const emergencyPieData = [
  { name: 'Cardiac', value: 35, color: '#EF4444' },
  { name: 'Trauma', value: 25, color: '#F59E0B' },
  { name: 'Stroke', value: 18, color: '#3B82F6' },
  { name: 'Respiratory', value: 12, color: '#10B981' },
  { name: 'Other', value: 10, color: '#8B5CF6' },
]

const revenueData = [
  { month: 'Jan', revenue: 4200000, expenses: 3200000 }, { month: 'Feb', revenue: 4500000, expenses: 3400000 },
  { month: 'Mar', revenue: 4800000, expenses: 3600000 }, { month: 'Apr', revenue: 5100000, expenses: 3800000 },
  { month: 'May', revenue: 5400000, expenses: 4000000 }, { month: 'Jun', revenue: 5800000, expenses: 4200000 },
]

const formatCurrency = (v: number) => `₹${(v / 100000).toFixed(1)}L`

export default function HospitalReports() {
  const [dateRange, setDateRange] = useState('6m')

  const kpiCards = [
    { label: 'Total Admissions', value: '2,870', change: '+8.2%', trend: 'up', icon: TrendingUp },
    { label: 'Avg Occupancy', value: '78.5%', change: '+3.1%', trend: 'up', icon: TrendingUp },
    { label: 'Avg LOS', value: '4.2 days', change: '-0.5 days', trend: 'down', icon: TrendingDown },
    { label: 'Revenue', value: '₹2.88Cr', change: '+12.4%', trend: 'up', icon: TrendingUp },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Hospital performance metrics and reports</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-muted/50 p-1 rounded-lg">
            {['1m', '3m', '6m', '1y'].map(r => (
              <button key={r} onClick={() => setDateRange(r)} className={cn('px-3 py-1 text-xs font-medium rounded-md transition-all', dateRange === r ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground')}>{r}</button>
            ))}
          </div>
          <Button variant="gradient" size="sm"><Download className="h-4 w-4 mr-2" />Export All</Button>
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {kpiCards.map((kpi, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }}>
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">{kpi.label}</p>
                  <div className={cn('flex items-center gap-0.5 text-xs font-medium', kpi.trend === 'up' ? 'text-emerald-500' : 'text-red-500')}>
                    {kpi.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {kpi.change}
                  </div>
                </div>
                <p className="text-2xl font-bold">{kpi.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-blue-500" />Admissions vs Discharges</CardTitle>
              <Badge variant="info">Monthly</Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={admissionsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="admissions" stroke="#2563EB" strokeWidth={2} dot={{ fill: '#2563EB' }} />
                  <Line type="monotone" dataKey="discharges" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><BarChart className="h-5 w-5 text-emerald-500" />Occupancy by Type</CardTitle>
              <Badge variant="success">% Rate</Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={occupancyData} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px' }} />
                  <Bar dataKey="general" name="General" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="icu" name="ICU" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="private" name="Private" fill="#10B981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="emergency" name="Emergency" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><PieChart className="h-5 w-5 text-purple-500" />Emergency Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={emergencyPieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value">
                    {emergencyPieData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-3 mt-2">
                {emergencyPieData.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-xs">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} />
                    <span>{d.name} ({d.value}%)</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-amber-500" />Revenue vs Expenses</CardTitle>
              <Badge variant="warning">Financial</Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} /><stop offset="95%" stopColor="#2563EB" stopOpacity={0} /></linearGradient>
                    <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 12 }} tickFormatter={formatCurrency} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px' }} formatter={(v: number) => formatCurrency(v)} />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="url(#revGrad)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="url(#expGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
