import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Save, Moon, Coffee, Dumbbell, Smartphone, Heart, Utensils, Brain } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface HabitData {
  sleepHours: number[];
  sleepQuality: number[];
  exercise: boolean;
  caffeine: number[];
  alcohol: number[];
  screenTime: number[];
  stress: number[];
  meditation: boolean;
  mealTiming: number[];
}

const habitIcons = {
  sleepHours: Moon,
  sleepQuality: Moon,
  exercise: Dumbbell,
  caffeine: Coffee,
  alcohol: Coffee,
  screenTime: Smartphone,
  stress: Heart,
  meditation: Brain,
  mealTiming: Utensils,
};

export default function HabitTracker() {
  const { toast } = useToast();
  const [habits, setHabits] = useState<HabitData>({
    sleepHours: [7],
    sleepQuality: [7],
    exercise: false,
    caffeine: [2],
    alcohol: [0],
    screenTime: [3],
    stress: [5],
    meditation: false,
    mealTiming: [7],
  });

  const updateSliderHabit = (key: keyof HabitData, value: number[]) => {
    setHabits(prev => ({ ...prev, [key]: value }));
  };

  const updateSwitchHabit = (key: keyof HabitData, value: boolean) => {
    setHabits(prev => ({ ...prev, [key]: value }));
  };

  const saveHabits = () => {
    // In a real app, this would save to backend/Supabase
    toast({
      title: "Habits Saved!",
      description: "Your daily habits have been recorded successfully.",
    });
  };

  const completionPercentage = Object.keys(habits).length * 10; // Mock completion

  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              Daily Habit Tracking
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Track your daily habits to understand their impact on your dreams
            </p>
            <Card className="p-4 bg-gradient-ethereal/20 backdrop-blur-sm border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Today's Progress</span>
                <span className="text-sm text-muted-foreground">{completionPercentage}%</span>
              </div>
              <Progress value={completionPercentage} className="h-2" />
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Sleep Habits */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-ethereal transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-cosmic">
                  <Moon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold">Sleep Habits</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Sleep Duration: {habits.sleepHours[0]} hours
                  </Label>
                  <Slider
                    value={habits.sleepHours}
                    onValueChange={(value) => updateSliderHabit('sleepHours', value)}
                    max={12}
                    min={4}
                    step={0.5}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Sleep Quality: {habits.sleepQuality[0]}/10
                  </Label>
                  <Slider
                    value={habits.sleepQuality}
                    onValueChange={(value) => updateSliderHabit('sleepQuality', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>
              </div>
            </Card>

            {/* Physical Activity */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-ethereal transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-dream">
                  <Dumbbell className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold">Physical Activity</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="exercise" className="text-sm font-medium">
                    Exercised Today
                  </Label>
                  <Switch
                    id="exercise"
                    checked={habits.exercise}
                    onCheckedChange={(value) => updateSwitchHabit('exercise', value)}
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Stress Level: {habits.stress[0]}/10
                  </Label>
                  <Slider
                    value={habits.stress}
                    onValueChange={(value) => updateSliderHabit('stress', value)}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="meditation" className="text-sm font-medium">
                    Meditation/Relaxation
                  </Label>
                  <Switch
                    id="meditation"
                    checked={habits.meditation}
                    onCheckedChange={(value) => updateSwitchHabit('meditation', value)}
                  />
                </div>
              </div>
            </Card>

            {/* Consumption Habits */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-ethereal transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-ethereal">
                  <Coffee className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Consumption</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Caffeine Intake: {habits.caffeine[0]} cups
                  </Label>
                  <Slider
                    value={habits.caffeine}
                    onValueChange={(value) => updateSliderHabit('caffeine', value)}
                    max={6}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Alcohol: {habits.alcohol[0]} drinks
                  </Label>
                  <Slider
                    value={habits.alcohol}
                    onValueChange={(value) => updateSliderHabit('alcohol', value)}
                    max={5}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Last Meal: {habits.mealTiming[0]} hours before bed
                  </Label>
                  <Slider
                    value={habits.mealTiming}
                    onValueChange={(value) => updateSliderHabit('mealTiming', value)}
                    max={8}
                    min={1}
                    step={0.5}
                    className="w-full"
                  />
                </div>
              </div>
            </Card>

            {/* Screen Time */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-ethereal transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-cosmic">
                  <Smartphone className="h-5 w-5 text-primary-foreground" />
                </div>
                <h2 className="text-xl font-semibold">Digital Habits</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">
                    Screen Time Before Bed: {habits.screenTime[0]} hours
                  </Label>
                  <Slider
                    value={habits.screenTime}
                    onValueChange={(value) => updateSliderHabit('screenTime', value)}
                    max={6}
                    min={0}
                    step={0.5}
                    className="w-full"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Save Button */}
          <div className="text-center mt-8">
            <Button 
              onClick={saveHabits}
              size="lg"
              className="bg-gradient-cosmic text-primary-foreground shadow-cosmic hover:shadow-glow transition-all duration-300"
            >
              <Save className="mr-2 h-5 w-5" />
              Save Today's Habits
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}