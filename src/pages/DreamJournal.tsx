import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Plus, Search, Calendar, Star, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface DreamEntry {
  id: string;
  title: string;
  content: string;
  vividness: number;
  date: string;
  tags: string[];
  emotions: string[];
}

export default function DreamJournal() {
  const { toast } = useToast();
  const [entries, setEntries] = useState<DreamEntry[]>([
    {
      id: "1",
      title: "Flying Through Cosmic Clouds",
      content: "I was soaring through beautiful purple and teal nebula clouds, feeling completely weightless. The stars were singing in harmonious tones, and I could control my flight path just by thinking about where I wanted to go...",
      vividness: 9,
      date: "2024-03-20",
      tags: ["flying", "cosmic", "music"],
      emotions: ["joy", "freedom", "wonder"]
    },
    {
      id: "2", 
      title: "The Crystal Garden",
      content: "Found myself in a garden where all the plants were made of glowing crystals. Each crystal hummed with a different frequency, creating an otherworldly symphony. I could communicate with the crystal beings who told me ancient secrets...",
      vividness: 8,
      date: "2024-03-19",
      tags: ["crystals", "nature", "communication"],
      emotions: ["curiosity", "peace", "mystical"]
    }
  ]);

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newEntry, setNewEntry] = useState({
    title: "",
    content: "",
    vividness: [7],
    tags: "",
    emotions: ""
  });

  const addNewEntry = () => {
    if (!newEntry.title.trim() || !newEntry.content.trim()) {
      toast({
        title: "Missing Information",
        description: "Please provide both a title and description for your dream.",
        variant: "destructive"
      });
      return;
    }

    const entry: DreamEntry = {
      id: Date.now().toString(),
      title: newEntry.title,
      content: newEntry.content,
      vividness: newEntry.vividness[0],
      date: new Date().toISOString().split('T')[0],
      tags: newEntry.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      emotions: newEntry.emotions.split(',').map(emotion => emotion.trim()).filter(emotion => emotion)
    };

    setEntries(prev => [entry, ...prev]);
    setNewEntry({ title: "", content: "", vividness: [7], tags: "", emotions: "" });
    setIsAddingNew(false);
    
    toast({
      title: "Dream Saved!",
      description: "Your dream has been added to your journal.",
    });
  };

  const deleteEntry = (id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
    toast({
      title: "Dream Deleted",
      description: "The dream entry has been removed from your journal.",
    });
  };

  const filteredEntries = entries.filter(entry =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
    entry.emotions.some(emotion => emotion.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getVividnessColor = (vividness: number) => {
    if (vividness >= 8) return "text-purple-600 dark:text-purple-400";
    if (vividness >= 6) return "text-blue-600 dark:text-blue-400";
    return "text-gray-600 dark:text-gray-400";
  };

  return (
    <div className="min-h-screen pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              Dream Journal
            </h1>
            <p className="text-muted-foreground text-lg mb-6">
              Record and explore your dreams to discover meaningful patterns
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search your dreams..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button 
              onClick={() => setIsAddingNew(!isAddingNew)}
              className="bg-gradient-cosmic text-primary-foreground shadow-cosmic hover:shadow-glow transition-all duration-300"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Dream
            </Button>
          </div>

          {/* Add New Entry Form */}
          {isAddingNew && (
            <Card className="p-6 mb-6 bg-card/50 backdrop-blur-sm border-primary/20">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <BookOpen className="mr-2 h-5 w-5 text-primary" />
                Record New Dream
              </h3>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Dream Title</Label>
                  <Input
                    id="title"
                    placeholder="Give your dream a memorable title..."
                    value={newEntry.title}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="content">Dream Description</Label>
                  <Textarea
                    id="content"
                    placeholder="Describe your dream in detail..."
                    rows={4}
                    value={newEntry.content}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, content: e.target.value }))}
                  />
                </div>

                <div>
                  <Label className="mb-2 block">
                    Vividness: {newEntry.vividness[0]}/10
                  </Label>
                  <Slider
                    value={newEntry.vividness}
                    onValueChange={(value) => setNewEntry(prev => ({ ...prev, vividness: value }))}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tags">Tags (comma-separated)</Label>
                    <Input
                      id="tags"
                      placeholder="flying, water, family..."
                      value={newEntry.tags}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="emotions">Emotions (comma-separated)</Label>
                    <Input
                      id="emotions"
                      placeholder="joy, fear, curiosity..."
                      value={newEntry.emotions}
                      onChange={(e) => setNewEntry(prev => ({ ...prev, emotions: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={addNewEntry} className="bg-gradient-cosmic text-primary-foreground">
                    Save Dream
                  </Button>
                  <Button variant="outline" onClick={() => setIsAddingNew(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Dream Entries */}
          <div className="space-y-4">
            {filteredEntries.length === 0 ? (
              <Card className="p-8 text-center bg-card/50 backdrop-blur-sm border-primary/20">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Dreams Found</h3>
                <p className="text-muted-foreground">
                  {searchTerm ? "Try a different search term" : "Start by recording your first dream!"}
                </p>
              </Card>
            ) : (
              filteredEntries.map((entry) => (
                <Card key={entry.id} className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:shadow-ethereal transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{entry.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(entry.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Star className={`h-4 w-4 mr-1 ${getVividnessColor(entry.vividness)}`} />
                          <span className={getVividnessColor(entry.vividness)}>
                            {entry.vividness}/10 Vivid
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteEntry(entry.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {entry.content}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {entry.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  {entry.emotions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {entry.emotions.map((emotion, index) => (
                        <Badge key={index} variant="outline" className="text-xs border-primary/50">
                          {emotion}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}