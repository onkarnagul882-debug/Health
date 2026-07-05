import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Building2, Bell, Shield, CreditCard, Users, Truck, Stethoscope, AlertTriangle, Save, RotateCcw,
  Mail, Phone, MapPin, Globe, Clock, ToggleLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { departments, facilities } from '@/data/mockData'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const settingsTabs = [
  { id: 'info', label: 'Hospital Info', icon: Building2 },
  { id: 'departments', label: 'Departments', icon: Stethoscope },
  { id: 'facilities', label: 'Facilities', icon: Shield },
  { id: 'emergency', label: 'Emergency Config', icon: AlertTriangle },
  { id: 'pricing', label: 'Bed Pricing', icon: CreditCard },
  { id: 'staff', label: 'Staff Settings', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'danger', label: 'Danger Zone', icon: AlertTriangle },
]

export default function HospitalSettings() {
  const [activeTab, setActiveTab] = useState('info')
  const [deptToggles, setDeptToggles] = useState<Record<string, boolean>>(Object.fromEntries(departments.slice(0, 10).map(d => [d.id, true])))
  const [facToggles, setFacToggles] = useState<Record<string, boolean>>(Object.fromEntries(facilities.slice(0, 10).map(f => [f.id, true])))

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Hospital Settings</h1>
          <p className="text-muted-foreground mt-1">Manage hospital configuration and preferences</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><RotateCcw className="h-4 w-4 mr-2" />Reset</Button>
          <Button variant="gradient" size="sm"><Save className="h-4 w-4 mr-2" />Save All</Button>
        </div>
      </motion.div>

      <motion.div variants={item} className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto">
        {settingsTabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn('relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap', activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {activeTab === tab.id && <motion.div layoutId="settings-tab" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10 flex items-center gap-1.5"><tab.icon className="h-4 w-4" />{tab.label}</span>
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} key={activeTab}>
        {activeTab === 'info' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Hospital Information</CardTitle>
              <CardDescription>Update your hospital's basic information and contact details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Hospital Name" icon={<Building2 className="h-4 w-4" />} defaultValue="Lilavati Hospital & Research Centre" />
                <Input placeholder="Email" icon={<Mail className="h-4 w-4" />} defaultValue="contact@lilavati.org" />
                <Input placeholder="Phone" icon={<Phone className="h-4 w-4" />} defaultValue="022-26568000" />
                <Input placeholder="Website" icon={<Globe className="h-4 w-4" />} defaultValue="https://www.lilavati.org" />
                <Input placeholder="Address" icon={<MapPin className="h-4 w-4" />} defaultValue="Bandra Reclamation, Mumbai" className="md:col-span-2" />
              </div>
              <div className="flex justify-end pt-2">
                <Button variant="gradient" size="sm"><Save className="h-4 w-4 mr-2" />Update Info</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'departments' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Department Toggles</CardTitle>
              <CardDescription>Enable or disable hospital departments.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {departments.slice(0, 12).map(dept => (
                <div key={dept.id} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] hover:bg-white/30 dark:hover:bg-white/[0.05] transition-all border border-white/5">
                  <div>
                    <p className="text-sm font-medium">{dept.name}</p>
                    <p className="text-[10px] text-muted-foreground">{dept.description}</p>
                  </div>
                  <Switch checked={deptToggles[dept.id] ?? false} onChange={(e) => setDeptToggles(p => ({ ...p, [dept.id]: e.target.checked }))} />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'facilities' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Facilities Grid</CardTitle>
              <CardDescription>Manage available facilities at your hospital.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {facilities.slice(0, 12).map(fac => (
                <div key={fac.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] hover:bg-white/30 dark:hover:bg-white/[0.05] transition-all border border-white/5 cursor-pointer">
                  <div className={cn('p-2 rounded-lg', facToggles[fac.id] ? 'bg-emerald-500/10 text-emerald-500' : 'bg-muted text-muted-foreground')}>
                    <ToggleLeft className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{fac.name}</p>
                    <Badge variant={facToggles[fac.id] ? 'success' : 'secondary'} size="sm" className="mt-0.5">{facToggles[fac.id] ? 'Active' : 'Inactive'}</Badge>
                  </div>
                  <Switch checked={facToggles[fac.id] ?? false} onChange={(e) => setFacToggles(p => ({ ...p, [fac.id]: e.target.checked }))} />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'emergency' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Emergency Configuration</CardTitle>
              <CardDescription>Configure emergency response settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Enable 24/7 Emergency Service', desc: 'Allow emergency requests 24 hours a day' },
                { label: 'Auto-Assign Ambulance', desc: 'Automatically assign nearest available ambulance' },
                { label: 'Emergency Triage', desc: 'Enable AI-powered triage for incoming emergencies' },
                { label: 'Notify On-Call Doctors', desc: 'Send instant notifications to on-call specialists' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div>
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'pricing' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Bed Pricing</CardTitle>
              <CardDescription>Set pricing for different bed types.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { type: 'General Ward', price: '2,000' },
                { type: 'ICU', price: '8,500' },
                { type: 'NICU', price: '15,000' },
                { type: 'Private Room', price: '6,000' },
                { type: 'Deluxe Suite', price: '12,000' },
              ].map((b, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <span className="text-sm font-medium">{b.type}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">?</span>
                    <Input className="w-28 h-8 text-sm text-right" defaultValue={b.price} />
                    <span className="text-xs text-muted-foreground">/day</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'staff' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Staff Settings</CardTitle>
              <CardDescription>Configure staff-related settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Auto-Assign Patients', desc: 'Automatically assign patients to available doctors' },
                { label: 'Shift Scheduling', desc: 'Enable automated shift scheduling' },
                { label: 'Staff Overtime Alerts', desc: 'Notify when staff exceeds regular hours' },
                { label: 'Doctor Availability Sync', desc: 'Sync availability across all departments' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div>
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'notifications' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control what notifications to receive.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Emergency Alerts', desc: 'Push notifications for new emergencies' },
                { label: 'Ambulance Status', desc: 'Updates on ambulance fleet status' },
                { label: 'Bed Availability', desc: 'Alerts when beds become available' },
                { label: 'Daily Reports', desc: 'Receive daily hospital summary reports' },
                { label: 'System Updates', desc: 'Product updates and maintenance notices' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div>
                    <p className="text-sm font-medium">{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'danger' && (
          <Card className="border-red-500/20 bg-red-500/5 dark:bg-red-500/[0.02] backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-500"><AlertTriangle className="h-5 w-5" />Danger Zone</CardTitle>
              <CardDescription>Irreversible and destructive actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Reset All Settings', desc: 'Reset all hospital settings to default values', variant: 'outline' as const },
                { label: 'Clear Emergency Queue', desc: 'Remove all pending emergency requests', variant: 'destructive' as const },
                { label: 'Delete Hospital Profile', desc: 'Permanently delete hospital and all associated data', variant: 'destructive' as const },
              ].map((action, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-red-500/10">
                  <div>
                    <p className="text-sm font-medium text-red-500">{action.label}</p>
                    <p className="text-xs text-muted-foreground">{action.desc}</p>
                  </div>
                  <Button variant={action.variant} size="sm">{action.label.includes('Reset') ? 'Reset' : 'Delete'}</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </motion.div>
    </motion.div>
  )
}
