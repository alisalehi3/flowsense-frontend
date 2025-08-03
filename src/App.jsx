import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Activity, Zap, Users, BookOpen, Settings, Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar.jsx'
import Dashboard from './components/Dashboard.jsx'
import SessionMonitor from './components/SessionMonitor.jsx'
import NarrativeViewer from './components/NarrativeViewer.jsx'
import CognitiveGraph from './components/CognitiveGraph.jsx'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'
import './App.css'

function App() {
  const { t } = useTranslation()
  const [darkMode, setDarkMode] = useState(false)
  const [currentView, setCurrentView] = useState('dashboard')
  const [systemStatus, setSystemStatus] = useState(null)

  useEffect(() => {
    // Apply dark mode class to document
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    // Check system status on load
    checkSystemStatus()
  }, [])

  const checkSystemStatus = async () => {
    try {
      const response = await fetch('/api/system-status')
      if (response.ok) {
        const status = await response.json()
        setSystemStatus(status)
      }
    } catch (error) {
      console.log('Backend not available, using demo mode')
      setSystemStatus({
        overall_status: 'demo',
        cognitive_engine: 'demo',
        narrative_engine: 'demo'
      })
    }
  }

  const navigation = [
    { id: 'dashboard', label: t('navigation.dashboard'), icon: Activity },
    { id: 'monitor', label: t('navigation.liveMonitor'), icon: Brain },
    { id: 'narratives', label: t('navigation.narratives'), icon: BookOpen },
    { id: 'graph', label: t('navigation.cognitiveGraph'), icon: Zap },
    { id: 'collective', label: t('navigation.collective'), icon: Users },
    { id: 'settings', label: t('navigation.settings'), icon: Settings }
  ]

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard systemStatus={systemStatus} />
      case 'monitor':
        return <SessionMonitor />
      case 'narratives':
        return <NarrativeViewer />
      case 'graph':
        return <CognitiveGraph />
      case 'collective':
        return <CollectiveView />
      case 'settings':
        return <SettingsView darkMode={darkMode} setDarkMode={setDarkMode} />
      default:
        return <Dashboard systemStatus={systemStatus} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <Brain className="h-8 w-8 text-primary" />
                <motion.div
                  className="absolute inset-0 bg-primary/20 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                  {t('app.title')}
                </h1>
                <p className="text-sm text-muted-foreground">{t('app.subtitle')}</p>
              </div>
            </motion.div>

            <div className="flex items-center space-x-4">
              {systemStatus && (
                <Badge 
                  variant={systemStatus.overall_status === 'healthy' ? 'default' : 'secondary'}
                  className="animate-pulse"
                >
                  {systemStatus.overall_status === 'healthy' ? t('app.live') : t('app.demoMode')}
                </Badge>
              )}
              
              <LanguageSwitcher />
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-full"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              <Avatar className="h-8 w-8">
                <AvatarImage src="/api/placeholder/32/32" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <motion.nav 
          className="w-64 border-r border-border/40 bg-card/50 backdrop-blur-sm min-h-[calc(100vh-80px)]"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-6">
            <div className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                      currentView === item.id
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </motion.nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderCurrentView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

// Placeholder components for different views
const CollectiveView = () => {
  const { t } = useTranslation()
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">{t('collective.title')}</h2>
        <Badge variant="outline">{t('collective.comingSoon')}</Badge>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t('collective.sharedPatterns')}</CardTitle>
          <CardDescription>
            {t('collective.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <Users className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p>{t('collective.comingSoon')}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const SettingsView = ({ darkMode, setDarkMode }) => {
  const { t } = useTranslation()
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">{t('settings.title')}</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>{t('settings.appearance')}</CardTitle>
          <CardDescription>{t('settings.customizeExperience')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">{t('settings.darkMode')}</p>
              <p className="text-sm text-muted-foreground">{t('settings.toggleTheme')}</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center space-x-2"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span>{darkMode ? t('settings.light') : t('settings.dark')}</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle>{t('settings.neuralInterface')}</CardTitle>
        <CardDescription>{t('settings.configureInterface')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t('settings.eegSamplingRate')}</label>
          <select className="w-full p-2 border rounded-md bg-background">
            <option>256 Hz</option>
            <option>512 Hz</option>
            <option>1024 Hz</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">{t('settings.fnirsSamplingRate')}</label>
          <select className="w-full p-2 border rounded-md bg-background">
            <option>10 Hz</option>
            <option>20 Hz</option>
            <option>50 Hz</option>
          </select>
        </div>
      </CardContent>
    </Card>
  </div>
  )
}

export default App

