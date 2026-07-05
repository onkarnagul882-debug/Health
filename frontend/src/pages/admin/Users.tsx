import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Mail, Phone, Calendar, Shield, ChevronRight, X, Activity, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { users } from '@/data/mockData'
import { formatDate, getInitials } from '@/lib/utils'
import type { UserRole } from '@/types'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const roles = [...new Set(users.map(u => u.role))]

const roleColors: Record<UserRole, string> = {
  patient: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  hospital: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  ambulance: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  emergency_contact: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  admin: 'bg-red-500/10 text-red-500 border-red-500/20',
}

export default function AdminUsers() {
  const [search, setSearch] = useState('')
  const [activeRole, setActiveRole] = useState<UserRole | 'all'>('all')
  const [selectedUser, setSelectedUser] = useState<string | null>(null)

  const filtered = users.filter(u => {
    if (activeRole !== 'all' && u.role !== activeRole) return false
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const userActivityLog = [
    { action: 'Logged in', time: '2 hours ago', ip: '192.168.1.1' },
    { action: 'Updated profile', time: '1 day ago', ip: '192.168.1.1' },
    { action: 'Created emergency request', time: '3 days ago', ip: '192.168.1.1' },
    { action: 'Changed password', time: '1 week ago', ip: '192.168.1.1' },
  ]

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage platform users and permissions</p>
        </div>
        <Button variant="gradient">+ Add User</Button>
      </motion.div>

      <motion.div variants={item} className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="pl-10 h-10 bg-white/40 dark:bg-white/[0.02] border-white/20 dark:border-white/5" />
        </div>
        <div className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto">
          <button onClick={() => setActiveRole('all')} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap', activeRole === 'all' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {activeRole === 'all' && <motion.div layoutId="role-pill" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10">All</span>
          </button>
          {roles.map(role => (
            <button key={role} onClick={() => setActiveRole(role)} className={cn('relative px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap capitalize', activeRole === role ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
              {activeRole === role && <motion.div layoutId="role-pill" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="relative z-10">{role.replace('_', ' ')}</span>
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-4 px-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">User</th>
                      <th className="text-left py-4 px-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Email</th>
                      <th className="text-left py-4 px-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Role</th>
                      <th className="text-left py-4 px-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                      <th className="text-left py-4 px-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Joined</th>
                      <th className="text-right py-4 px-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="popLayout">
                      {filtered.map((u, idx) => (
                        <motion.tr key={u._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: idx * 0.03 }} onClick={() => setSelectedUser(selectedUser === u._id ? null : u._id)} className={cn('border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group', selectedUser === u._id && 'bg-white/10')}>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-9 w-9">
                                <AvatarImage src={u.avatar} />
                                <AvatarFallback className="text-xs">{getInitials(u.name)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-sm">{u.name}</p>
                                <p className="text-xs text-muted-foreground">{u.phone}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground text-xs">{u.email}</td>
                          <td className="py-3 px-4">
                            <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize', roleColors[u.role])}>{u.role.replace('_', ' ')}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className={cn('h-2 w-2 rounded-full', u.isActive ? 'bg-emerald-500' : 'bg-muted-foreground')}>
                                {u.isActive && <span className="absolute h-2 w-2 rounded-full bg-emerald-500 animate-ping opacity-75" />}
                              </span>
                              <span className="text-xs">{u.isActive ? 'Active' : 'Inactive'}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-xs text-muted-foreground">{formatDate(u.createdAt)}</td>
                          <td className="py-3 px-4 text-right">
                            <Button variant="ghost" size="icon-sm"><ChevronRight className="h-4 w-4" /></Button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <AnimatePresence mode="wait">
            {selectedUser ? (
              <motion.div key={selectedUser} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-sm">User Details</CardTitle>
                    <Button variant="ghost" size="icon-sm" onClick={() => setSelectedUser(null)}><X className="h-4 w-4" /></Button>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {(() => {
                      const u = users.find(u => u._id === selectedUser)
                      if (!u) return null
                      return (
                        <>
                          <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src={u.avatar} />
                              <AvatarFallback>{getInitials(u.name)}</AvatarFallback>
                            </Avatar>
                            <div className="text-center">
                              <p className="font-semibold">{u.name}</p>
                              <p className="text-xs text-muted-foreground">{u.email}</p>
                            </div>
                            <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize', roleColors[u.role])}>{u.role.replace('_', ' ')}</span>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Contact</p>
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2 text-xs"><Mail className="h-3 w-3 text-muted-foreground" />{u.email}</div>
                              <div className="flex items-center gap-2 text-xs"><Phone className="h-3 w-3 text-muted-foreground" />{u.phone}</div>
                              {u.address && <div className="flex items-center gap-2 text-xs"><Activity className="h-3 w-3 text-muted-foreground" />{u.address.city}, {u.address.state}</div>}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Activity Log</p>
                            <div className="space-y-1.5">
                              {userActivityLog.map((log, idx) => (
                                <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-white/20 dark:bg-white/[0.02]">
                                  <div>
                                    <p className="text-xs font-medium">{log.action}</p>
                                    <p className="text-[10px] text-muted-foreground">{log.time}</p>
                                  </div>
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Button variant="gradient" size="sm" className="flex-1">Edit User</Button>
                            <Button variant="outline" size="sm" className="flex-1">Disable</Button>
                          </div>
                        </>
                      )
                    })()}
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center h-64 rounded-2xl border border-dashed border-white/10">
                <div className="text-center">
                  <Shield className="h-10 w-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Select a user to view details</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  )
}
