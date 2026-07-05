import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mic,
  StopCircle,
  ChevronDown,
  ChevronUp,
  Clock,
  Settings,
  Volume2,
  Bot,
  MessageCircle,
  Sparkles,
  Globe,
  Moon,
  Sun,
  Headphones,
  Command,
  History,
  ChevronRight,
  ArrowRight,
  Circle,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const commandSuggestions = [
  { id: '1', label: 'Find nearest hospital', icon: '🏥' },
  { id: '2', label: 'Book ambulance', icon: '🚑' },
  { id: '3', label: 'Call emergency contact', icon: '📞' },
  { id: '4', label: 'Navigate to hospital', icon: '🗺️' },
  { id: '5', label: 'Send SOS', icon: '🆘' },
  { id: '6', label: 'Check bed availability', icon: '🛏️' },
]

const commandHistory = [
  { id: 'h1', command: 'Find nearest hospital', timestamp: '2026-06-05T10:30:00Z', response: 'Found 3 hospitals within 5 km. Lilavati Hospital is the closest at 2.3 km.' },
  { id: 'h2', command: 'Book ambulance', timestamp: '2026-06-05T09:15:00Z', response: 'Ambulance requested. Driver Suresh Patil assigned. ETA: 8 minutes.' },
  { id: 'h3', command: 'Check bed availability', timestamp: '2026-06-04T16:45:00Z', response: '42 beds available at Lilavati Hospital. 18 ICU beds free.' },
  { id: 'h4', command: 'Call emergency contact', timestamp: '2026-06-04T14:20:00Z', response: 'Calling Priya Sharma (Wife) at +91 98765 43210.' },
  { id: 'h5', command: 'Send SOS', timestamp: '2026-06-03T11:00:00Z', response: 'SOS alert sent. Emergency services notified.' },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 260, damping: 24 } },
}

function VoiceWave({ isActive }: { isActive: boolean }) {
  const bars = [
    { h: [12, 36, 12], d: 0.5 },
    { h: [20, 52, 20], d: 0.6 },
    { h: [28, 64, 28], d: 0.7 },
    { h: [36, 72, 36], d: 0.8 },
    { h: [44, 80, 44], d: 0.9 },
    { h: [36, 72, 36], d: 0.8 },
    { h: [28, 64, 28], d: 0.7 },
    { h: [20, 52, 20], d: 0.6 },
    { h: [12, 36, 12], d: 0.5 },
  ]

  return (
    <div className="flex items-end justify-center gap-1 h-24">
      {bars.map((config, i) => (
        <motion.div
          key={i}
          animate={
            isActive
              ? { height: config.h, transition: { duration: config.d, repeat: Infinity, ease: 'easeInOut', delay: i * 0.06 } }
              : { height: 4 }
          }
          className="w-2 rounded-full bg-gradient-to-t from-blue-500/60 via-blue-500 to-emerald-500 shadow-lg shadow-blue-500/20"
        />
      ))}
    </div>
  )
}

function TypingText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayed, setDisplayed] = useState('')
  const indexRef = useRef(0)

  useEffect(() => {
    indexRef.current = 0
    setDisplayed('')
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1))
        indexRef.current++
      } else {
        clearInterval(interval)
        onComplete?.()
      }
    }, 22)
    return () => clearInterval(interval)
  }, [text, onComplete])

  return (
    <span>
      {displayed}
      {displayed.length < text.length && (
        <span className="inline-block w-0.5 h-4 bg-blue-500 ml-0.5 animate-pulse rounded-full" />
      )}
    </span>
  )
}

export default function VoiceAssistant() {
  const [isListening, setIsListening] = useState(false)
  const [transcription, setTranscription] = useState('')
  const [showResponse, setShowResponse] = useState(false)
  const [activeCommand, setActiveCommand] = useState('')
  const [responseText, setResponseText] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [showFullHistory, setShowFullHistory] = useState(false)
  const [voiceActivation, setVoiceActivation] = useState(false)
  const [language, setLanguage] = useState('en')
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [])

  function startListening() {
    setIsListening(true)
    setShowResponse(false)
    setActiveCommand('')
    setResponseText('')

    const phrases = ['I need...', 'I need an...', 'I need an ambulance...', 'I need an ambulance immediately...']
    let i = 0
    intervalRef.current = setInterval(() => {
      if (i < phrases.length) {
        setTranscription(phrases[i]); i++
      } else {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setActiveCommand('Book ambulance')
        setTranscription('Book ambulance')
        setTimeout(() => {
          setResponseText('Ambulance requested. Driver Suresh Patil assigned to your location. ETA: 8 minutes. Please stay calm and keep the patient comfortable.')
          setShowResponse(true)
        }, 500)
      }
    }, 800)
  }

  function stopListening() {
    setIsListening(false)
    if (intervalRef.current) clearInterval(intervalRef.current)
  }

  function handleCommandClick(command: string) {
    setActiveCommand(command)
    setTranscription(command)
    setShowResponse(false)

    const responses: Record<string, string> = {
      'Find nearest hospital': 'Found 3 hospitals within 5 km of your location. Lilavati Hospital is the closest at 2.3 km with 42 available beds.',
      'Book ambulance': 'Ambulance requested. Driver Suresh Patil assigned to your location. ETA: 8 minutes. Please stay calm.',
      'Call emergency contact': 'Calling Priya Sharma (Wife) at +91 98765 43210.',
      'Navigate to hospital': 'Opening Google Maps. Navigating to Lilavati Hospital, Bandra West. ETA: 12 minutes.',
      'Send SOS': 'SOS alert activated. Emergency services and your contacts are being notified.',
      'Check bed availability': '42 beds available at nearby hospitals. Lilavati: 18, Kokilaben: 12, Nanavati: 8.',
    }

    setTimeout(() => {
      setResponseText(responses[command] || 'Processing your request...')
      setShowResponse(true)
    }, 800)
  }

  return (
    <div className="space-y-8 pb-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Voice Assistant</h1>
          <p className="text-muted-foreground text-sm mt-1">AI-powered voice commands for emergency assistance</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowSettings(!showSettings)}
          className={cn(
            'relative rounded-2xl p-3 transition-all duration-300 border',
            showSettings
              ? 'bg-blue-500/10 border-blue-500/20 text-blue-500 shadow-lg shadow-blue-500/10'
              : 'bg-white/40 dark:bg-white/[0.03] border-white/20 dark:border-white/10 text-muted-foreground hover:bg-white/60 dark:hover:bg-white/[0.06] hover:border-blue-500/30'
          )}
        >
          <Settings className="h-5 w-5" />
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl">
              <CardHeader className="bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
                <CardTitle className="text-base flex items-center gap-2">
                  <Headphones className="h-4 w-4 text-blue-500" />
                  Voice Settings
                </CardTitle>
                <CardDescription>Configure your voice assistant preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-white/30 dark:bg-white/[0.02] border border-white/20 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-2 shadow-lg">
                      <Volume2 className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm font-medium">Voice Activation</span>
                  </div>
                  <button
                    onClick={() => setVoiceActivation(!voiceActivation)}
                    className={cn(
                      'relative h-7 w-12 rounded-full transition-all duration-300',
                      voiceActivation ? 'bg-gradient-to-r from-blue-500 to-emerald-500 shadow-lg shadow-blue-500/20' : 'bg-white/20'
                    )}
                  >
                    <motion.div
                      animate={{ x: voiceActivation ? 20 : 2 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-1 h-5 w-5 rounded-full bg-white shadow-lg"
                    />
                  </button>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5 ml-1">
                    <Globe className="h-3 w-3" /> Language
                  </label>
                  <div className="flex gap-2">
                    {[
                      { value: 'en', label: 'English' },
                      { value: 'hi', label: 'हिन्दी' },
                      { value: 'mr', label: 'मराठी' },
                      { value: 'gu', label: 'ગુજરાતી' },
                    ].map((lang) => (
                      <button
                        key={lang.value}
                        onClick={() => setLanguage(lang.value)}
                        className={cn(
                          'flex-1 rounded-xl py-2.5 text-sm font-medium transition-all border',
                          language === lang.value
                            ? 'bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400 shadow-lg shadow-blue-500/10'
                            : 'bg-white/30 dark:bg-white/[0.02] border-white/20 dark:border-white/10 text-muted-foreground hover:bg-white/50 dark:hover:bg-white/[0.04]'
                        )}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5 ml-1">
                    <Sun className="h-3 w-3" /> Voice Type
                  </label>
                  <div className="flex gap-2">
                    {[
                      { value: 'female', label: 'Female' },
                      { value: 'male', label: 'Male' },
                    ].map((vt) => (
                      <button
                        key={vt.value}
                        onClick={() => {}}
                        className={cn(
                          'flex-1 rounded-xl py-2.5 text-sm font-medium transition-all border',
                          vt.value === 'female'
                            ? 'bg-gradient-to-r from-pink-500/10 to-purple-500/10 border-pink-500/20 text-pink-600 dark:text-pink-400 shadow-lg shadow-pink-500/10'
                            : 'bg-white/30 dark:bg-white/[0.02] border-white/20 dark:border-white/10 text-muted-foreground hover:bg-white/50 dark:hover:bg-white/[0.04]'
                        )}
                      >
                        {vt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={staggerContainer} initial="hidden" animate="show" className="flex flex-col items-center py-6">
        <motion.div variants={staggerItem} className="relative">
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.88 }}
            onClick={isListening ? stopListening : startListening}
            className={cn(
              'relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full transition-all duration-500',
              isListening
                ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-2xl shadow-red-500/50'
                : 'bg-gradient-to-br from-blue-500 via-blue-500 to-emerald-500 text-white shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/40'
            )}
          >
            {isListening && (
              <>
                <motion.span
                  className="absolute inset-0 rounded-full bg-red-500/30"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' as const }}
                />
                <motion.span
                  className="absolute inset-4 rounded-full bg-red-500/20"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' as const, delay: 0.5 }}
                />
                <motion.span
                  className="absolute inset-8 rounded-full bg-red-500/10"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' as const, delay: 1 }}
                />
              </>
            )}
            {isListening ? (
              <StopCircle className="h-12 w-12" />
            ) : (
              <Mic className="h-12 w-12" />
            )}
          </motion.button>
          <motion.p
            initial={{ opacity: 0.6 }}
            animate={{ opacity: isListening ? [0.6, 1, 0.6] : 0.6 }}
            transition={{ duration: 2, repeat: isListening ? Infinity : 0 }}
            className="mt-6 text-sm font-bold text-center text-muted-foreground tracking-wide"
          >
            {isListening ? 'Listening... Tap to stop' : 'Tap to speak'}
          </motion.p>
        </motion.div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <VoiceWave isActive={isListening} />
      </motion.div>

      <AnimatePresence>
        {transcription && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 px-5 py-3 backdrop-blur-xl shadow-lg">
              <MessageCircle className="h-4 w-4 text-blue-500 shrink-0" />
              <p className="text-sm text-muted-foreground italic font-medium">
                &ldquo;{transcription}&rdquo;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResponse && responseText && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
          >
            <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-emerald-500/5 backdrop-blur-xl overflow-hidden">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 p-2.5 shadow-lg shadow-blue-500/20">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-sm">AI Response</CardTitle>
                    <CardDescription>Based on your voice command</CardDescription>
                  </div>
                  <Badge variant="premium" size="sm" className="ml-auto gap-1">
                    <Sparkles className="h-3 w-3" /> AI
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-2xl bg-white/40 dark:bg-white/[0.03] border border-white/20 dark:border-white/10 p-5 backdrop-blur-xl">
                  <p className="text-sm leading-relaxed">
                    <TypingText text={responseText} />
                  </p>
                </div>
                {activeCommand && (
                  <div className="mt-4 flex items-center gap-2">
                    <Badge variant="info" size="sm" className="gap-1.5">
                      <Command className="h-3 w-3" />
                      {activeCommand}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">via voice command</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-500/5 to-emerald-500/5">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500 p-1.5 shadow-lg">
                <Command className="h-3.5 w-3.5 text-white" />
              </div>
              Quick Commands
            </CardTitle>
            <CardDescription>Tap a command or say it aloud</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2.5">
              {commandSuggestions.map((cmd) => (
                <motion.button
                  key={cmd.id}
                  variants={staggerItem}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleCommandClick(cmd.label)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all',
                    activeCommand === cmd.label
                      ? 'bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border-blue-500/20 text-blue-600 dark:text-blue-400 shadow-lg shadow-blue-500/10'
                      : 'bg-white/40 dark:bg-white/[0.03] border-white/20 dark:border-white/10 text-muted-foreground hover:bg-white/60 dark:hover:bg-white/[0.06] hover:border-blue-500/30 hover:text-foreground'
                  )}
                >
                  <span className="text-lg">{cmd.icon}</span>
                  <span>{cmd.label}</span>
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        <Card className="border-white/20 dark:border-white/10 backdrop-blur-xl overflow-hidden">
          <button onClick={() => setShowFullHistory(!showFullHistory)} className="w-full">
            <CardHeader className="flex flex-row items-center justify-between hover:bg-white/20 dark:hover:bg-white/[0.02] transition-colors rounded-2xl">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 p-1.5 shadow-lg">
                  <History className="h-3.5 w-3.5 text-white" />
                </div>
                <CardTitle className="text-base">Command History</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" size="sm">{commandHistory.length} commands</Badge>
                <ChevronDown className={cn('h-4 w-4 text-muted-foreground transition-transform duration-300', showFullHistory && 'rotate-180')} />
              </div>
            </CardHeader>
          </button>
          <AnimatePresence>
            {showFullHistory && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <CardContent className="pt-0 space-y-3">
                  {commandHistory.map((item) => (
                    <div key={item.id} className="group rounded-2xl border border-white/20 dark:border-white/10 bg-white/30 dark:bg-white/[0.02] p-4 hover:bg-white/50 dark:hover:bg-white/[0.04] transition-all hover:shadow-md">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <div className="rounded-xl bg-gradient-to-br from-blue-500/20 to-emerald-500/10 p-2 mt-0.5 group-hover:scale-110 transition-transform shrink-0">
                            <Command className="h-3.5 w-3.5 text-blue-500" />
                          </div>
                          <div className="space-y-1.5 min-w-0">
                            <p className="text-sm font-bold">{item.command}</p>
                            <p className="text-xs text-muted-foreground leading-relaxed">{item.response}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <Badge variant="secondary" size="sm" className="text-[10px]">
                            {new Date(item.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })}
                          </Badge>
                          <Badge variant="premium" size="sm" className="text-[10px] gap-1">
                            <CheckCircle2 className="h-2.5 w-2.5" /> Success
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>
    </div>
  )
}

function CheckCircle2(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
