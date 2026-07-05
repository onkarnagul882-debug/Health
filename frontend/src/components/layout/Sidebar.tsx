import { type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Hospital,
  Stethoscope,
  Ambulance,
  AlertTriangle,
  Brain,
  ClipboardList,
  Settings,
  Users,
  Activity,
  FileText,
  BarChart3,
  ChevronLeft,
  X,
  LogOut,
  HeartPulse,
  Mic,
  User,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/context/AuthContext'

interface NavItem {
  label: string
  icon: ReactNode
  path: string
  badge?: number
}

const patientNav: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, path: '/dashboard' },
  { label: 'Nearby Hospitals', icon: <Hospital className="h-4 w-4" />, path: '/nearby-hospitals' },
  { label: 'Emergency', icon: <AlertTriangle className="h-4 w-4" />, path: '/emergency' },
  { label: 'AI Recommendation', icon: <Brain className="h-4 w-4" />, path: '/ai-recommendation' },
  { label: 'Ambulance', icon: <Ambulance className="h-4 w-4" />, path: '/ambulance' },
  { label: 'My Requests', icon: <ClipboardList className="h-4 w-4" />, path: '/my-requests' },
  { label: 'SOS', icon: <HeartPulse className="h-4 w-4" />, path: '/sos' },
  { label: 'Voice Assistant', icon: <Mic className="h-4 w-4" />, path: '/voice-assistant' },
  { label: 'Profile', icon: <User className="h-4 w-4" />, path: '/profile' },
  { label: 'Settings', icon: <Settings className="h-4 w-4" />, path: '/settings' },
]

const hospitalNav: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, path: '/hospital/dashboard' },
  { label: 'Beds', icon: <Activity className="h-4 w-4" />, path: '/hospital/beds' },
  { label: 'Doctors', icon: <Stethoscope className="h-4 w-4" />, path: '/hospital/doctors' },
  { label: 'Emergency Requests', icon: <AlertTriangle className="h-4 w-4" />, path: '/hospital/emergency-requests' },
  { label: 'Ambulances', icon: <Ambulance className="h-4 w-4" />, path: '/hospital/ambulances' },
  { label: 'Reports', icon: <FileText className="h-4 w-4" />, path: '/hospital/reports' },
  { label: 'Settings', icon: <Settings className="h-4 w-4" />, path: '/hospital/settings' },
]

const ambulanceNav: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, path: '/ambulance/dashboard' },
  { label: 'Requests', icon: <ClipboardList className="h-4 w-4" />, path: '/ambulance/requests' },
]

const adminNav: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, path: '/admin/dashboard' },
  { label: 'Users', icon: <Users className="h-4 w-4" />, path: '/admin/users' },
  { label: 'Hospitals', icon: <Hospital className="h-4 w-4" />, path: '/admin/hospitals' },
  { label: 'Doctors', icon: <Stethoscope className="h-4 w-4" />, path: '/admin/doctors' },
  { label: 'Beds', icon: <Activity className="h-4 w-4" />, path: '/admin/beds' },
  { label: 'Ambulances', icon: <Ambulance className="h-4 w-4" />, path: '/admin/ambulances' },
  { label: 'Emergency Requests', icon: <AlertTriangle className="h-4 w-4" />, path: '/admin/emergency-requests' },
  { label: 'Analytics', icon: <BarChart3 className="h-4 w-4" />, path: '/admin/analytics' },
  { label: 'Reports', icon: <FileText className="h-4 w-4" />, path: '/admin/reports' },
  { label: 'Settings', icon: <Settings className="h-4 w-4" />, path: '/admin/settings' },
]

function getNavItems(role?: string): NavItem[] {
  switch (role) {
    case 'hospital': return hospitalNav
    case 'ambulance': return ambulanceNav
    case 'admin': return adminNav
    default: return patientNav
  }
}

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
  mobileOpen: boolean
  onMobileClose: () => void
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation()
  const { user, logout } = useAuth()
  const navItems = getNavItems(user?.role)

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="font-bold text-lg">HealthCare</span>
          </Link>
        )}
        {collapsed && (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground mx-auto">
            <HeartPulse className="h-5 w-5" />
          </div>
        )}
        <button
          onClick={collapsed ? onToggle : onMobileClose}
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <Separator />

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onMobileClose}
              className={cn(
                'relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-lg bg-primary/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.icon}</span>
              {!collapsed && (
                <span className="relative z-10 flex-1">{item.label}</span>
              )}
              {!collapsed && item.badge && (
                <Badge variant="destructive" className="ml-auto h-5 px-1.5 text-xs">
                  {item.badge}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      <Separator />

      <div className="p-3">
        <div className={cn(
          'flex items-center gap-3 rounded-lg p-3',
          collapsed && 'justify-center'
        )}>
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback className="text-xs">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name || 'User'}</p>
              <Badge variant="secondary" className="capitalize text-[10px] px-1.5 py-0">
                {user?.role || 'patient'}
              </Badge>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={logout}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <button
        onClick={onToggle}
        className="hidden lg:flex items-center justify-center p-3 text-muted-foreground hover:text-foreground transition-colors"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <ChevronLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />
      </button>
    </div>
  )

  return (
    <>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-full border-r bg-card/80 backdrop-blur-xl transition-all duration-300 hidden lg:block',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 lg:hidden"
            onClick={onMobileClose}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-64 border-r bg-card"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
