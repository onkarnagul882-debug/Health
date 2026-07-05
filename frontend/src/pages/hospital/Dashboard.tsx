import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart,
} from 'recharts'
import {
  Activity, AlertCircle, Ambulance, BedDouble, Calendar, Clock, Download, Heart, Pill, Plus, RefreshCw,
  Scissors, Settings, Stethoscope, Syringe, TrendingUp, Truck, UserCheck, Users, Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { doctors, emergencyRequests, beds, dashboardStats, hospitals } from '@/data/mockData'
import { formatDate, formatTime, getInitials } from '@/lib/utils'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const bedOccupancyData = [
  { month: 'Jan', occupied: 2100, available: 320 }, { month: 'Feb', occupied: 2150, available: 290 },
  { month: 'Mar', occupied: 2200, available: 260 }, { month: 'Apr', occupied: 2300, available: 240 },
  { month: 'May', occupied: 2400, available: 220 }, { month: 'Jun', occupied: 2479, available: 271 },
]

const emergencyTrendsData = [
  { day: 'Mon', cardiac: 4, trauma: 3, stroke: 2, respiratory: 1 },
  { day: 'Tue', cardiac: 3, trauma: 4, stroke: 1, respiratory: 3 },
  { day: 'Wed', cardiac: 5, trauma: 2, stroke: 3, respiratory: 2 },
  { day: 'Thu', cardiac: 2, trauma: 5, stroke: 1, respiratory: 4 },
  { day: 'Fri', cardiac: 4, trauma: 3, stroke: 2, respiratory: 2 },
  { day: 'Sat', cardiac: 3, trauma: 2, stroke: 4, respiratory: 1 },
  { day: 'Sun', cardiac: 2, trauma: 1, stroke: 1, respiratory: 3 },
]

const patientQueue = [
  { id: 'P-001', name: 'Ravi Kumar', department: 'Cardiology', doctor: 'Dr. Sanjay Mehta', status: 'Waiting', priority: 'High', time: '09:15 AM' },
  { id: 'P-002', name: 'Suman Das', department: 'Orthopedics', doctor: 'Dr. Ananya Singh', status: 'With Doctor', priority: 'Normal', time: '09:30 AM' },
  { id: 'P-003', name: 'Meena Joshi', department: 'Neurology', doctor: 'Dr. Neha Gupta', status: 'Waiting', priority: 'High', time: '09:45 AM' },
  { id: 'P-004', name: 'Amit Verma', department: 'General', doctor: 'Dr. Prakash Nair', status: 'Completed', priority: 'Low', time: '08:00 AM' },
  { id: 'P-005', name: 'Pooja Singh', department: 'Pediatrics', doctor: 'Dr. Ravi Joshi', status: 'With Doctor', priority: 'Normal', time: '09:00 AM' },
]

const quickActions = [
  { icon: BedDouble, label: 'Manage Beds', color: 'from-blue-500/20 to-blue-600/10', iconColor: 'text-blue-500' },
  { icon: Stethoscope, label: 'View Doctors', color: 'from-emerald-500/20 to-emerald-600/10', iconColor: 'text-emerald-500' },
  { icon: Ambulance, label: 'Ambulances', color: 'from-amber-500/20 to-amber-600/10', iconColor: 'text-amber-500' },
  { icon: AlertCircle, label: 'Emergency', color: 'from-red-500/20 to-red-600/10', iconColor: 'text-red-500' },
  { icon: Pill, label: 'Pharmacy', color: 'from-purple-500/20 to-purple-600/10', iconColor: 'text-purple-500' },
  { icon: TrendingUp, label: 'Reports', color: 'from-cyan-500/20 to-cyan-600/10', iconColor: 'text-cyan-500' },
]

const severityColors: Record<string, string> = { critical: 'text-red-500 bg-red-500/10 border-red-500/20', urgent: 'text-amber-500 bg-amber-500/10 border-amber-500/20', moderate: 'text-blue-500 bg-blue-500/10 border-blue-500/20', low: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' }

export default function HospitalDashboard() {
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
  }

  const stats = [
    { label: 'Total Beds', value: dashboardStats.totalBeds.toLocaleString(), icon: BedDouble, color: 'bg-blue-500', change: '+5%', gradient: 'from-blue-500 to-blue-600' },
    { label: 'Available Beds', value: dashboardStats.availableBeds.toString(), icon: Heart, color: 'bg-emerald-500', change: '+12%', gradient: 'from-emerald-500 to-emerald-600' },
    { label: 'Occupied Beds', value: dashboardStats.occupiedBeds.toLocaleString(), icon: Activity, color: 'bg-amber-500', change: '+3%', gradient: 'from-amber-500 to-amber-600' },
    { label: 'Active Emergencies', value: emergencyRequests.filter(r => r.status !== 'completed' && r.status !== 'cancelled').length.toString(), icon: AlertCircle, color: 'bg-red-500', change: '-2%', gradient: 'from-red-500 to-red-600' },
    { label: 'Total Doctors', value: doctors.length.toString(), icon: Stethoscope, color: 'bg-purple-500', change: '+8%', gradient: 'from-purple-500 to-purple-600' },
    { label: 'Available Ambulances', value: dashboardStats.totalAmbulances.toString(), icon: Truck, color: 'bg-cyan-500', change: '0%', gradient: 'from-cyan-500 to-cyan-600' },
  ]

  const recentEmergencies = emergencyRequests.slice(0, 4)
  const availableDoctors = doctors.filter(d => d.isAvailable).slice(0, 5)

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Hospital Dashboard</h1>
          <p className="text-muted-foreground mt-1">{hospitals[0].name} — {formatDate(new Date())}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleRefresh} className="relative">
            <RefreshCw className={cn('h-4 w-4 mr-2', refreshing && 'animate-spin')} />
            Refresh
          </Button>
          <Button variant="gradient" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </motion.div>

      <motion.div variants={item} className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((stat, idx) => (
          <motion.div key={idx} whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300 } }} whileTap={{ scale: 0.98 }}>
            <Card className="relative overflow-hidden group cursor-pointer border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl hover:shadow-xl transition-all duration-300">
              <div className={cn('absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br', stat.gradient)} />
              <CardContent className="p-4 relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <div className={cn('p-2 rounded-xl', stat.color, 'bg-opacity-20')}>
                    <stat.icon className={cn('h-4 w-4', stat.color.replace('bg-', 'text-'))} />
                  </div>
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500')}>{stat.change}</span>
                </div>
                <p className="text-2xl font-bold group-hover:text-white transition-colors">{stat.value}</p>
                <p className="text-xs text-muted-foreground group-hover:text-white/80 transition-colors mt-0.5">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><BedDouble className="h-5 w-5 text-blue-500" />Bed Occupancy</CardTitle>
              <Badge variant="info" className="cursor-pointer hover:scale-105 transition-transform">View All</Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bedOccupancyData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="available" name="Available" fill="#10B981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="occupied" name="Occupied" fill="#2563EB" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Activity className="h-5 w-5 text-emerald-500" />Emergency Trends</CardTitle>
              <Badge variant="success" className="cursor-pointer hover:scale-105 transition-transform">Weekly</Badge>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={emergencyTrendsData}>
                  <defs>
                    <linearGradient id="cardiac" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} /><stop offset="95%" stopColor="#EF4444" stopOpacity={0} /></linearGradient>
                    <linearGradient id="trauma" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} /><stop offset="95%" stopColor="#F59E0B" stopOpacity={0} /></linearGradient>
                    <linearGradient id="stroke" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} /><stop offset="95%" stopColor="#3B82F6" stopOpacity={0} /></linearGradient>
                    <linearGradient id="resp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" tick={{ fill: '#888', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#888', fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="cardiac" stroke="#EF4444" fill="url(#cardiac)" strokeWidth={2} />
                  <Area type="monotone" dataKey="trauma" stroke="#F59E0B" fill="url(#trauma)" strokeWidth={2} />
                  <Area type="monotone" dataKey="stroke" stroke="#3B82F6" fill="url(#stroke)" strokeWidth={2} />
                  <Area type="monotone" dataKey="respiratory" stroke="#10B981" fill="url(#resp)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-blue-500" />Patient Queue</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">View All →</Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">ID</th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">Patient</th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">Department</th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">Doctor</th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-3 px-2 font-medium text-muted-foreground">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patientQueue.map((p, idx) => (
                      <motion.tr key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
                        <td className="py-3 px-2 font-mono text-xs">{p.id}</td>
                        <td className="py-3 px-2 font-medium">{p.name}</td>
                        <td className="py-3 px-2">{p.department}</td>
                        <td className="py-3 px-2 text-muted-foreground">{p.doctor}</td>
                        <td className="py-3 px-2">
                          <Badge variant={p.status === 'Completed' ? 'success' : p.status === 'With Doctor' ? 'info' : p.status === 'Waiting' && p.priority === 'High' ? 'warning' : 'default'} size="sm">{p.status}</Badge>
                        </td>
                        <td className="py-3 px-2 text-muted-foreground">{p.time}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-sm"><AlertCircle className="h-4 w-4 text-red-500" />Recent Emergencies</CardTitle>
              <Badge variant="destructive" size="sm">{emergencyRequests.filter(r => r.status !== 'completed' && r.status !== 'cancelled').length} Active</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentEmergencies.map((req, idx) => (
                <motion.div key={req._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.08 }} className="flex items-start gap-3 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] hover:bg-white/30 dark:hover:bg-white/[0.05] transition-all cursor-pointer border border-transparent hover:border-white/10 group">
                  <div className={cn('p-2 rounded-lg shrink-0', severityColors[req.severity])}>
                    <AlertCircle className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{req.patientName}</p>
                    <p className="text-xs text-muted-foreground capitalize">{req.emergencyType} • {req.severity}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <Badge variant={req.status === 'en_route' ? 'warning' : req.status === 'accepted' ? 'info' : 'default'} size="sm" className="text-[10px]">{req.status.replace('_', ' ')}</Badge>
                      <span className="text-[10px] text-muted-foreground"><Clock className="h-3 w-3 inline mr-0.5" />{formatTime(req.createdAt)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2"><Stethoscope className="h-5 w-5 text-emerald-500" />Available Doctors</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">View All →</Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {availableDoctors.map((doc, idx) => (
                  <motion.div key={doc._id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.05 }} whileHover={{ y: -4 }} className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/20 dark:bg-white/[0.02] hover:bg-white/30 dark:hover:bg-white/[0.05] border border-white/10 hover:border-emerald-500/30 transition-all cursor-pointer group">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 p-[2px]">
                        <div className="w-full h-full rounded-full bg-background" />
                      </div>
                      <Avatar className="h-14 w-14 border-2 border-white/50">
                        <AvatarImage src={doc.image} alt={doc.name} />
                        <AvatarFallback>{getInitials(doc.name)}</AvatarFallback>
                      </Avatar>
                      <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-emerald-500 border-2 border-background">
                        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                      </span>
                    </div>
                    <p className="font-medium text-xs text-center truncate w-full">{doc.name.replace('Dr. ', '')}</p>
                    <p className="text-[10px] text-muted-foreground">{doc.specialization}</p>
                    <Badge variant="success" size="sm" className="text-[10px]">Available</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm"><Zap className="h-4 w-4 text-amber-500" />Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {quickActions.map((action, idx) => (
                <motion.button key={idx} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.97 }} className={cn('flex flex-col items-center gap-2 p-4 rounded-xl border border-white/10 bg-gradient-to-br transition-all duration-300 hover:shadow-lg group', action.color)}>
                  <div className={cn('p-2.5 rounded-xl bg-white/60 dark:bg-white/10 group-hover:scale-110 transition-transform')}>
                    <action.icon className={cn('h-5 w-5', action.iconColor)} />
                  </div>
                  <span className="text-xs font-medium">{action.label}</span>
                </motion.button>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
