import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User,
  Bell,
  Shield,
  Eye,
  Lock,
  Trash2,
  Download,
  Moon,
  Sun,
  Globe,
  Smartphone,
  BellRing,
  BellOff,
  MapPin,
  Share2,
  Activity,
  Save,
  Camera,
  Key,
  ShieldCheck,
  Languages,
  Type,
  Vibrate,
  LogOut,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Mail,
  Phone,
  MessageSquare,
  Fingerprint,
  Sparkles,
  Monitor,
  Palette,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/hooks/useAuth'
import { useThemeStore } from '@/hooks/useTheme'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

interface SettingsCardProps {
  icon: typeof Bell
  iconBg: string
  iconColor: string
  title: string
  description?: string
  children: React.ReactNode
}

function SettingsCard({ icon: Icon, iconBg, iconColor, title, description, children }: SettingsCardProps) {
  return (
    <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2.5">
          <div className={cn('p-2 rounded-xl', iconBg)}>
            <Icon className={cn('h-4 w-4', iconColor)} />
          </div>
          <div>
            <CardTitle className="text-lg tracking-tight">{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  )
}

function SettingsRow({ icon: Icon, iconBg, iconColor, label, description, children }: {
  icon: typeof Bell; iconBg: string; iconColor: string; label: string; description: string; children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-white/[0.05] transition-all group">
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <div className={cn('p-2.5 rounded-xl flex-shrink-0', iconBg)}>
          <Icon className={cn('h-4 w-4', iconColor)} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">{label}</p>
          <p className="text-xs text-muted-foreground/70 truncate">{description}</p>
        </div>
      </div>
      <div className="flex-shrink-0 ml-3">
        {children}
      </div>
    </div>
  )
}

function ToggleRow({ icon: Icon, iconBg, iconColor, label, description, checked, onChange }: {
  icon: typeof Bell; iconBg: string; iconColor: string; label: string; description: string; checked: boolean; onChange: (v: boolean) => void
}) {
  return (
    <SettingsRow icon={Icon} iconBg={iconBg} iconColor={iconColor} label={label} description={description}>
      <Switch checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </SettingsRow>
  )
}

export default function Settings() {
  const user = useAuthStore((s) => s.user)
  const { theme, toggleTheme, setTheme } = useThemeStore()

  const [notifications, setNotifications] = useState({
    push: true,
    sms: false,
    email: true,
    emergency: true,
  })

  const [privacy, setPrivacy] = useState({
    locationSharing: true,
    dataSharing: false,
    analytics: true,
  })

  const [appSettings, setAppSettings] = useState({
    language: 'en',
    fontSize: 'md',
    hapticFeedback: true,
  })

  const [security, setSecurity] = useState({
    twoFactor: false,
  })

  const themeOptions = [
    { value: 'light', label: 'Light', icon: Sun, description: 'Bright and clean interface' },
    { value: 'dark', label: 'Dark', icon: Moon, description: 'Easy on the eyes at night' },
  ] as const

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground/70 text-sm mt-1.5">Manage your application preferences and account settings</p>
      </motion.div>

      {/* Profile Settings */}
      <motion.div variants={itemVariants}>
        <SettingsCard icon={User} iconBg="bg-blue-500/10" iconColor="text-blue-500" title="Profile Settings">
          <div className="flex flex-col lg:flex-row items-start gap-5">
            <div className="relative group">
              <Avatar className="h-20 w-20 ring-2 ring-blue-500/20 shadow-lg">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback className="bg-gradient-to-br from-[#2563EB] to-[#10B981] text-white text-lg font-bold">
                  {user?.name?.split(' ').map((n) => n[0]).join('').toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
                <Camera className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              <div>
                <Label className="text-xs text-muted-foreground/70">Full Name</Label>
                <Input defaultValue={user?.name || ''} className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground/70">Email</Label>
                <Input type="email" defaultValue={user?.email || ''} className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground/70">Phone</Label>
                <Input defaultValue={user?.phone || ''} className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10" />
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button variant="gradient" size="sm" className="rounded-xl gap-1.5 shadow-lg shadow-blue-500/20">
              <Save className="h-3.5 w-3.5" /> Save Changes
            </Button>
          </div>
        </SettingsCard>
      </motion.div>

      {/* Theme Selection */}
      <motion.div variants={itemVariants}>
        <SettingsCard icon={Palette} iconBg="bg-purple-500/10" iconColor="text-purple-500" title="Theme" description="Choose your preferred appearance">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {themeOptions.map((opt) => (
              <motion.button
                key={opt.value}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setTheme(opt.value)}
                className={cn(
                  'relative flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 text-left',
                  theme === opt.value
                    ? 'border-blue-500 bg-blue-500/5 shadow-lg shadow-blue-500/10'
                    : 'border-white/20 dark:border-white/5 bg-white/30 dark:bg-white/[0.03] hover:border-white/40 dark:hover:border-white/10 hover:shadow-lg'
                )}
              >
                <div className={cn(
                  'p-3 rounded-xl',
                  theme === opt.value ? 'bg-blue-500/10' : 'bg-muted/30'
                )}>
                  <opt.icon className={cn(
                    'h-5 w-5',
                    theme === opt.value ? 'text-blue-500' : 'text-muted-foreground/60'
                  )} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{opt.label}</p>
                  <p className="text-xs text-muted-foreground/70">{opt.description}</p>
                </div>
                {theme === opt.value && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </SettingsCard>
      </motion.div>

      {/* Notification Preferences */}
      <motion.div variants={itemVariants}>
        <SettingsCard icon={Bell} iconBg="bg-purple-500/10" iconColor="text-purple-500" title="Notification Preferences" description="Choose how you want to receive notifications">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <ToggleRow
              icon={Smartphone} iconBg="bg-blue-500/10" iconColor="text-blue-500"
              label="Push Notifications" description="Receive push notifications on your device"
              checked={notifications.push} onChange={(v) => setNotifications({ ...notifications, push: v })}
            />
            <ToggleRow
              icon={MessageSquare} iconBg="bg-emerald-500/10" iconColor="text-emerald-500"
              label="SMS Alerts" description="Get SMS alerts for critical updates"
              checked={notifications.sms} onChange={(v) => setNotifications({ ...notifications, sms: v })}
            />
            <ToggleRow
              icon={Mail} iconBg="bg-amber-500/10" iconColor="text-amber-500"
              label="Email Notifications" description="Receive email updates about your requests"
              checked={notifications.email} onChange={(v) => setNotifications({ ...notifications, email: v })}
            />
            <ToggleRow
              icon={BellRing} iconBg="bg-red-500/10" iconColor="text-red-500"
              label="Emergency Alerts" description="Priority alerts for emergency situations"
              checked={notifications.emergency} onChange={(v) => setNotifications({ ...notifications, emergency: v })}
            />
          </div>
        </SettingsCard>
      </motion.div>

      {/* Privacy Settings */}
      <motion.div variants={itemVariants}>
        <SettingsCard icon={Eye} iconBg="bg-emerald-500/10" iconColor="text-emerald-500" title="Privacy Settings" description="Control your privacy and data sharing preferences">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <ToggleRow
              icon={MapPin} iconBg="bg-blue-500/10" iconColor="text-blue-500"
              label="Location Sharing" description="Share your location for faster emergency response"
              checked={privacy.locationSharing} onChange={(v) => setPrivacy({ ...privacy, locationSharing: v })}
            />
            <ToggleRow
              icon={Share2} iconBg="bg-purple-500/10" iconColor="text-purple-500"
              label="Data Sharing" description="Share anonymized data for research purposes"
              checked={privacy.dataSharing} onChange={(v) => setPrivacy({ ...privacy, dataSharing: v })}
            />
            <ToggleRow
              icon={Activity} iconBg="bg-amber-500/10" iconColor="text-amber-500"
              label="Analytics Consent" description="Help us improve with usage analytics"
              checked={privacy.analytics} onChange={(v) => setPrivacy({ ...privacy, analytics: v })}
            />
          </div>
        </SettingsCard>
      </motion.div>

      {/* App Settings */}
      <motion.div variants={itemVariants}>
        <SettingsCard icon={Smartphone} iconBg="bg-amber-500/10" iconColor="text-amber-500" title="App Settings" description="Customize your app experience">
          <div className="space-y-3">
            {/* Language */}
            <SettingsRow icon={Languages} iconBg="bg-blue-500/10" iconColor="text-blue-500" label="Language" description="Select your preferred language">
              <select
                value={appSettings.language}
                onChange={(e) => setAppSettings({ ...appSettings, language: e.target.value })}
                className="h-10 rounded-xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="mr">मराठी</option>
                <option value="gu">ગુજરાતી</option>
              </select>
            </SettingsRow>

            {/* Font Size */}
            <SettingsRow icon={Type} iconBg="bg-purple-500/10" iconColor="text-purple-500" label="Font Size" description="Adjust text size throughout the app">
              <select
                value={appSettings.fontSize}
                onChange={(e) => setAppSettings({ ...appSettings, fontSize: e.target.value })}
                className="h-10 rounded-xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              >
                <option value="sm">Small</option>
                <option value="md">Medium</option>
                <option value="lg">Large</option>
              </select>
            </SettingsRow>

            {/* Haptic Feedback */}
            <ToggleRow
              icon={Vibrate} iconBg="bg-emerald-500/10" iconColor="text-emerald-500"
              label="Haptic Feedback" description="Vibrate on touch interactions"
              checked={appSettings.hapticFeedback} onChange={(v) => setAppSettings({ ...appSettings, hapticFeedback: v })}
            />
          </div>
        </SettingsCard>
      </motion.div>

      {/* Security */}
      <motion.div variants={itemVariants}>
        <SettingsCard icon={Shield} iconBg="bg-red-500/10" iconColor="text-red-500" title="Security" description="Manage your account security settings">
          <div className="space-y-3">
            <SettingsRow icon={Key} iconBg="bg-blue-500/10" iconColor="text-blue-500" label="Change Password" description="Update your password regularly for security">
              <Button variant="outline" size="sm" className="rounded-xl border-white/30 dark:border-white/10">Update</Button>
            </SettingsRow>
            <ToggleRow
              icon={Fingerprint} iconBg="bg-purple-500/10" iconColor="text-purple-500"
              label="Two-Factor Authentication" description="Add an extra layer of security to your account"
              checked={security.twoFactor} onChange={(v) => setSecurity({ twoFactor: v })}
            />
          </div>
        </SettingsCard>
      </motion.div>

      {/* Danger Zone */}
      <motion.div variants={itemVariants}>
        <Card className="border-red-500/30 dark:border-red-500/20 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-red-500/10">
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </div>
              <div>
                <CardTitle className="text-lg tracking-tight text-red-600 dark:text-red-400">Danger Zone</CardTitle>
                <CardDescription>Irreversible account actions — proceed with caution</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <SettingsRow icon={Download} iconBg="bg-blue-500/10" iconColor="text-blue-500" label="Download My Data" description="Get a copy of your personal data">
              <Button variant="outline" size="sm" className="rounded-xl border-white/30 dark:border-white/10 gap-1.5">
                <Download className="h-3.5 w-3.5" /> Download
              </Button>
            </SettingsRow>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-red-500/[0.03] border border-red-500/20 hover:bg-red-500/[0.06] transition-all group">
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div className="p-2.5 rounded-xl bg-red-500/10 flex-shrink-0">
                  <Trash2 className="h-4 w-4 text-red-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-red-600 dark:text-red-400">Delete Account</p>
                  <p className="text-xs text-muted-foreground/70">Permanently delete your account and all associated data. This action cannot be undone.</p>
                </div>
              </div>
              <Button variant="destructive" size="sm" className="rounded-xl flex-shrink-0 ml-3 shadow-lg shadow-red-500/20">
                <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
