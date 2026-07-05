import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell,
} from 'recharts'
import {
  Activity, AlertCircle, Ambulance, BedDouble, Building2, CheckCircle, Clock, Download, Heart, RefreshCw,
  Shield, Stethoscope, TrendingUp, Truck, UserCheck, Users, Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { dashboardStats, hospitals, doctors, beds, emergencyRequests, users, notifications } from '@/data/mockData'
import { formatDate, formatTime, getInitials } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const usersByRole = [
  { name: 'Patients', value: 14250, color: '#3B82F6' },
  { name: 'Hospitals', value: 6, color: '#10B981' },
  { name: 'Doctors', value: 11, color: '#8B5CF6' },
  { name: 'Ambulance', value: 6, color: '#F59E0B' },
  { name: 'Admin', value: 3, color: '#EF4444' },
]

const emergencyLineData = [
  { day: 'Mon', total: 12, critical: 4 }, { day: 'Tue', total: 15, critical: 5 },
  { day: 'Wed', total: 10, critical: 3 }, { day: 'Thu', total: 18, critical: 6 },
  { day: 'Fri', total: 14, critical: 4 }, { day: 'Sat', total: 8, critical: 2 },
  { day: 'Sun', total: 6, critical: 1 },
]

const hospitalDistData = [
  { name: 'Lilavati', value: 18, color: '#2563EB' },
  { name: 'Kokilaben', value: 25, color: '#10B981' },
  { name: 'H.N. Reliance', value: 15, color: '#F59E0B' },
  { name: 'Nanavati', value: 20, color: '#8B5CF6' },
  { name: 'Jupiter', value: 12, color: '#EF4444' },
  { name: 'Fortis', value: 10, color: '#06B6D4' },
]

const bedOccArea = [
  { month: 'Jan', occupied: 2100, available: 320 }, { month: 'Feb', occupied: 2150, available: 290 },
  { month: 'Mar', occupied: 2200, available: 260 }, { month: 'Apr', occupied: 2300, available: 240 },
  { month: 'May', occupied: 2400, available: 220 }, { month: 'Jun', occupied: 2479, available: 271 },
]

const emergencyTypeDonut = [
  { name: 'Cardiac', value: 35, color: '#EF4444' },
  { name: 'Trauma', value: 25, color: '#F59E0B' },
  { name: 'Stroke', value: 15, color: '#3B82F6' },
  { name: 'Respiratory', value: 12, color: '#10B981' },
  { name: 'Other', value: 13, color: '#8B5CF6' },
]

const activityFeed = [
  { action: 'New hospital registered', entity: 'Sunrise Hospital', time: '2 min ago', type: 'success' },
  { action: 'Emergency request #REQ-005', entity: 'Critical - Cardiac', time: '5 min ago', type: 'emergency' },
  { action: 'Bed status changed', entity: 'ICU-301 → Occupied', time: '12 min ago', type: 'info' },
  { action: 'New doctor onboarded', entity: 'Dr. Priya Sharma - Cardiology', time: '18 min ago', type: 'success' },
  { action: 'Ambulance #AMB-002', entity: 'Status: En Route', time: '25 min ago', type: 'warning' },
]

const pendingApprovals = [
  { name: 'City Hospital', type: 'Hospital Registration', date: '1 hour ago', status: 'pending' },
  { name: 'Dr. Rajesh Kumar', type: 'Doctor Verification', date: '3 hours ago', status: 'pending' },
  { name: 'MediQuick Ambulance', type: 'Ambulance Registration', date: '5 hours ago', status: 'pending' },
]

const recentUsers = users.slice(0, 3)

export default function AdminDashboard() {
  const [refreshing, setRefreshing] = useState(false)
  const [healthStatus, setHealthStatus] = useState({ api: true, database: true, redis: true, ai: true })

  const handleRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000) }

  const kpiData = [
    { label: 'Total Hospitals', value: dashboardStats.totalHospitals.toString(), icon: Building2, color: 'from-blue-500 to-blue-600', change: '+2', trend: 'up' },
    { label: 'Total Beds', value: dashboardStats.totalBeds.toLocaleString(), icon: BedDouble, color: 'from-emerald-500 to-emerald-600', change: '+5%', trend: 'up' },
    { label: 'Available Beds', value: dashboardStats.availableBeds.toString(), icon: Heart, color: 'from-emerald-500 to-emerald-600', change: '+12%', trend: 'up' },
    { label: 'Occupied Beds', value: dashboardStats.occupiedBeds.toLocaleString(), icon: Activity, color: 'from-amber-500 to-amber-600', change: '+3%', trend: 'up' },
    { label: 'Total Doctors', value: dashboardStats.totalDoctors.toString(), icon: Stethoscope, color: 'from-purple-500 to-purple-600', change: '+8%', trend: 'up' },
    { label: 'Ambulances', value: dashboardStats.totalAmbulances.toString(), icon: Truck, color: 'from-cyan-500 to-cyan-600', change: '0%', trend: 'up' },
    { label: 'Active Emergencies', value: dashboardStats.activeEmergencies.toString(), icon: AlertCircle, color: 'from-red-500 to-red-600', change: '-2', trend: 'down' },
    { label: 'Total Requests', value: dashboardStats.totalRequests.toString(), icon: CheckCircle, color: 'from-blue-500 to-blue-600', change: '+15%', trend: 'up' },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">System overview and platform management</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <span className="h-2 w-2 rounded-full bg-emerald-500"><span className="absolute h-2 w-2 rounded-full bg-emerald-500 animate-ping opacity-75" /></span>
            <span className="text-xs font-medium text-emerald-500">All Systems Normal</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className={cn('h-4 w-4 mr-2', refreshing && 'animate-spin')} />Refresh
          </Button>
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {kpiData.slice(0, 8).map((kpi, idx) => (
          <motion.div key={idx} whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300 } }} whileTap={{ scale: 0.98 }}>
            <Card className="relative overflow-hidden group cursor-pointer border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all duration-300">
              <div className={cn('absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br', kpi.color)} />
              <CardContent className="p-4 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-xl bg-white/20 dark:bg-white/10">
                    <kpi.icon className="h-4 w-4 text-foreground group-hover:text-white transition-colors" />
                  </div>
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', kpi.trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500')}>
                    {kpi.change}
                  </span>
                </div>
                <p className="text-2xl font-bold group-hover:text-white transition-colors">{kpi.value}</p>
                <p className="text-xs text-muted-foreground group-hover:text-white/80 transition-colors mt-0.5">{kpi.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
              <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Users className="h-4 w-4 text-blue-500" />Users by Role</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={usersByRole} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis type="number" tick={{ fill: '#888', fontSize: 11 }} />
                    <YAxis dataKey="name" type="category" tick={{ fill: '#888', fontSize: 11 }} width={70} />
                    <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                      {usersByRole.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
              <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><AlertCircle className="h-4 w-4 text-red-500" />Emergency Requests</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={emergencyLineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill: '#888', fontSize: 11 }} />
                    <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                    <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="critical" stroke="#EF4444" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
              <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Building2 className="h-4 w-4 text-emerald-500" />Hospital Distribution</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={hospitalDistData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                      {hospitalDistData.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
              <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><BedDouble className="h-4 w-4 text-amber-500" />Bed Occupancy</CardTitle></CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={bedOccArea}>
                    <defs>
                      <linearGradient id="occGrad"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} /><stop offset="95%" stopColor="#2563EB" stopOpacity={0} /></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                    <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }} />
                    <Area type="monotone" dataKey="occupied" stroke="#2563EB" fill="url(#occGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        <motion.div variants={item} className="space-y-6">
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Zap className="h-4 w-4 text-amber-500" />Live Activity</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {activityFeed.map((a, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} className="flex items-start gap-3 p-2 rounded-lg hover:bg-white/10 transition-colors">
                  <div className={cn('p-1.5 rounded-lg', a.type === 'emergency' ? 'bg-red-500/10' : a.type === 'success' ? 'bg-emerald-500/10' : a.type === 'warning' ? 'bg-amber-500/10' : 'bg-blue-500/10')}>
                    {a.type === 'emergency' ? <AlertCircle className="h-3 w-3 text-red-500" /> : a.type === 'success' ? <CheckCircle className="h-3 w-3 text-emerald-500" /> : a.type === 'warning' ? <Clock className="h-3 w-3 text-amber-500" /> : <Activity className="h-3 w-3 text-blue-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{a.action}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{a.entity} • {a.time}</p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Shield className="h-4 w-4 text-emerald-500" />System Health</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {Object.entries(healthStatus).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/10 transition-colors">
                  <span className="text-xs font-medium capitalize">{key}</span>
                  <div className="flex items-center gap-2">
                    <span className={cn('h-2 w-2 rounded-full', val ? 'bg-emerald-500' : 'bg-red-500')}>
                      {val && <span className="absolute h-2 w-2 rounded-full bg-emerald-500 animate-ping opacity-75" />}
                    </span>
                    <span className={cn('text-[10px] font-medium', val ? 'text-emerald-500' : 'text-red-500')}>{val ? 'Online' : 'Offline'}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2"><UserCheck className="h-4 w-4 text-blue-500" />Recent Registrations</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">View All →</Button>
            </CardHeader>
            <CardContent>
              {recentUsers.map((u, idx) => (
                <div key={u._id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 transition-colors border-b border-white/5 last:border-0">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={u.avatar} />
                    <AvatarFallback className="text-xs">{getInitials(u.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{u.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                  </div>
                  <Badge variant={u.role === 'patient' ? 'info' : 'default'} size="sm" className="capitalize">{u.role}</Badge>
                  <span className="text-[10px] text-muted-foreground">{formatDate(u.createdAt)}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <div className="grid grid-cols-1 gap-6">
            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2"><Clock className="h-4 w-4 text-amber-500" />Pending Approvals</CardTitle>
                <Badge variant="warning" size="sm">{pendingApprovals.length} Pending</Badge>
              </CardHeader>
              <CardContent className="space-y-2">
                {pendingApprovals.map((app, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                    <div>
                      <p className="text-sm font-medium">{app.name}</p>
                      <p className="text-xs text-muted-foreground">{app.type} • {app.date}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="gradient" size="xs"><CheckCircle className="h-3 w-3" /></Button>
                      <Button variant="destructive" size="xs"><X className="h-3 w-3" /></Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
              <CardHeader><CardTitle className="text-sm flex items-center gap-2"><Zap className="h-4 w-4 text-blue-500" />Quick Actions</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Add Hospital', icon: Building2, color: 'text-blue-500' },
                  { label: 'View Reports', icon: TrendingUp, color: 'text-emerald-500' },
                  { label: 'Manage Users', icon: Users, color: 'text-purple-500' },
                  { label: 'System Config', icon: Shield, color: 'text-amber-500' },
                ].map((act, idx) => (
                  <motion.button key={idx} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-2 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5 hover:bg-white/30 dark:hover:bg-white/[0.05] transition-all">
                    <act.icon className={cn('h-4 w-4', act.color)} />
                    <span className="text-xs font-medium">{act.label}</span>
                  </motion.button>
                ))}
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function X(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> }
