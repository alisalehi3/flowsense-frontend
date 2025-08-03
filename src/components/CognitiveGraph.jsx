import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Network, Zap, Brain, Settings, Play, Pause, RotateCcw, Maximize2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'

const CognitiveGraph = () => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const [isAnimating, setIsAnimating] = useState(true)
  const [selectedNode, setSelectedNode] = useState(null)
  const [graphType, setGraphType] = useState('neural_network')
  const [connectionStrength, setConnectionStrength] = useState([0.7])
  const [nodeSize, setNodeSize] = useState([1.0])

  // Graph data structures
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [graphStats, setGraphStats] = useState({
    totalNodes: 0,
    totalConnections: 0,
    averageConnectivity: 0,
    clusteringCoefficient: 0.68,
    networkEfficiency: 0.82
  })

  useEffect(() => {
    generateGraphData()
  }, [graphType])

  useEffect(() => {
    if (canvasRef.current) {
      initializeCanvas()
      if (isAnimating) {
        startAnimation()
      } else {
        stopAnimation()
      }
    }
    return () => stopAnimation()
  }, [nodes, edges, isAnimating, connectionStrength, nodeSize])

  const generateGraphData = () => {
    let newNodes = []
    let newEdges = []

    if (graphType === 'neural_network') {
      // Generate brain region nodes
      const brainRegions = [
        { id: 'frontal', name: 'Frontal Cortex', x: 200, y: 150, activity: 0.85, color: '#8884d8' },
        { id: 'parietal', name: 'Parietal Cortex', x: 350, y: 120, activity: 0.72, color: '#82ca9d' },
        { id: 'temporal', name: 'Temporal Cortex', x: 180, y: 280, activity: 0.68, color: '#ffc658' },
        { id: 'occipital', name: 'Occipital Cortex', x: 400, y: 200, activity: 0.79, color: '#ff7c7c' },
        { id: 'hippocampus', name: 'Hippocampus', x: 280, y: 220, activity: 0.91, color: '#8dd1e1' },
        { id: 'amygdala', name: 'Amygdala', x: 250, y: 180, activity: 0.45, color: '#d084d0' },
        { id: 'thalamus', name: 'Thalamus', x: 300, y: 190, activity: 0.77, color: '#87ceeb' },
        { id: 'cerebellum', name: 'Cerebellum', x: 380, y: 300, activity: 0.83, color: '#dda0dd' }
      ]

      newNodes = brainRegions.map(region => ({
        ...region,
        radius: 15 + region.activity * 20,
        connections: []
      }))

      // Generate connections based on anatomical connectivity
      const connections = [
        { from: 'frontal', to: 'parietal', strength: 0.8 },
        { from: 'frontal', to: 'temporal', strength: 0.6 },
        { from: 'frontal', to: 'thalamus', strength: 0.9 },
        { from: 'parietal', to: 'occipital', strength: 0.7 },
        { from: 'temporal', to: 'hippocampus', strength: 0.85 },
        { from: 'temporal', to: 'amygdala', strength: 0.7 },
        { from: 'hippocampus', to: 'thalamus', strength: 0.8 },
        { from: 'thalamus', to: 'cerebellum', strength: 0.6 },
        { from: 'amygdala', to: 'frontal', strength: 0.5 },
        { from: 'cerebellum', to: 'frontal', strength: 0.7 }
      ]

      newEdges = connections.map(conn => {
        const fromNode = newNodes.find(n => n.id === conn.from)
        const toNode = newNodes.find(n => n.id === conn.to)
        return {
          from: conn.from,
          to: conn.to,
          fromX: fromNode.x,
          fromY: fromNode.y,
          toX: toNode.x,
          toY: toNode.y,
          strength: conn.strength,
          activity: Math.random() * 0.5 + 0.5
        }
      })
    } else if (graphType === 'concept_map') {
      // Generate concept nodes
      const concepts = [
        { id: 'consciousness', name: 'Consciousness', x: 300, y: 200, importance: 0.95, color: '#ff6b6b' },
        { id: 'attention', name: 'Attention', x: 200, y: 150, importance: 0.88, color: '#4ecdc4' },
        { id: 'memory', name: 'Memory', x: 400, y: 150, importance: 0.82, color: '#45b7d1' },
        { id: 'emotion', name: 'Emotion', x: 150, y: 250, importance: 0.75, color: '#f9ca24' },
        { id: 'creativity', name: 'Creativity', x: 450, y: 250, importance: 0.79, color: '#6c5ce7' },
        { id: 'perception', name: 'Perception', x: 300, y: 100, importance: 0.71, color: '#a29bfe' },
        { id: 'cognition', name: 'Cognition', x: 300, y: 300, importance: 0.86, color: '#fd79a8' }
      ]

      newNodes = concepts.map(concept => ({
        ...concept,
        radius: 10 + concept.importance * 25,
        connections: []
      }))

      // Generate semantic connections
      const semanticConnections = [
        { from: 'consciousness', to: 'attention', strength: 0.9 },
        { from: 'consciousness', to: 'memory', strength: 0.8 },
        { from: 'attention', to: 'perception', strength: 0.85 },
        { from: 'memory', to: 'cognition', strength: 0.9 },
        { from: 'emotion', to: 'creativity', strength: 0.7 },
        { from: 'creativity', to: 'cognition', strength: 0.8 },
        { from: 'perception', to: 'cognition', strength: 0.75 }
      ]

      newEdges = semanticConnections.map(conn => {
        const fromNode = newNodes.find(n => n.id === conn.from)
        const toNode = newNodes.find(n => n.id === conn.to)
        return {
          from: conn.from,
          to: conn.to,
          fromX: fromNode.x,
          fromY: fromNode.y,
          toX: toNode.x,
          toY: toNode.y,
          strength: conn.strength,
          activity: Math.random() * 0.3 + 0.7
        }
      })
    }

    setNodes(newNodes)
    setEdges(newEdges)
    setGraphStats({
      totalNodes: newNodes.length,
      totalConnections: newEdges.length,
      averageConnectivity: (newEdges.length / newNodes.length).toFixed(2),
      clusteringCoefficient: 0.68,
      networkEfficiency: 0.82
    })
  }

  const initializeCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = 600
    canvas.height = 400
    
    // Set canvas style
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const drawGraph = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Draw background
    ctx.fillStyle = '#0a0a0a'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw edges
    edges.forEach(edge => {
      if (edge.strength >= connectionStrength[0]) {
        ctx.beginPath()
        ctx.moveTo(edge.fromX, edge.fromY)
        ctx.lineTo(edge.toX, edge.toY)
        
        // Animate connection activity
        const alpha = 0.3 + edge.activity * 0.7 * Math.sin(Date.now() * 0.003 + edge.strength * 10) * 0.5 + 0.5
        ctx.strokeStyle = `rgba(100, 200, 255, ${alpha})`
        ctx.lineWidth = edge.strength * 3
        ctx.stroke()

        // Draw activity pulse
        const pulsePosition = (Date.now() * 0.002 + edge.strength * 5) % 1
        const pulseX = edge.fromX + (edge.toX - edge.fromX) * pulsePosition
        const pulseY = edge.fromY + (edge.toY - edge.fromY) * pulsePosition
        
        ctx.beginPath()
        ctx.arc(pulseX, pulseY, 3, 0, 2 * Math.PI)
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
        ctx.fill()
      }
    })

    // Draw nodes
    nodes.forEach(node => {
      const radius = node.radius * nodeSize[0]
      
      // Node glow effect
      const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 2)
      gradient.addColorStop(0, node.color + '80')
      gradient.addColorStop(1, node.color + '00')
      
      ctx.beginPath()
      ctx.arc(node.x, node.y, radius * 2, 0, 2 * Math.PI)
      ctx.fillStyle = gradient
      ctx.fill()

      // Main node
      ctx.beginPath()
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI)
      ctx.fillStyle = node.color
      ctx.fill()
      
      // Node border
      ctx.beginPath()
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI)
      ctx.strokeStyle = selectedNode?.id === node.id ? '#ffffff' : node.color
      ctx.lineWidth = selectedNode?.id === node.id ? 3 : 1
      ctx.stroke()

      // Activity pulse
      if (graphType === 'neural_network') {
        const pulseRadius = radius + Math.sin(Date.now() * 0.005 + node.activity * 10) * 5
        ctx.beginPath()
        ctx.arc(node.x, node.y, pulseRadius, 0, 2 * Math.PI)
        ctx.strokeStyle = node.color + '40'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    })
  }

  const startAnimation = () => {
    const animate = () => {
      drawGraph()
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()
  }

  const stopAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    drawGraph()
  }

  const handleCanvasClick = (event) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    // Find clicked node
    const clickedNode = nodes.find(node => {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2)
      return distance <= node.radius * nodeSize[0]
    })

    setSelectedNode(clickedNode)
  }

  const resetGraph = () => {
    generateGraphData()
    setSelectedNode(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Cognitive Graph</h2>
          <p className="text-muted-foreground">Interactive visualization of neural networks and cognitive patterns</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsAnimating(!isAnimating)}
          >
            {isAnimating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button variant="outline" size="icon" onClick={resetGraph}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Graph Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant={graphType === 'neural_network' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setGraphType('neural_network')}
              >
                <Brain className="h-4 w-4 mr-2" />
                Neural Network
              </Button>
              <Button
                variant={graphType === 'concept_map' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setGraphType('concept_map')}
              >
                <Network className="h-4 w-4 mr-2" />
                Concept Map
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Visualization Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Connection Threshold</label>
                <Slider
                  value={connectionStrength}
                  onValueChange={setConnectionStrength}
                  max={1}
                  min={0}
                  step={0.1}
                  className="mt-2"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {(connectionStrength[0] * 100).toFixed(0)}%
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Node Size</label>
                <Slider
                  value={nodeSize}
                  onValueChange={setNodeSize}
                  max={2}
                  min={0.5}
                  step={0.1}
                  className="mt-2"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {(nodeSize[0] * 100).toFixed(0)}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Graph Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Nodes:</span>
                <span className="font-medium">{graphStats.totalNodes}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Connections:</span>
                <span className="font-medium">{graphStats.totalConnections}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Avg Connectivity:</span>
                <span className="font-medium">{graphStats.averageConnectivity}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Clustering:</span>
                <span className="font-medium">{graphStats.clusteringCoefficient}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Efficiency:</span>
                <span className="font-medium">{graphStats.networkEfficiency}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Graph Visualization */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>
                  {graphType === 'neural_network' ? 'Neural Network' : 'Concept Map'}
                </span>
              </CardTitle>
              <CardDescription>
                {isAnimating ? 'Live visualization' : 'Static view'} • Click nodes for details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  onClick={handleCanvasClick}
                  className="border rounded-lg cursor-pointer bg-black"
                  style={{ width: '100%', height: '400px' }}
                />
                {isAnimating && (
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse mr-2" />
                      Live
                    </Badge>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Node Details */}
        <div>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-sm">Node Details</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedNode ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium">{selectedNode.name}</h4>
                    <Badge 
                      className="mt-1"
                      style={{ backgroundColor: selectedNode.color + '20', color: selectedNode.color }}
                    >
                      {selectedNode.id}
                    </Badge>
                  </div>
                  
                  {graphType === 'neural_network' && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Activity Level:</span>
                        <span className="font-medium">
                          {(selectedNode.activity * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${selectedNode.activity * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {graphType === 'concept_map' && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Importance:</span>
                        <span className="font-medium">
                          {(selectedNode.importance * 100).toFixed(0)}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${selectedNode.importance * 100}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-sm text-muted-foreground">
                      Connected to {edges.filter(e => e.from === selectedNode.id || e.to === selectedNode.id).length} other nodes
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Network className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                  <p className="text-sm text-muted-foreground">
                    Click on a node to view its details
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default CognitiveGraph

