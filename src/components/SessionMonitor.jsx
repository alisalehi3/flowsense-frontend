import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Activity, Play, Pause, Square, Settings, Zap, Target, Waves } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const SessionMonitor = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [sessionTime, setSessionTime] = useState(0)
  const [currentSession, setCurrentSession] = useState(null)
  const [eegData, setEegData] = useState([])
  const [fnirsData, setFnirsData] = useState([])
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    pci: 0.0,
    attention: 0.0,
    stress: 0.0,
    creativity: 0.0
  })
  
  const intervalRef = useRef(null)
  const dataIntervalRef = useRef(null)

  // Simulate real-time data generation
  useEffect(() => {
    if (isRecording) {
      // Timer for session duration
      intervalRef.current = setInterval(() => {
        setSessionTime(prev => prev + 1)
      }, 1000)

      // Generate simulated neural data
      dataIntervalRef.current = setInterval(() => {
        generateSimulatedData()
      }, 100) // 10Hz update rate

      return () => {
        clearInterval(intervalRef.current)
        clearInterval(dataIntervalRef.current)
      }
    } else {
      clearInterval(intervalRef.current)
      clearInterval(dataIntervalRef.current)
    }
  }, [isRecording])

  const generateSimulatedData = () => {
    const timestamp = Date.now()
    
    // Simulate EEG data (8 channels)
    const newEegPoint = {
      timestamp,
      Fp1: Math.sin(timestamp / 1000) * 50 + Math.random() * 20 - 10,
      Fp2: Math.cos(timestamp / 1000) * 45 + Math.random() * 20 - 10,
      C3: Math.sin(timestamp / 800) * 60 + Math.random() * 25 - 12,
      C4: Math.cos(timestamp / 800) * 55 + Math.random() * 25 - 12,
      P7: Math.sin(timestamp / 1200) * 40 + Math.random() * 15 - 7,
      P8: Math.cos(timestamp / 1200) * 42 + Math.random() * 15 - 7,
      O1: Math.sin(timestamp / 1500) * 35 + Math.random() * 18 - 9,
      O2: Math.cos(timestamp / 1500) * 38 + Math.random() * 18 - 9
    }

    // Simulate fNIRS data (4 channels)
    const newFnirsPoint = {
      timestamp,
      Ch1_HbO: Math.abs(Math.sin(timestamp / 5000)) * 2 + Math.random() * 0.5,
      Ch1_HbR: Math.abs(Math.cos(timestamp / 5000)) * 1.5 + Math.random() * 0.3,
      Ch2_HbO: Math.abs(Math.sin(timestamp / 4500)) * 2.2 + Math.random() * 0.5,
      Ch2_HbR: Math.abs(Math.cos(timestamp / 4500)) * 1.3 + Math.random() * 0.3,
      Ch3_HbO: Math.abs(Math.sin(timestamp / 5500)) * 1.8 + Math.random() * 0.4,
      Ch3_HbR: Math.abs(Math.cos(timestamp / 5500)) * 1.6 + Math.random() * 0.3,
      Ch4_HbO: Math.abs(Math.sin(timestamp / 4800)) * 2.1 + Math.random() * 0.5,
      Ch4_HbR: Math.abs(Math.cos(timestamp / 4800)) * 1.4 + Math.random() * 0.3
    }

    // Update data arrays (keep last 100 points for visualization)
    setEegData(prev => [...prev.slice(-99), newEegPoint])
    setFnirsData(prev => [...prev.slice(-99), newFnirsPoint])

    // Update real-time metrics
    setRealTimeMetrics({
      pci: Math.max(0, Math.min(1, 0.5 + Math.sin(timestamp / 10000) * 0.3 + Math.random() * 0.1 - 0.05)),
      attention: Math.max(0, Math.min(1, 0.7 + Math.cos(timestamp / 8000) * 0.2 + Math.random() * 0.1 - 0.05)),
      stress: Math.max(0, Math.min(1, 0.3 + Math.sin(timestamp / 12000) * 0.2 + Math.random() * 0.1 - 0.05)),
      creativity: Math.max(0, Math.min(1, 0.6 + Math.cos(timestamp / 15000) * 0.25 + Math.random() * 0.1 - 0.05))
    })
  }

  const startSession = () => {
    setIsRecording(true)
    setSessionTime(0)
    setEegData([])
    setFnirsData([])
    setCurrentSession({
      id: Date.now(),
      name: `Session ${new Date().toLocaleTimeString()}`,
      type: 'motor_execution',
      startTime: new Date()
    })
  }

  const pauseSession = () => {
    setIsRecording(false)
  }

  const stopSession = () => {
    setIsRecording(false)
    setSessionTime(0)
    setCurrentSession(null)
    setEegData([])
    setFnirsData([])
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getMetricColor = (value) => {
    if (value >= 0.8) return 'text-green-500'
    if (value >= 0.6) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Live Neural Monitor</h2>
          <p className="text-muted-foreground">Real-time EEG and fNIRS monitoring</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Session Controls */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <span>Session Control</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                {!isRecording ? (
                  <Button onClick={startSession} className="flex items-center space-x-2">
                    <Play className="h-4 w-4" />
                    <span>Start Session</span>
                  </Button>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Button onClick={pauseSession} variant="outline" className="flex items-center space-x-2">
                      <Pause className="h-4 w-4" />
                      <span>Pause</span>
                    </Button>
                    <Button onClick={stopSession} variant="destructive" className="flex items-center space-x-2">
                      <Square className="h-4 w-4" />
                      <span>Stop</span>
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-2xl font-bold font-mono">{formatTime(sessionTime)}</p>
                  <p className="text-sm text-muted-foreground">Duration</p>
                </div>
                
                {isRecording && (
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">Recording</span>
                  </div>
                )}
              </div>
            </div>

            {currentSession && (
              <div className="text-right">
                <p className="font-medium">{currentSession.name}</p>
                <p className="text-sm text-muted-foreground">
                  Started: {currentSession.startTime.toLocaleTimeString()}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div
          animate={{ scale: isRecording ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 2, repeat: isRecording ? Infinity : 0 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Brain className="h-4 w-4 text-primary" />
                <span>PCI Score</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getMetricColor(realTimeMetrics.pci)}`}>
                {(realTimeMetrics.pci * 100).toFixed(1)}%
              </div>
              <Progress value={realTimeMetrics.pci * 100} className="h-2 mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          animate={{ scale: isRecording ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 2, repeat: isRecording ? Infinity : 0, delay: 0.5 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Target className="h-4 w-4 text-blue-500" />
                <span>Attention</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getMetricColor(realTimeMetrics.attention)}`}>
                {(realTimeMetrics.attention * 100).toFixed(1)}%
              </div>
              <Progress value={realTimeMetrics.attention * 100} className="h-2 mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          animate={{ scale: isRecording ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 2, repeat: isRecording ? Infinity : 0, delay: 1 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Zap className="h-4 w-4 text-red-500" />
                <span>Stress</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${realTimeMetrics.stress < 0.4 ? 'text-green-500' : realTimeMetrics.stress < 0.7 ? 'text-yellow-500' : 'text-red-500'}`}>
                {(realTimeMetrics.stress * 100).toFixed(1)}%
              </div>
              <Progress value={realTimeMetrics.stress * 100} className="h-2 mt-2" />
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          animate={{ scale: isRecording ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 2, repeat: isRecording ? Infinity : 0, delay: 1.5 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center space-x-2">
                <Activity className="h-4 w-4 text-purple-500" />
                <span>Creativity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getMetricColor(realTimeMetrics.creativity)}`}>
                {(realTimeMetrics.creativity * 100).toFixed(1)}%
              </div>
              <Progress value={realTimeMetrics.creativity * 100} className="h-2 mt-2" />
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Neural Data Visualization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Waves className="h-5 w-5" />
            <span>Neural Signal Visualization</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="eeg" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="eeg">EEG Signals</TabsTrigger>
              <TabsTrigger value="fnirs">fNIRS Signals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="eeg" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {['Fp1', 'Fp2', 'C3', 'C4'].map((channel) => (
                  <Card key={channel} className="p-4">
                    <h4 className="text-sm font-medium mb-2">{channel}</h4>
                    <ResponsiveContainer width="100%" height={150}>
                      <LineChart data={eegData.slice(-50)}>
                        <Line 
                          type="monotone" 
                          dataKey={channel} 
                          stroke="#8884d8" 
                          strokeWidth={1}
                          dot={false}
                          isAnimationActive={false}
                        />
                        <YAxis hide />
                        <XAxis hide />
                      </LineChart>
                    </ResponsiveContainer>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="fnirs" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {['Ch1', 'Ch2', 'Ch3', 'Ch4'].map((channel) => (
                  <Card key={channel} className="p-4">
                    <h4 className="text-sm font-medium mb-2">{channel}</h4>
                    <ResponsiveContainer width="100%" height={150}>
                      <LineChart data={fnirsData.slice(-50)}>
                        <Line 
                          type="monotone" 
                          dataKey={`${channel}_HbO`} 
                          stroke="#ff7c7c" 
                          strokeWidth={2}
                          dot={false}
                          isAnimationActive={false}
                        />
                        <Line 
                          type="monotone" 
                          dataKey={`${channel}_HbR`} 
                          stroke="#82ca9d" 
                          strokeWidth={2}
                          dot={false}
                          isAnimationActive={false}
                        />
                        <YAxis hide />
                        <XAxis hide />
                      </LineChart>
                    </ResponsiveContainer>
                    <div className="flex items-center space-x-4 mt-2 text-xs">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-red-400 rounded-full" />
                        <span>HbO</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full" />
                        <span>HbR</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Session Status */}
      {isRecording && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <Card className="border-green-500/20 bg-green-500/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-medium">Session Active</span>
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    Recording Neural Data
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">
                  Data points collected: {eegData.length}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default SessionMonitor

