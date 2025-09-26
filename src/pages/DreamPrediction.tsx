import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Brain, TrendingUp, Lightbulb, RefreshCw } from "lucide-react";

interface PredictionData {
  probability: number;
  confidence: number;
  factors: Array<{
    name: string;
    impact: "positive" | "negative" | "neutral";
    score: number;
  }>;
  recommendations: string[];
}

export default function DreamPrediction() {
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock prediction function - in real app this would call ML backend
  const generatePrediction = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const mockPrediction: PredictionData = {
        probability: Math.floor(Math.random() * 40) + 60, // 60-100% for demo
        confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
        factors: [
          { name: "Sleep Quality", impact: "positive", score: 8.5 },
          { name: "Meditation", impact: "positive", score: 7.2 },
          { name: "Screen Time", impact: "negative", score: -3.8 },
          { name: "Caffeine Intake", impact: "negative", score: -2.1 },
          { name: "Exercise", impact: "positive", score: 6.9 },
          { name: "Stress Level", impact: "neutral", score: 1.2 },
        ],
        recommendations: [
          "Try reducing screen time 2 hours before bed for better dream recall",
          "Your meditation practice is boosting dream vividness - keep it up!",
          "Consider limiting caffeine after 2 PM to enhance dream quality",
          "Your sleep schedule is optimal - maintain this routine",
        ],
      };
      setPrediction(mockPrediction);
      setIsLoading(false);
    }, 2000);
  };

  useEffect(() => {
    generatePrediction();
  }, []);

  const getProbabilityColor = (prob: number) => {
    if (prob >= 80) return "text-green-600 dark:text-green-400";
    if (prob >= 60) return "text-yellow-600 dark:text-yellow-400";
    return "text-red-600 dark:text-red-400";
  };

  const getImpactBadgeVariant = (impact: string) => {
    switch (impact) {
      case "positive": return "default";
      case "negative": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              Dream Prediction
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              AI-powered analysis of your vivid dream probability based on recent habits
            </p>
          </div>

          {isLoading ? (
            <Card className="p-8 text-center bg-card/50 backdrop-blur-sm border-primary/20">
              <div className="space-y-4">
                <div className="flex justify-center">
                  <Brain className="h-12 w-12 text-primary animate-pulse" />
                </div>
                <h3 className="text-xl font-semibold">Analyzing Your Patterns...</h3>
                <p className="text-muted-foreground">
                  Our AI is processing your recent habits to predict dream vividness
                </p>
                <Progress value={75} className="w-full max-w-md mx-auto" />
              </div>
            </Card>
          ) : prediction ? (
            <div className="space-y-6">
              {/* Main Prediction Card */}
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-glow transition-all duration-300">
                <div className="text-center space-y-6">
                  <div className="relative">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-cosmic flex items-center justify-center shadow-glow animate-glow">
                      <Sparkles className="h-12 w-12 text-primary-foreground" />
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <Badge variant="secondary" className="bg-background">
                        {prediction.confidence}% Confidence
                      </Badge>
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-3xl font-bold mb-2">
                      <span className={getProbabilityColor(prediction.probability)}>
                        {prediction.probability}%
                      </span>
                    </h2>
                    <p className="text-lg text-muted-foreground">
                      Chance of Vivid Dreams Tonight
                    </p>
                  </div>

                  <Button 
                    onClick={generatePrediction}
                    variant="outline"
                    className="border-primary/50 hover:bg-primary/10"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Recalculate
                  </Button>
                </div>
              </Card>

              {/* Contributing Factors */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center space-x-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">Contributing Factors</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {prediction.factors.map((factor, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="font-medium">{factor.name}</span>
                        <Badge variant={getImpactBadgeVariant(factor.impact)}>
                          {factor.impact}
                        </Badge>
                      </div>
                      <span className={`font-bold ${
                        factor.score > 0 ? 'text-green-600 dark:text-green-400' : 
                        factor.score < 0 ? 'text-red-600 dark:text-red-400' : 
                        'text-muted-foreground'
                      }`}>
                        {factor.score > 0 ? '+' : ''}{factor.score}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recommendations */}
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
                <div className="flex items-center space-x-2 mb-4">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold">Personalized Recommendations</h3>
                </div>
                
                <div className="space-y-3">
                  {prediction.recommendations.map((rec, index) => (
                    <div 
                      key={index}
                      className="flex items-start space-x-3 p-3 rounded-lg bg-accent/20 hover:bg-accent/30 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p className="text-sm leading-relaxed">{rec}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}