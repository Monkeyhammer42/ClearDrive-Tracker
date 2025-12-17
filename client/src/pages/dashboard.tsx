import { useStore } from "@/lib/store";
import { getCautionStatus } from "@/lib/impairment-logic";
import { format, parseISO } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, Ban, Clock, Leaf, Pill, Droplet, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const { doses, checks, settings } = useStore();
  const status = getCautionStatus(doses, checks, settings);

  const recentDoses = doses.slice(0, 5);

  const getIcon = (route: string) => {
    switch(route) {
      case 'flower': return Leaf;
      case 'oil': return Droplet;
      case 'capsule': return Pill;
      default: return HelpCircle;
    }
  };

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Disclaimer Banner */}
      <div className="bg-primary/10 border border-primary/20 text-primary-foreground p-3 rounded-lg flex items-start gap-3 text-sm">
        <div className="bg-primary text-white rounded-full p-1 mt-0.5 shrink-0">
          <AlertTriangle className="h-3 w-3" />
        </div>
        <p className="text-foreground/80 leading-snug">
          <strong>Education only.</strong> Do not drive if impaired. This app does not provide medical or legal advice.
        </p>
      </div>

      {/* Status Card */}
      <Card className={cn(
        "border-l-4 shadow-sm overflow-hidden",
        status.color === "red" && "border-l-destructive bg-destructive/5",
        status.color === "amber" && "border-l-warning bg-warning/5",
        status.color === "neutral" && "border-l-primary/30"
      )}>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            {status.color === "red" && <Ban className="h-5 w-5 text-destructive" />}
            {status.color === "amber" && <AlertTriangle className="h-5 w-5 text-warning" />}
            {status.color === "neutral" && <CheckCircle className="h-5 w-5 text-primary" />}
            Driving Caution Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <h2 className={cn(
            "text-2xl font-bold font-display mb-1",
            status.color === "red" && "text-destructive",
            status.color === "amber" && "text-warning-foreground", // dark amber usually
            status.color === "neutral" && "text-foreground"
          )}>
            {status.message}
          </h2>
          {status.details && (
            <p className="text-muted-foreground text-sm mt-1">{status.details}</p>
          )}
        </CardContent>
      </Card>

      {/* Timeline */}
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-lg">Recent Logs</h3>
        
        {recentDoses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground border border-dashed rounded-lg bg-muted/30">
            <p>No doses logged yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentDoses.map((dose) => {
              const Icon = getIcon(dose.route);
              return (
                <div key={dose.id} className="flex gap-4 p-3 rounded-lg border bg-card hover:bg-muted/20 transition-colors">
                  <div className="mt-1">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-medium text-foreground">
                        {dose.productName || capitalize(dose.route)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {format(parseISO(dose.timestamp), "MMM d, h:mm a")}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-0.5">
                      {dose.quantity}{dose.quantityUnit} 
                      {dose.thcStrength && ` • ${dose.thcStrength}${dose.route === 'flower' ? '%' : 'mg/unit'}`}
                      {dose.cbdMg ? ` • CBD: ${dose.cbdMg}mg` : ''}
                    </div>
                     {dose.estimatedThcMg && (
                        <div className="text-xs text-muted-foreground/70 mt-0.5">
                          Est. ~{dose.estimatedThcMg}mg THC
                        </div>
                      )}
                    {dose.notes && (
                      <p className="text-xs text-muted-foreground/80 mt-1 italic">"{dose.notes}"</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
