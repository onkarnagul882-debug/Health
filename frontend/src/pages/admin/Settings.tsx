import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Settings, Shield, Bell, Brain, Code, Wrench, Database, FileText, Save, RotateCcw, Eye, EyeOff,
  Globe, Lock, Key, Users, Clock, AlertTriangle, Cpu, Server, Cloud, HardDrive, Activity,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.04 } } }
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

const tabs = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'ai', label: 'AI Settings', icon: Brain },
  { id: 'api', label: 'API Keys', icon: Code },
  { id: 'maintenance', label: 'Maintenance', icon: Wrench },
  { id: 'backup', label: 'Backup', icon: Database },
  { id: 'audit', label: 'Audit Log', icon: FileText },
]

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('general')

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 p-6">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Settings</h1>
          <p className="text-muted-foreground mt-1">Platform configuration and system settings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><RotateCcw className="h-4 w-4 mr-2" />Reset</Button>
          <Button variant="gradient" size="sm"><Save className="h-4 w-4 mr-2" />Save All</Button>
        </div>
      </motion.div>

      <motion.div variants={item} className="flex gap-1 bg-muted/50 p-1 rounded-xl overflow-x-auto">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn('relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-all whitespace-nowrap', activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}>
            {activeTab === tab.id && <motion.div layoutId="admin-settings-tab" className="absolute inset-0 bg-background rounded-lg shadow-sm" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className="relative z-10 flex items-center gap-1.5"><tab.icon className="h-4 w-4" />{tab.label}</span>
          </button>
        ))}
      </motion.div>

      <motion.div variants={item} key={activeTab}>
        {activeTab === 'general' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>General Settings</CardTitle><CardDescription>Platform-wide configuration.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Platform Name" icon={<Globe className="h-4 w-4" />} defaultValue="HealthConnect" />
                <Input placeholder="Support Email" icon={<Globe className="h-4 w-4" />} defaultValue="support@healthconnect.com" />
                <Input placeholder="Max Emergency Distance (km)" type="number" defaultValue="50" />
                <Input placeholder="Auto-Response Timeout (min)" type="number" defaultValue="2" />
              </div>
              {[
                { label: 'Enable Patient Self-Registration', desc: 'Allow patients to register without admin approval' },
                { label: 'Maintenance Mode', desc: 'Put platform in maintenance mode for updates' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div><p className="text-sm font-medium">{s.label}</p><p className="text-xs text-muted-foreground">{s.desc}</p></div>
                  <Switch defaultChecked={idx === 0} />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'security' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>Security Settings</CardTitle><CardDescription>Manage security and authentication.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Two-Factor Authentication', desc: 'Require 2FA for all admin accounts' },
                { label: 'Password Policy', desc: 'Enforce strong password requirements' },
                { label: 'Session Timeout', desc: 'Auto-logout inactive sessions after 30 min' },
                { label: 'IP Whitelisting', desc: 'Restrict admin access to whitelisted IPs' },
                { label: 'Rate Limiting', desc: 'Enable API rate limiting per user' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div><p className="text-sm font-medium">{s.label}</p><p className="text-xs text-muted-foreground">{s.desc}</p></div>
                  <Switch defaultChecked={idx < 2} />
                </div>
              ))}
              <div className="flex justify-end pt-2 gap-2">
                <Button variant="outline" size="sm"><Key className="h-4 w-4 mr-2" />Change Master Key</Button>
                <Button variant="gradient" size="sm">Update Security</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'notifications' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>Notification Settings</CardTitle><CardDescription>Configure platform notifications.</CardDescription></CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {[
                { label: 'Emergency Alerts', desc: 'Critical real-time emergency alerts', channel: 'Email, SMS, Push' },
                { label: 'System Updates', desc: 'Platform maintenance and updates', channel: 'Email' },
                { label: 'User Registrations', desc: 'New user sign-up notifications', channel: 'Email' },
                { label: 'Security Alerts', desc: 'Suspicious activity notifications', channel: 'Email, SMS' },
                { label: 'Daily Reports', desc: 'Daily platform summary report', channel: 'Email' },
                { label: 'Performance Alerts', desc: 'System health and performance', channel: 'Email, SMS' },
              ].map((n, idx) => (
                <div key={idx} className="flex items-start justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{n.label}</p>
                    <p className="text-xs text-muted-foreground">{n.desc}</p>
                    <Badge variant="secondary" size="sm" className="mt-1">{n.channel}</Badge>
                  </div>
                  <Switch defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {activeTab === 'ai' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>AI Configuration</CardTitle><CardDescription>Manage AI-powered features.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'AI Triage System', desc: 'Automatically triage emergency requests using AI' },
                { label: 'Bed Recommendation', desc: 'AI-recommended bed assignments based on patient needs' },
                { label: 'Predictive Analytics', desc: 'Predict patient influx and resource requirements' },
                { label: 'Voice Assistant', desc: 'Enable AI-powered voice assistant for patients' },
                { label: 'Auto-Translation', desc: 'Real-time translation for multi-language support' },
              ].map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div><p className="text-sm font-medium">{s.label}</p><p className="text-xs text-muted-foreground">{s.desc}</p></div>
                  <Switch defaultChecked={idx < 3} />
                </div>
              ))}
              <div className="flex justify-end pt-2">
                <Button variant="gradient" size="sm"><Brain className="h-4 w-4 mr-2" />Configure AI Model</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'api' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>API Keys</CardTitle><CardDescription>Manage API keys for integrations.</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: 'Production API Key', key: 'hc_prod_xxxxxxxxxxxxx', status: 'Active', lastUsed: '2 min ago' },
                { name: 'Staging API Key', key: 'hc_stag_xxxxxxxxxxxxx', status: 'Active', lastUsed: '1 hour ago' },
                { name: 'Development Key', key: 'hc_dev_xxxxxxxxxxxxx', status: 'Active', lastUsed: '1 day ago' },
              ].map((api, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{api.name}</p>
                      <Badge variant="success" size="sm">{api.status}</Badge>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="text-xs bg-muted px-2 py-0.5 rounded font-mono">{api.key.slice(0, 15)}...{api.key.slice(-4)}</code>
                      <span className="text-[10px] text-muted-foreground">{api.lastUsed}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon-sm">{<Eye className="h-4 w-4" />}</Button>
                </div>
              ))}
              <Button variant="outline" size="sm" className="mt-2"><Code className="h-4 w-4 mr-2" />Generate New Key</Button>
            </CardContent>
          </Card>
        )}

        {activeTab === 'maintenance' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>Maintenance Mode</CardTitle><CardDescription>System maintenance controls.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-center gap-3">
                  <Wrench className="h-6 w-6 text-amber-500" />
                  <div><p className="font-medium">Maintenance Mode</p><p className="text-xs text-muted-foreground">Enable to prevent user access during updates</p></div>
                </div>
                <Switch />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Clear Cache', desc: 'Clear system and application cache', icon: Server },
                  { label: 'Restart Services', desc: 'Restart all backend services', icon: Cpu },
                  { label: 'Optimize Database', desc: 'Run database optimization', icon: HardDrive },
                  { label: 'Health Check', desc: 'Run full system diagnostic', icon: Activity },
                ].map((action, idx) => (
                  <button key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5 hover:bg-white/30 dark:hover:bg-white/[0.05] transition-all text-left">
                    <action.icon className="h-5 w-5 text-muted-foreground" />
                    <div><p className="text-sm font-medium">{action.label}</p><p className="text-[10px] text-muted-foreground">{action.desc}</p></div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'backup' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>Backup Settings</CardTitle><CardDescription>Manage platform backups.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Auto Backup', value: 'Enabled', desc: 'Daily automatic backup' },
                  { label: 'Last Backup', value: 'Today 03:00 AM', desc: 'Successful' },
                  { label: 'Backup Size', value: '2.4 GB', desc: 'Compressed' },
                  { label: 'Retention', value: '30 days', desc: 'Auto-delete old backups' },
                ].map((b, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/20 dark:bg-white/[0.02] border border-white/5">
                    <p className="text-xs text-muted-foreground">{b.label}</p>
                    <p className="text-sm font-semibold">{b.value}</p>
                    <p className="text-[10px] text-muted-foreground">{b.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <Button variant="gradient" size="sm"><Cloud className="h-4 w-4 mr-2" />Backup Now</Button>
                <Button variant="outline" size="sm"><Database className="h-4 w-4 mr-2" />Restore</Button>
                <Button variant="outline" size="sm"><HardDrive className="h-4 w-4 mr-2" />Download Backup</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'audit' && (
          <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader><CardTitle>Audit Log</CardTitle><CardDescription>Track all admin actions on the platform.</CardDescription></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { action: 'User deleted account', user: 'admin@healthconnect.com', time: '2 min ago', ip: '192.168.1.100' },
                  { action: 'Hospital verified - City Hospital', user: 'admin@healthconnect.com', time: '15 min ago', ip: '192.168.1.100' },
                  { action: 'System configuration updated', user: 'superadmin@healthconnect.com', time: '1 hour ago', ip: '192.168.1.1' },
                  { action: 'New API key generated', user: 'admin@healthconnect.com', time: '3 hours ago', ip: '192.168.1.100' },
                  { action: 'Backup initiated manually', user: 'superadmin@healthconnect.com', time: '5 hours ago', ip: '192.168.1.1' },
                  { action: 'Failed login attempt', user: 'unknown@try.com', time: '6 hours ago', ip: '203.0.113.50' },
                  { action: 'Emergency request escalated', user: 'admin@healthconnect.com', time: '8 hours ago', ip: '192.168.1.100' },
                ].map((log, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-white/20 dark:bg-white/[0.02] hover:bg-white/30 dark:hover:bg-white/[0.05] transition-colors text-xs">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span className="font-medium truncate">{log.action}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground shrink-0">
                      <span>{log.user}</span>
                      <span>{log.ip}</span>
                      <span>{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </motion.div>
  )
}
