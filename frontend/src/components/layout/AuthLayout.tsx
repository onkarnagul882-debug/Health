import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { HeartPulse } from 'lucide-react'
import { Link } from 'react-router-dom'

interface AuthLayoutProps {
  children: ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-primary via-primary/80 to-primary/60">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="relative flex flex-col justify-center px-12 text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="flex items-center gap-3 mb-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                <HeartPulse className="h-7 w-7" />
              </div>
              <span className="text-2xl font-bold">HealthCare</span>
            </Link>
            <h1 className="text-4xl font-bold leading-tight mb-4">
              Smart Emergency
              <br />
              Bed Availability
            </h1>
            <p className="text-lg opacity-80 max-w-md">
              AI-powered platform connecting patients, hospitals, and ambulances for
              real-time emergency bed management.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-4">
                <p className="text-3xl font-bold">500+</p>
                <p className="text-sm opacity-70">Hospitals</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-4">
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-sm opacity-70">Beds</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-4">
                <p className="text-3xl font-bold">1K+</p>
                <p className="text-sm opacity-70">Ambulances</p>
              </div>
              <div className="rounded-xl bg-white/10 backdrop-blur-sm p-4">
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-sm opacity-70">Lives Saved</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
