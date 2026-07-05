import { Link } from 'react-router-dom'
import {
  Menu,
  Search,
  Sun,
  Moon,
  Bell,
  User,
  Settings,
  LogOut,
  ChevronDown,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/AuthContext'
import { useThemeStore } from '@/hooks/useTheme'
import { useCommand } from '@/components/ui/command'

interface HeaderProps {
  onMobileMenuOpen: () => void
}

export function Header({ onMobileMenuOpen }: HeaderProps) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useThemeStore()
  const { setOpen: setCommandOpen } = useCommand()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-xl px-4 lg:px-6">
      <button
        onClick={onMobileMenuOpen}
        className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex-1" />

      <button
        onClick={() => setCommandOpen(true)}
        className="hidden sm:inline-flex items-center gap-2 rounded-lg border bg-muted/50 px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted transition-colors"
      >
        <Search className="h-4 w-4" />
        <span>Search...</span>
        <kbd className="ml-auto hidden md:inline-flex items-center gap-1 rounded border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          <span>⌘</span>K
        </kbd>
      </button>

      <button
        onClick={() => setCommandOpen(true)}
        className="sm:hidden rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors"
        aria-label="Search"
      >
        <Search className="h-5 w-5" />
      </button>

      <button
        onClick={toggleTheme}
        className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </button>

      <DropdownMenu
        trigger={
          <button className="relative rounded-lg p-1.5 text-muted-foreground hover:bg-muted transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
              3
            </span>
          </button>
        }
      >
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="flex-col items-start gap-1">
          <p className="text-sm font-medium">New emergency request</p>
          <p className="text-xs text-muted-foreground">2 minutes ago</p>
        </DropdownMenuItem>
        <DropdownMenuItem className="flex-col items-start gap-1">
          <p className="text-sm font-medium">Bed available at Lilavati Hospital</p>
          <p className="text-xs text-muted-foreground">15 minutes ago</p>
        </DropdownMenuItem>
        <DropdownMenuItem className="flex-col items-start gap-1">
          <p className="text-sm font-medium">Ambulance assigned</p>
          <p className="text-xs text-muted-foreground">1 hour ago</p>
        </DropdownMenuItem>
      </DropdownMenu>

      <DropdownMenu
        trigger={
          <button className="flex items-center gap-2 rounded-lg p-1 pr-2 hover:bg-muted transition-colors">
            <Avatar className="h-7 w-7">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="text-xs">
                {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
              </AvatarFallback>
            </Avatar>
            <span className="hidden md:block text-sm font-medium">{user?.name || 'User'}</span>
            <ChevronDown className="hidden md:block h-3.5 w-3.5 text-muted-foreground" />
          </button>
        }
        align="end"
      >
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <Link to="/profile">
          <DropdownMenuItem>
            <User className="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>
        </Link>
        <Link to="/settings">
          <DropdownMenuItem>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </DropdownMenuItem>
      </DropdownMenu>
    </header>
  )
}
