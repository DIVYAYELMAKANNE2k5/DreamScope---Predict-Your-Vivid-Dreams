import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Calendar, Brain, BookOpen, Target, Sparkles } from "lucide-react";

// Mock data for charts
const weeklyData = [
  { day: "Mon", vividness: 6, probability: 65 },
  { day: "Tue", vividness: 8, probability: 78 },
  { day: "Wed", vividness: 4, probability: 52 },
  { day: "Thu", vividness: 9, probability: 85 },
  { day: "Fri", vividness: 7, probability: 71 },
  { day: "Sat", vividness: 8, probability: 82 },
  { day: "Sun", vividness: 6, probability: 68 },
];

const habitImpactData = [
  { habit: "Sleep Quality", impact: 85 },
  { habit: "Meditation", impact: 72 },
  { habit: "Exercise", impact: 68 },
  { habit: "Screen Time", impact: -45 },
  { habit: "Caffeine", impact: -32 },
  { habit: "Stress", impact: -28 },
];

const dreamCategoryData = [
  { name: "Flying", value: 25, color: "#8B5CF6" },
  { name: "Water", value: 20, color: "#06B6D4" },
  { name: "People", value: 18, color: "#10B981" },
  { name: "Animals", value: 15, color: "#F59E0B" },
  { name: "Adventure", value: 12, color: "#EF4444" },
  { name: "Other", value: 10, color: "#6B7280" },
];

const stats = [
  { label: "Total Dreams", value: "47", icon: BookOpen, trend: "+12%" },
  { label: "Avg Vividness", value: "7.2", icon: Sparkles, trend: "+0.8" },
  { label: "Best Streak", value: "9 days", icon: Target, trend: "Current" },
  { label: "Prediction Accuracy", value: "84%", icon: Brain, trend: "+3%" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              Dream Analytics Dashboard
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Visualize patterns and insights from your dream journey
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-ethereal transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {stat.trend}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-3 rounded-full bg-gradient-cosmic">
                    <stat.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Dream Vividness Trend */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Dream Vividness & Prediction Accuracy</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="vividness" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="Vividness"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="probability" 
                    stroke="hsl(var(--accent-foreground))" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Prediction %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Habit Impact Analysis */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Habit Impact on Dreams</h3>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={habitImpactData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="habit" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Bar 
                    dataKey="impact" 
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Dream Categories */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <BookOpen className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Dream Categories</h3>
              </div>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={dreamCategoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                    fontSize={12}
                  >
                    {dreamCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* Recent Insights */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-semibold">Recent Insights</h3>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-ethereal/20 border border-primary/20">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge className="bg-gradient-cosmic text-primary-foreground">Pattern Detected</Badge>
                    <span className="text-sm text-muted-foreground">3 days ago</span>
                  </div>
                  <p className="text-sm">
                    Your dream vividness increases by 40% when you meditate before sleep. Consider making this a regular habit.
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-accent/20 border border-accent/40">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="secondary">Correlation Found</Badge>
                    <span className="text-sm text-muted-foreground">1 week ago</span>
                  </div>
                  <p className="text-sm">
                    Flying dreams occur 60% more frequently after exercise days. Your physical activity might be influencing dream themes.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-muted/20 border border-muted/40">
                  <div className="flex items-center space-x-2 mb-2">
                    <Badge variant="outline">Achievement Unlocked</Badge>
                    <span className="text-sm text-muted-foreground">2 weeks ago</span>
                  </div>
                  <p className="text-sm">
                    Congratulations! You've maintained a 9-day streak of vivid dreams. Your consistency is paying off.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}