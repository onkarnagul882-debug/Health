import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, PieChart, Pie, Cell,
} from 'recharts'
import {
  TrendingUp, TrendingDown, Download, Calendar, Activity, Users, BedDouble, Ambulance, AlertCircle, DollarSign,
  Zap, Brain, Lightbulb,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const revenueTrend = [
  { month: 'Jan', revenue: 42, expenses: 32, profit: 10 },
  { month: 'Feb', revenue: 45, expenses: 34, profit: 11 },
  { month: 'Mar', revenue: 48, expenses: 36, profit: 12 },
  { month: 'Apr', revenue: 51, expenses: 38, profit: 13 },
  { month: 'May', revenue: 54, expenses: 40, profit: 14 },
  { month: 'Jun', revenue: 58, expenses: 42, profit: 16 },
]

const emergencyTrend = [
  { month: 'Jan', cardiac: 45, trauma: 32, stroke: 28, respiratory: 22 },
  { month: 'Feb', cardiac: 52, trauma: 38, stroke: 24, respiratory: 28 },
  { month: 'Mar', cardiac: 48, trauma: 35, stroke: 30, respiratory: 25 },
  { month: 'Apr', cardiac: 55, trauma: 40, stroke: 26, respiratory: 30 },
  { month: 'May', cardiac: 50, trauma: 36, stroke: 32, respiratory: 28 },
  { month: 'Jun', cardiac: 58, trauma: 42, stroke: 28, respiratory: 32 },
]

const bedUtilization = [
  { month: 'Jan', general: 72, icu: 82, emergency: 88, private: 65 },
  { month: 'Feb', general: 75, icu: 84, emergency: 86, private: 68 },
  { month: 'Mar', general: 78, icu: 86, emergency: 90, private: 70 },
  { month: 'Apr', general: 74, icu: 88, emergency: 92, private: 72 },
  { month: 'May', general: 80, icu: 90, emergency: 94, private: 75 },
  { month: 'Jun', general: 82, icu: 92, emergency: 96, private: 78 },
]

const radarData = [
  { metric: 'Response Time', value: 85 }, { metric: 'Bed Mgmt', value: 78 },
  { metric: 'Patient Sat', value: 88 }, { metric: 'Doctor Ratio', value: 72 },
  { metric: 'Equipment', value: 90 }, { metric: 'Emergency', value: 82 },
]

const peakHours = [
  { hour: '00', count: 2 }, { hour: '02', count: 1 }, { hour: '04', count: 3 },
  { hour: '06', count: 5 }, { hour: '08', count: 12 }, { hour: '10', count: 18 },
  { hour: '12', count: 15 }, { hour: '14', count: 14 }, { hour: '16', count: 16 },
  { hour: '18', count: 20 }, { hour: '20', count: 14 }, { hour: '22', count: 8 },
]

const heatmapData = [
  { day: 'Mon', morning: 12, afternoon: 18, evening: 15, night: 8 },
  { day: 'Tue', morning: 14, afternoon: 20, evening: 16, night: 6 },
  { day: 'Wed', morning: 10, afternoon: 15, evening: 12, night: 7 },
  { day: 'Thu', morning: 16, afternoon: 22, evening: 18, night: 9 },
  { day: 'Fri', morning: 15, afternoon: 19, evening: 14, night: 5 },
  { day: 'Sat', morning: 8, afternoon: 12, evening: 10, night: 4 },
  { day: 'Sun', morning: 6, afternoon: 10, evening: 8, night: 3 },
]

const aiInsights = [
  { title: 'Peak Emergency Hours', desc: 'Most emergencies occur between 10-11 AM and 6-7 PM. Consider increasing staff during these windows.', icon: Brain, gradient: 'from-blue-500 to-blue-600' },
  { title: 'Bed Optimization', desc: 'ICU occupancy at 92%. Recommend adding 5 more ICU beds to meet growing demand.', icon: Lightbulb, gradient: 'from-emerald-500 to-emerald-600' },
  { title: 'Cost Saving Opportunity', desc: 'Switching to generic suppliers for 5 common medications could save ₹2.8L annually.', icon: Zap, gradient: 'from-amber-500 to-amber-600' },
]

const formatCurrency = (v: number) => `₹${v}L`

export default function AdminAnalytics() {
  const [dateRange, setDateRange] = useState('6m')

  const kpiTrends = [
    { label: 'Revenue', value: '₹58L', change: '+12%', trend: 'up', icon: DollarSign },
    { label: 'Patients', value: '2,847', change: '+8%', trend: 'up', icon: Users },
    { label: 'Bed Occupancy', value: '88%', change: '+5%', trend: 'up', icon: BedDouble },
    { label: 'Avg Response', value: '8.2 min', change: '-12%', trend: 'down', icon: Activity },
    { label: 'Ambulance Use', value: '76%', change: '+3%', trend: 'up', icon: Ambulance },
    { label: 'Emergency Rate', value: '14.2%', change: '+2%', trend: 'up', icon: AlertCircle },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Analytics</h1>
          <p className="text-muted-foreground mt-1">Deep analytics and performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-muted/50 p-1 rounded-lg">
            {['1m', '3m', '6m', '1y', 'all'].map(r => (
              <button key={r} onClick={() => setDateRange(r)} className={cn('px-3 py-1 text-xs font-medium rounded-md transition-all', dateRange === r ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground')}>{r}</button>
            ))}
          </div>
          <Button variant="gradient" size="sm"><Download className="h-4 w-4 mr-2" />Export</Button>
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {kpiTrends.map((kpi, idx) => (
          <motion.div key={idx} whileHover={{ y: -3 }}>
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className={cn('p-2 rounded-lg', kpi.trend === 'up' ? 'bg-emerald-500/10' : 'bg-red-500/10')}>
                    <kpi.icon className={cn('h-4 w-4', kpi.trend === 'up' ? 'text-emerald-500' : 'text-red-500')} />
                  </div>
                  <span className={cn('text-xs font-medium', kpi.trend === 'up' ? 'text-emerald-500' : 'text-red-500')}>
                    {kpi.trend === 'up' ? <TrendingUp className="h-3 w-3 inline mr-0.5" /> : <TrendingDown className="h-3 w-3 inline mr-0.5" />}
                    {kpi.change}
                  </span>
                </div>
                <p className="text-lg font-bold">{kpi.value}</p>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><TrendingUp className="h-4 w-4 text-emerald-500" />Revenue vs Expenses</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={revenueTrend}>
                  <defs>
                    <linearGradient id="revG"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} /><stop offset="95%" stopColor="#2563EB" stopOpacity={0} /></linearGradient>
                    <linearGradient id="expG"><stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 11 }} tickFormatter={formatCurrency} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="url(#revG)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expenses" stroke="#EF4444" fill="url(#expG)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><AlertCircle className="h-4 w-4 text-red-500" />Emergency Trends</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={emergencyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                  <Line type="monotone" dataKey="cardiac" stroke="#EF4444" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="trauma" stroke="#F59E0B" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="stroke" stroke="#3B82F6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="respiratory" stroke="#10B981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><BedDouble className="h-4 w-4 text-amber-500" />Bed Utilization</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={bedUtilization} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 11 }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                  <Bar dataKey="general" name="General" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="icu" name="ICU" fill="#EF4444" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="emergency" name="Emergency" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="private" name="Private" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Activity className="h-4 w-4 text-purple-500" />Performance Radar</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#888', fontSize: 10 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#888', fontSize: 10 }} />
                  <Radar name="Performance" dataKey="value" stroke="#2563EB" fill="#2563EB" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Activity className="h-4 w-4 text-blue-500" />Peak Hours</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={peakHours}>
                  <defs><linearGradient id="peakG"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} /><stop offset="95%" stopColor="#3B82F6" stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="hour" tick={{ fill: '#888', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 10 }} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                  <Area type="monotone" dataKey="count" stroke="#3B82F6" fill="url(#peakG)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Activity className="h-4 w-4 text-emerald-500" />Activity Heatmap</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-1 text-[10px]">
                <div className="text-muted-foreground" />
                {['Morn', 'Aftn', 'Eve', 'Night'].map(t => <div key={t} className="text-center text-muted-foreground">{t}</div>)}
                {heatmapData.map(row => (
                  <>
                    <div key={row.day} className="text-muted-foreground">{row.day}</div>
                    {[row.morning, row.afternoon, row.evening, row.night].map((v, i) => {
                      const intensity = Math.min(v / 22, 1)
                      return <div key={i} className="h-6 rounded" style={{ background: `rgba(37, 99, 235, ${intensity * 0.7 + 0.1})` }} title={`${v}`} />
                    })}
                  </>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          {aiInsights.map((insight, idx) => (
            <motion.div key={idx} whileHover={{ y: -4 }}>
              <Card className={cn('relative overflow-hidden border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all group')}>
                <div className={cn('absolute top-0 left-0 w-1 h-full bg-gradient-to-b', insight.gradient)} />
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <insight.icon className="h-5 w-5 text-blue-500" />
                    <h3 className="font-semibold text-sm">{insight.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{insight.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
