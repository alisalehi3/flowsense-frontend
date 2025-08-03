import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, Activity, Zap, TrendingUp, Clock, Target, Sparkles, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Button } from '@/components/ui/button.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar, PieChart, Pie, Cell } from 'recharts'

const Dashboard = ({ systemStatus }) => {
  const [cognitiveMetrics, setCognitiveMetrics] = useState({
    pci_score: 0.78,
    attention_level: 0.85,
    stress_level: 0.32,
    creativity_score: 0.67,
    fatigue_level: 0.28
  })

  const [sessionData, setSessionData] = useState([
    { time: '09:00', attention: 65, stress: 35, creativity: 70 },
    { time: '10:00', attention: 78, stress: 28, creativity: 75 },
    { time: '11:00', attention: 85, stress: 32, creativity: 82 },
    { time: '12:00', attention: 72, stress: 45, creativity: 68 },
    { time: '13:00', attention: 68, stress: 38, creativity: 71 },
    { time: '14:00', attention: 82, stress: 25, creativity: 85 },
    { time: '15:00', attention: 88, stress: 22, creativity: 90 }
  ])

  const [recentSessions, setRecentSessions] = useState([
    { id: 1, name: 'Morning Focus Session', type: 'motor_execution', duration: '25 min', pci: 0.82, status: 'completed' },
    { id: 2, name: 'Creative Flow State', type: 'motor_imagery', duration: '45 min', pci: 0.91, status: 'completed' },
    { id: 3, name: 'Meditation Practice', type: 'motor_observation', duration: '30 min', pci: 0.76, status: 'completed' }
  ])

  const brainRegionData = [
    { name: 'Frontal', value: 85, color: '#8884d8' },
    { name: 'Parietal', value: 72, color: '#82ca9d' },
    { name: 'Temporal', value: 68, color: '#ffc658' },
    { name: 'Occipital', value: 79, color: '#ff7c7c' }
  ]

  const getStatusColor = (value) => {
    if (value >= 0.8) return 'text-green-500'
    if (value >= 0.6) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getStatusBadge = (value) => {
    if (value >= 0.8) return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Excellent</Badge>
    if (value >= 0.6) return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Good</Badge>
    return <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Needs Attention</Badge>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Cognitive Dashboard</h2>
          <p className="text-muted-foreground">Real-time insights into your neural activity</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Activity className="h-4 w-4" />
            <span>Start Session</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Brain className="h-4 w-4" />
            <span>Live Monitor</span>
          </Button>
        </div>
      </div>

      {/* System Status */}
      {systemStatus && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-primary/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-medium">System Status: {systemStatus.overall_status}</span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>Cognitive Engine: {systemStatus.cognitive_engine}</span>
                  <span>Narrative Engine: {systemStatus.narrative_engine}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Cognitive Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center space-x-2">
                <Brain className="h-4 w-4 text-primary" />
                <span>PCI Score</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className={`text-2xl font-bold ${getStatusColor(cognitiveMetrics.pci_score)}`}>
                  {(cognitiveMetrics.pci_score * 100).toFixed(0)}%
                </div>
                <Progress value={cognitiveMetrics.pci_score * 100} className="h-2" />
                {getStatusBadge(cognitiveMetrics.pci_score)}
              </div>
            </CardContent>
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full" />
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center space-x-2">
                <Target className="h-4 w-4 text-blue-500" />
                <span>Attention</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className={`text-2xl font-bold ${getStatusColor(cognitiveMetrics.attention_level)}`}>
                  {(cognitiveMetrics.attention_level * 100).toFixed(0)}%
                </div>
                <Progress value={cognitiveMetrics.attention_level * 100} className="h-2" />
                {getStatusBadge(cognitiveMetrics.attention_level)}
              </div>
            </CardContent>
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full" />
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center space-x-2">
                <Zap className="h-4 w-4 text-red-500" />
                <span>Stress</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className={`text-2xl font-bold ${cognitiveMetrics.stress_level < 0.4 ? 'text-green-500' : cognitiveMetrics.stress_level < 0.7 ? 'text-yellow-500' : 'text-red-500'}`}>
                  {(cognitiveMetrics.stress_level * 100).toFixed(0)}%
                </div>
                <Progress value={cognitiveMetrics.stress_level * 100} className="h-2" />
                <Badge className={cognitiveMetrics.stress_level < 0.4 ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}>
                  {cognitiveMetrics.stress_level < 0.4 ? 'Low' : 'Moderate'}
                </Badge>
              </div>
            </CardContent>
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-500/20 to-transparent rounded-bl-full" />
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center space-x-2">
                <Sparkles className="h-4 w-4 text-purple-500" />
                <span>Creativity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className={`text-2xl font-bold ${getStatusColor(cognitiveMetrics.creativity_score)}`}>
                  {(cognitiveMetrics.creativity_score * 100).toFixed(0)}%
                </div>
                <Progress value={cognitiveMetrics.creativity_score * 100} className="h-2" />
                {getStatusBadge(cognitiveMetrics.creativity_score)}
              </div>
            </CardContent>
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500/20 to-transparent rounded-bl-full" />
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="relative overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center space-x-2">
                <Clock className="h-4 w-4 text-orange-500" />
                <span>Fatigue</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className={`text-2xl font-bold ${cognitiveMetrics.fatigue_level < 0.4 ? 'text-green-500' : cognitiveMetrics.fatigue_level < 0.7 ? 'text-yellow-500' : 'text-red-500'}`}>
                  {(cognitiveMetrics.fatigue_level * 100).toFixed(0)}%
                </div>
                <Progress value={cognitiveMetrics.fatigue_level * 100} className="h-2" />
                <Badge className={cognitiveMetrics.fatigue_level < 0.4 ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}>
                  {cognitiveMetrics.fatigue_level < 0.4 ? 'Fresh' : 'Moderate'}
                </Badge>
              </div>
            </CardContent>
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-orange-500/20 to-transparent rounded-bl-full" />
          </Card>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cognitive Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Cognitive Trends</span>
              </CardTitle>
              <CardDescription>Your cognitive performance throughout the day</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={sessionData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Area type="monotone" dataKey="attention" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="creativity" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Brain Region Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Brain Region Activity</span>
              </CardTitle>
              <CardDescription>Current neural activation patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={brainRegionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {brainRegionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {brainRegionData.map((region, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: region.color }} />
                    <span className="text-sm">{region.name}: {region.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Sessions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
            <CardDescription>Your latest cognitive monitoring sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSessions.map((session) => (
                <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Brain className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{session.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {session.type.replace('_', ' ')} • {session.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">PCI: {session.pci}</p>
                      <Badge variant="outline" className="text-xs">
                        {session.status}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Dashboard

