import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Sparkles, Heart, Brain, Clock, User, Filter, Search, Plus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'

const NarrativeViewer = () => {
  const [narratives, setNarratives] = useState([
    {
      id: 1,
      title: "The Harmonious Morning Session",
      content: "In the quiet sanctuary of dawn, your mind awakened like a symphony orchestra tuning its instruments. Each neural pathway hummed with potential, creating a harmonious resonance that spoke of deep focus and clarity. The EEG patterns danced in perfect synchrony with your fNIRS signals, painting a picture of a consciousness in perfect balance. Your attention flowed like a gentle river, steady and unwavering, while creativity sparked like distant stars in the neural constellation of your mind. This session revealed the beautiful architecture of your cognitive landscape - a place where thoughts crystallize into insights and awareness blooms like morning flowers in the garden of consciousness.",
      type: "session_summary",
      emotions: [
        { emotion: "serenity", intensity: 0.9 },
        { emotion: "focus", intensity: 0.85 },
        { emotion: "wonder", intensity: 0.7 }
      ],
      archetypes: ["The Sage", "The Explorer"],
      keyconcepts: ["harmony", "consciousness", "neural_synchrony", "clarity", "balance"],
      confidence: 0.92,
      createdAt: "2025-02-08T09:30:00Z",
      sessionData: {
        pci: 0.89,
        attention: 0.85,
        stress: 0.15,
        creativity: 0.78
      }
    },
    {
      id: 2,
      title: "Creative Storm: A Journey Through Innovation",
      content: "Your mind became a tempest of creativity today, with ideas crackling like lightning across the neural sky. The fNIRS data revealed increased blood flow to your prefrontal cortex, the command center of innovation, while your EEG showed the characteristic gamma waves of breakthrough thinking. In this cognitive storm, traditional boundaries dissolved, allowing disparate concepts to merge and transform into something entirely new. Your brain's default mode network quieted, making space for the focused attention networks to weave their magic. This was not just thinking - this was the alchemy of consciousness, transforming raw neural energy into the gold of creative insight.",
      type: "session_summary",
      emotions: [
        { emotion: "excitement", intensity: 0.88 },
        { emotion: "inspiration", intensity: 0.92 },
        { emotion: "flow", intensity: 0.85 }
      ],
      archetypes: ["The Creator", "The Innovator"],
      keyconcepts: ["creativity", "innovation", "gamma_waves", "breakthrough", "transformation"],
      confidence: 0.87,
      createdAt: "2025-02-07T14:15:00Z",
      sessionData: {
        pci: 0.82,
        attention: 0.78,
        stress: 0.25,
        creativity: 0.94
      }
    },
    {
      id: 3,
      title: "Personal Cognitive Journey: Insights from 15 Sessions",
      content: "Over the past weeks, your cognitive landscape has revealed itself like a slowly developing photograph. The patterns emerge with striking clarity: you are a morning thinker, with your highest PCI scores consistently appearing in the first hours of the day. Your stress levels show a beautiful adaptation curve - what once triggered high cortisol responses now barely registers, evidence of your growing resilience. Most remarkably, your creativity scores have shown a steady upward trend, suggesting that regular cognitive monitoring is not just measuring your abilities, but actively enhancing them. You are becoming the architect of your own consciousness, building stronger neural pathways with each session.",
      type: "personal_insight",
      emotions: [
        { emotion: "pride", intensity: 0.8 },
        { emotion: "growth", intensity: 0.9 },
        { emotion: "determination", intensity: 0.75 }
      ],
      archetypes: ["The Learner", "The Builder"],
      keyconcepts: ["growth", "adaptation", "resilience", "patterns", "self_improvement"],
      confidence: 0.94,
      createdAt: "2025-02-06T18:00:00Z",
      sessionData: null
    }
  ])

  const [selectedNarrative, setSelectedNarrative] = useState(null)
  const [filterType, setFilterType] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredNarratives = narratives.filter(narrative => {
    const matchesType = filterType === "all" || narrative.type === filterType
    const matchesSearch = narrative.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         narrative.content.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  const getEmotionColor = (emotion) => {
    const colors = {
      serenity: "bg-blue-500/10 text-blue-600 border-blue-500/20",
      focus: "bg-purple-500/10 text-purple-600 border-purple-500/20",
      wonder: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
      excitement: "bg-red-500/10 text-red-600 border-red-500/20",
      inspiration: "bg-pink-500/10 text-pink-600 border-pink-500/20",
      flow: "bg-green-500/10 text-green-600 border-green-500/20",
      pride: "bg-orange-500/10 text-orange-600 border-orange-500/20",
      growth: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
      determination: "bg-indigo-500/10 text-indigo-600 border-indigo-500/20"
    }
    return colors[emotion] || "bg-gray-500/10 text-gray-600 border-gray-500/20"
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "session_summary":
        return <Brain className="h-4 w-4" />
      case "personal_insight":
        return <User className="h-4 w-4" />
      case "collective":
        return <Sparkles className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case "session_summary":
        return "Session Summary"
      case "personal_insight":
        return "Personal Insight"
      case "collective":
        return "Collective Narrative"
      default:
        return "Narrative"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Cognitive Narratives</h2>
          <p className="text-muted-foreground">AI-generated stories from your neural journey</p>
        </div>
        <Button className="flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Generate New</span>
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search narratives..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="session_summary">Session Summaries</SelectItem>
                <SelectItem value="personal_insight">Personal Insights</SelectItem>
                <SelectItem value="collective">Collective Narratives</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Narrative List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-semibold">Your Narratives ({filteredNarratives.length})</h3>
          <div className="space-y-3">
            <AnimatePresence>
              {filteredNarratives.map((narrative) => (
                <motion.div
                  key={narrative.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card 
                    className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                      selectedNarrative?.id === narrative.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedNarrative(narrative)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getTypeIcon(narrative.type)}
                          <Badge variant="outline" className="text-xs">
                            {getTypeLabel(narrative.type)}
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(narrative.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      <CardTitle className="text-sm leading-tight">{narrative.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-xs text-muted-foreground line-clamp-3">
                        {narrative.content}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center space-x-1">
                          <Sparkles className="h-3 w-3 text-yellow-500" />
                          <span className="text-xs">{(narrative.confidence * 100).toFixed(0)}%</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-3 w-3 text-red-500" />
                          <span className="text-xs">{narrative.emotions.length}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Narrative Detail */}
        <div className="lg:col-span-2">
          {selectedNarrative ? (
            <motion.div
              key={selectedNarrative.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{selectedNarrative.title}</CardTitle>
                      <CardDescription className="flex items-center space-x-2 mt-2">
                        {getTypeIcon(selectedNarrative.type)}
                        <span>{getTypeLabel(selectedNarrative.type)}</span>
                        <span>•</span>
                        <Clock className="h-4 w-4" />
                        <span>{new Date(selectedNarrative.createdAt).toLocaleString()}</span>
                      </CardDescription>
                    </div>
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      Confidence: {(selectedNarrative.confidence * 100).toFixed(0)}%
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Narrative Content */}
                  <div className="prose prose-sm max-w-none">
                    <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                      {selectedNarrative.content}
                    </p>
                  </div>

                  {/* Session Data */}
                  {selectedNarrative.sessionData && (
                    <div className="border rounded-lg p-4 bg-muted/20">
                      <h4 className="font-medium mb-3">Session Metrics</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-primary">
                            {(selectedNarrative.sessionData.pci * 100).toFixed(0)}%
                          </div>
                          <div className="text-xs text-muted-foreground">PCI Score</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-blue-500">
                            {(selectedNarrative.sessionData.attention * 100).toFixed(0)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Attention</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-red-500">
                            {(selectedNarrative.sessionData.stress * 100).toFixed(0)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Stress</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-purple-500">
                            {(selectedNarrative.sessionData.creativity * 100).toFixed(0)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Creativity</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <Tabs defaultValue="emotions" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="emotions">Emotions</TabsTrigger>
                      <TabsTrigger value="archetypes">Archetypes</TabsTrigger>
                      <TabsTrigger value="concepts">Key Concepts</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="emotions" className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {selectedNarrative.emotions.map((emotion, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                          >
                            <Badge className={getEmotionColor(emotion.emotion)}>
                              <Heart className="h-3 w-3 mr-1" />
                              {emotion.emotion} ({(emotion.intensity * 100).toFixed(0)}%)
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="archetypes" className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {selectedNarrative.archetypes.map((archetype, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                          >
                            <Badge variant="outline" className="bg-gradient-to-r from-primary/10 to-primary/5">
                              <User className="h-3 w-3 mr-1" />
                              {archetype}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="concepts" className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {selectedNarrative.keyconcepts.map((concept, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                          >
                            <Badge variant="secondary">
                              <Brain className="h-3 w-3 mr-1" />
                              {concept.replace('_', ' ')}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="text-center py-12">
                <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-medium mb-2">Select a Narrative</h3>
                <p className="text-muted-foreground">
                  Choose a narrative from the list to view its full content and analysis
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default NarrativeViewer

