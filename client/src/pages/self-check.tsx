import { useState } from "react";
import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function SelfCheck() {
  const { addCheck } = useStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [scores, setScores] = useState({
    sleepiness: 0,
    focus: 0,
    coordination: 0,
    anxiety: 0
  });

  const [submitted, setSubmitted] = useState(false);
  const [warning, setWarning] = useState(false);

  const handleSliderChange = (key: keyof typeof scores, value: number[]) => {
    setScores(prev => ({ ...prev, [key]: value[0] }));
  };

  const getLabel = (val: number) => {
    if (val === 0) return "None";
    if (val === 1) return "Mild";
    if (val === 2) return "Moderate";
    if (val === 3) return "High";
    return "Severe";
  };

  const getColor = (val: number) => {
    if (val >= 3) return "text-destructive";
    if (val === 2) return "text-warning";
    return "text-muted-foreground";
  };

  const handleSubmit = () => {
    const isImpaired = Object.values(scores).some(score => score >= 3);
    
    addCheck({
      ...scores,
      timestamp: new Date().toISOString()
    });

    setWarning(isImpaired);
    setSubmitted(true);

    if (!isImpaired) {
      toast({
        title: "Check Complete",
        description: "No significant impairment reported.",
      });
      setTimeout(() => setLocation("/"), 1500);
    }
  };

  if (submitted && warning) {
    return (
      <div className="space-y-6 animate-in zoom-in-95 duration-500">
         <div className="flex items-center gap-2 mb-4">
          <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-display font-bold text-destructive">Impairment Alert</h1>
        </div>

        <Card className="border-destructive bg-destructive/5">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
              <AlertCircle className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-destructive">Do Not Drive</h2>
            <p className="text-foreground">
              You reported symptoms consistent with impairment. 
              Please wait until you feel fully alert and capable before considering driving.
            </p>
            <Button variant="destructive" className="w-full mt-4" onClick={() => setLocation("/")}>
              Acknowledge & Return Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center gap-2 mb-4">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-display font-bold">Self-Check</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>How do you feel right now?</CardTitle>
          <CardDescription>Rate your current state (0 = Normal, 4 = Severe)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          {[
            { key: 'sleepiness', label: 'Sleepiness / Drowsiness' },
            { key: 'focus', label: 'Difficulty Focusing' },
            { key: 'coordination', label: 'Poor Coordination' },
            { key: 'anxiety', label: 'Anxiety / Panic' },
          ].map((item) => (
            <div key={item.key} className="space-y-3">
              <div className="flex justify-between items-center">
                <Label className="text-base">{item.label}</Label>
                <span className={cn("text-sm font-medium w-16 text-right", getColor(scores[item.key as keyof typeof scores]))}>
                  {getLabel(scores[item.key as keyof typeof scores])}
                </span>
              </div>
              <Slider
                value={[scores[item.key as keyof typeof scores]]}
                max={4}
                step={1}
                onValueChange={(val) => handleSliderChange(item.key as any, val)}
                className="py-2"
              />
              <div className="flex justify-between px-1">
                <span className="text-[10px] text-muted-foreground">0</span>
                <span className="text-[10px] text-muted-foreground">1</span>
                <span className="text-[10px] text-muted-foreground">2</span>
                <span className="text-[10px] text-muted-foreground">3</span>
                <span className="text-[10px] text-muted-foreground">4</span>
              </div>
            </div>
          ))}

          <Button onClick={handleSubmit} className="w-full h-12 text-base font-medium mt-4">
            Save Assessment
          </Button>

        </CardContent>
      </Card>
    </div>
  );
}
