import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Droplets,
  AlertTriangle,
  Heart,
  Shield,
  ShieldCheck,
  Edit3,
  Save,
  X,
  Plus,
  Lock,
  Trash2,
  Camera,
  Stethoscope,
  Activity,
  BadgeCheck,
  Home,
  Pencil,
  UserPlus,
  Ban,
  Sparkles,
  Clock,
  ChevronRight,
  Frown,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { formatDate } from '@/lib/utils'
import { useAuthStore } from '@/hooks/useAuth'
import { users } from '@/data/mockData'
import type { BloodGroup, Gender } from '@/types'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const } },
}

const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
const genders: { value: Gender; label: string }[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
]

const mockAllergies = ['Pollen', 'Penicillin', 'Dust Mites', 'Shellfish']
const mockChronicConditions = ['Asthma (Mild)', 'Seasonal Allergies']
const mockEmergencyContacts = [
  { name: 'Priya Sharma', relationship: 'Spouse', phone: '9876543211' },
  { name: 'Amit Sharma', relationship: 'Brother', phone: '9876543212' },
]

function EditableField({ label, value, isEditing, onChange, type = 'text', children }: {
  label: string; value?: string; isEditing: boolean; onChange?: (v: string) => void; type?: string; children?: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground/70">{label}</Label>
      {isEditing && onChange ? (
        <Input
          type={type}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10"
        />
      ) : (
        children || <p className="text-sm font-medium">{value || 'Not set'}</p>
      )}
    </div>
  )
}

export default function Profile() {
  const user = useAuthStore((s) => s.user) || users[0]
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    gender: user.gender || 'male' as Gender,
    dateOfBirth: user.dateOfBirth || '',
    bloodGroup: user.bloodGroup || 'O+',
    address: {
      street: user.address?.street || '',
      city: user.address?.city || '',
      state: user.address?.state || '',
      zipCode: user.address?.zipCode || '',
      country: user.address?.country || '',
    },
  })

  const handleSave = () => setIsEditing(false)
  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      gender: user.gender || 'male',
      dateOfBirth: user.dateOfBirth || '',
      bloodGroup: user.bloodGroup || 'O+',
      address: {
        street: user.address?.street || '',
        city: user.address?.city || '',
        state: user.address?.state || '',
        zipCode: user.address?.zipCode || '',
        country: user.address?.country || '',
      },
    })
    setIsEditing(false)
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 pb-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">My Profile</h1>
          <p className="text-muted-foreground/70 text-sm mt-1.5">Manage your personal information and medical details</p>
        </div>
        {!isEditing ? (
          <Button
            variant="outline"
            onClick={() => setIsEditing(true)}
            className="rounded-2xl border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl gap-2"
          >
            <Pencil className="h-4 w-4" /> Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" onClick={handleCancel} className="rounded-xl gap-1.5">
              <X className="h-4 w-4" /> Cancel
            </Button>
            <Button onClick={handleSave} variant="gradient" className="rounded-xl gap-1.5 shadow-lg">
              <Save className="h-4 w-4" /> Save Changes
            </Button>
          </div>
        )}
      </motion.div>

      {/* Profile Card */}
      <motion.div variants={itemVariants}>
        <Card className="overflow-hidden border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl shadow-xl">
          <div className="h-36 bg-gradient-to-r from-[#2563EB]/20 via-purple-500/20 to-[#10B981]/20" />
          <CardContent className="relative -mt-20 p-6 lg:p-8">
            <div className="flex flex-col lg:flex-row items-center lg:items-end gap-5 lg:gap-8">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-br from-[#2563EB] to-[#10B981] rounded-full opacity-50 blur-lg group-hover:opacity-80 transition-opacity" />
                <Avatar className="h-32 w-32 ring-4 ring-background shadow-2xl">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-[#2563EB] to-[#10B981] text-white font-bold">
                    {user.name.split(' ').map((n) => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
                    <Camera className="h-7 w-7 text-white" />
                  </div>
                )}
              </div>
              <div className="text-center lg:text-left flex-1">
                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">{user.name}</h2>
                  <BadgeCheck className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-muted-foreground/70 text-sm capitalize">Patient</p>
                <div className="flex items-center justify-center lg:justify-start gap-3 mt-2 text-xs text-muted-foreground/70 flex-wrap">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10">
                    <Clock className="h-3 w-3 text-blue-500" />
                    Member since {formatDate(user.createdAt)}
                  </span>
                  <Badge variant="success" size="sm" className="flex items-center gap-1">
                    <Shield className="h-2.5 w-2.5" /> Verified
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="default" size="lg" className="bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-600 dark:text-red-400 border-red-500/30 shadow-lg px-4 py-1.5">
                  <Droplets className="h-3.5 w-3.5 mr-1.5" />
                  {user.bloodGroup || 'N/A'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-500/10">
                  <User className="h-4 w-4 text-blue-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Personal Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <EditableField label="Full Name" value={formData.name} isEditing={isEditing} onChange={(v) => setFormData({ ...formData, name: v })} />
                <EditableField label="Email" value={formData.email} isEditing={isEditing} type="email" onChange={(v) => setFormData({ ...formData, email: v })}>
                  <p className="text-sm font-medium flex items-center gap-1.5">
                    <Mail className="h-3 w-3 text-muted-foreground/60" />
                    {user.email}
                  </p>
                </EditableField>
                <EditableField label="Phone" value={formData.phone} isEditing={isEditing} onChange={(v) => setFormData({ ...formData, phone: v })}>
                  <p className="text-sm font-medium flex items-center gap-1.5">
                    <Phone className="h-3 w-3 text-muted-foreground/60" />
                    {user.phone}
                  </p>
                </EditableField>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground/70">Gender</Label>
                  {isEditing ? (
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                      className="w-full h-11 rounded-xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                    >
                      {genders.map((g) => (
                        <option key={g.value} value={g.value}>{g.label}</option>
                      ))}
                    </select>
                  ) : (
                    <p className="text-sm font-medium capitalize">{user.gender || 'Not set'}</p>
                  )}
                </div>
                <EditableField label="Date of Birth" value={formData.dateOfBirth} isEditing={isEditing} type="date" onChange={(v) => setFormData({ ...formData, dateOfBirth: v })}>
                  <p className="text-sm font-medium">{user.dateOfBirth ? formatDate(user.dateOfBirth) : 'Not set'}</p>
                </EditableField>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground/70">Blood Group</Label>
                  {isEditing ? (
                    <select
                      value={formData.bloodGroup}
                      onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value as BloodGroup })}
                      className="w-full h-11 rounded-xl border border-white/30 dark:border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl px-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
                    >
                      {bloodGroups.map((bg) => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  ) : (
                    <Badge variant="default" className="bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-600 dark:text-red-400 border-red-500/30 mt-0.5">
                      <Droplets className="h-3 w-3 mr-1" />
                      {user.bloodGroup || 'Not set'}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Emergency Contacts */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-red-500/10">
                    <Phone className="h-4 w-4 text-red-500" />
                  </div>
                  <CardTitle className="text-lg tracking-tight">Emergency Contacts</CardTitle>
                </div>
                {isEditing && (
                  <Button variant="outline" size="sm" className="rounded-xl border-white/30 dark:border-white/10 gap-1.5">
                    <UserPlus className="h-3.5 w-3.5" /> Add
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockEmergencyContacts.map((contact, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:border-red-500/20 hover:bg-red-500/[0.02] transition-all duration-300"
                >
                  <Avatar className="h-11 w-11 ring-2 ring-red-500/10 group-hover:ring-red-500/30 transition-all">
                    <AvatarFallback className="bg-gradient-to-br from-red-500/20 to-orange-500/20 text-red-600 dark:text-red-400 text-xs font-bold">
                      {contact.name.split(' ').map((n) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{contact.name}</p>
                    <p className="text-xs text-muted-foreground/70">{contact.relationship} • {contact.phone}</p>
                  </div>
                  {isEditing && (
                    <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                  {!isEditing && (
                    <a href={`tel:${contact.phone}`}>
                      <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-all">
                        <Phone className="h-4 w-4 text-red-500" />
                      </Button>
                    </a>
                  )}
                </motion.div>
              ))}
              <div className="pt-2">
                <Link to="/settings" className="text-xs text-primary hover:underline flex items-center gap-1">
                  Manage all contacts <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medical Information */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10">
                  <Heart className="h-4 w-4 text-emerald-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Medical Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <p className="text-sm font-semibold mb-2.5 flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                  Allergies
                </p>
                <div className="flex flex-wrap gap-2">
                  {mockAllergies.map((a) => (
                    <Badge key={a} variant="warning" size="md" className="shadow-sm">
                      {a}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator className="bg-white/10 dark:bg-white/[0.05]" />
              <div>
                <p className="text-sm font-semibold mb-2.5 flex items-center gap-2">
                  <Activity className="h-3.5 w-3.5 text-blue-500" />
                  Chronic Conditions
                </p>
                <div className="space-y-2">
                  {mockChronicConditions.map((c) => (
                    <div key={c} className="flex items-center gap-2.5 text-sm text-muted-foreground/80 p-2.5 rounded-lg bg-muted/20">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Address */}
        <motion.div variants={itemVariants}>
          <Card className="h-full border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-purple-500/10">
                  <MapPin className="h-4 w-4 text-purple-500" />
                </div>
                <CardTitle className="text-lg tracking-tight">Address</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-muted-foreground/70">Street</Label>
                    <Input
                      value={formData.address.street}
                      onChange={(e) => setFormData({ ...formData, address: { ...formData.address, street: e.target.value } })}
                      className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs text-muted-foreground/70">City</Label>
                      <Input
                        value={formData.address.city}
                        onChange={(e) => setFormData({ ...formData, address: { ...formData.address, city: e.target.value } })}
                        className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground/70">State</Label>
                      <Input
                        value={formData.address.state}
                        onChange={(e) => setFormData({ ...formData, address: { ...formData.address, state: e.target.value } })}
                        className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground/70">ZIP Code</Label>
                      <Input
                        value={formData.address.zipCode}
                        onChange={(e) => setFormData({ ...formData, address: { ...formData.address, zipCode: e.target.value } })}
                        className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground/70">Country</Label>
                      <Input
                        value={formData.address.country}
                        onChange={(e) => setFormData({ ...formData, address: { ...formData.address, country: e.target.value } })}
                        className="mt-0.5 bg-white/40 dark:bg-white/[0.03] border-white/30 dark:border-white/10"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold">{formData.address.street}</p>
                  <p className="text-sm text-muted-foreground/80 mt-0.5">
                    {formData.address.city}, {formData.address.state} {formData.address.zipCode}
                  </p>
                  <p className="text-sm text-muted-foreground/70">{formData.address.country}</p>
                  {/* Mini map */}
                  <div className="relative h-[140px] mt-5 rounded-2xl overflow-hidden bg-gradient-to-br from-sky-900/90 to-indigo-900/90 border border-white/10 shadow-lg">
                    <div
                      className="absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage: `
                          linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
                        `,
                        backgroundSize: '25px 25px',
                      }}
                    />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="relative">
                        <div className="absolute -inset-3 bg-purple-500/20 rounded-full animate-ping" />
                        <div className="relative bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl p-2 border-2 border-white shadow-xl">
                          <Home className="h-4 w-4 text-white" />
                        </div>
                      </div>
                    </motion.div>
                    <div className="absolute bottom-3 left-3 bg-background/80 backdrop-blur-xl rounded-xl px-3 py-1.5 text-[10px] font-medium border border-white/20 shadow-lg">
                      <MapPin className="h-3 w-3 inline mr-1 text-purple-500" />
                      {formData.address.city}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Account Settings */}
      <motion.div variants={itemVariants}>
        <Card className="border-white/20 dark:border-white/5 bg-white/40 dark:bg-white/[0.02] backdrop-blur-xl">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500/10">
                <Shield className="h-4 w-4 text-amber-500" />
              </div>
              <CardTitle className="text-lg tracking-tight">Account Settings</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/30 dark:bg-white/[0.03] border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-white/[0.05] transition-all">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-blue-500/10">
                  <Lock className="h-4 w-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Change Password</p>
                  <p className="text-xs text-muted-foreground/70">Update your account password</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-xl border-white/30 dark:border-white/10">Update</Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-red-500/[0.03] border border-red-500/20 hover:bg-red-500/[0.05] transition-all">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-red-500/10">
                  <Trash2 className="h-4 w-4 text-red-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-red-600 dark:text-red-400">Delete Account</p>
                  <p className="text-xs text-muted-foreground/70">Permanently delete your account and all data</p>
                </div>
              </div>
              <Button variant="destructive" size="sm" className="rounded-xl">Delete</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}



