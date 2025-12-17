import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useStore } from "@/lib/store";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Info } from "lucide-react";
import { Link } from "wouter";

const formSchema = z.object({
  datetime: z.string(),
  route: z.enum(['flower', 'oil', 'capsule', 'other']),
  productName: z.string().optional(),
  thcStrength: z.coerce.number().min(0).optional(),
  quantity: z.coerce.number().min(0.001, "Quantity is required"),
  quantityUnit: z.enum(['g', 'ml', 'caps']),
  estimatedThcMg: z.coerce.number().optional(),
  cbdMg: z.coerce.number().optional(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function LogDose() {
  const { addDose } = useStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const now = new Date();
  const defaultDate = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      datetime: defaultDate,
      route: "flower",
      quantityUnit: "g",
      productName: "",
    },
  });

  const route = form.watch("route");
  const quantity = form.watch("quantity");
  const strength = form.watch("thcStrength");

  // Update unit based on route
  useEffect(() => {
    if (route === 'flower') form.setValue('quantityUnit', 'g');
    else if (route === 'oil') form.setValue('quantityUnit', 'ml');
    else if (route === 'capsule') form.setValue('quantityUnit', 'caps');
    else form.setValue('quantityUnit', 'g'); // Default for other
  }, [route, form]);

  // Auto-calculate estimate
  useEffect(() => {
    if (!quantity || !strength) return;

    let estimate = 0;
    if (route === 'flower') {
      // grams * % * 10 = mg
      estimate = quantity * strength * 10;
    } else if (route === 'oil' || route === 'capsule') {
      // ml * mg/ml OR caps * mg/cap
      estimate = quantity * strength;
    }

    if (estimate > 0) {
       form.setValue('estimatedThcMg', parseFloat(estimate.toFixed(1)));
    }
  }, [quantity, strength, route, form]);


  function onSubmit(values: FormData) {
    addDose({
      timestamp: new Date(values.datetime).toISOString(),
      route: values.route,
      productName: values.productName,
      thcStrength: values.thcStrength || undefined,
      quantity: values.quantity,
      quantityUnit: values.quantityUnit,
      estimatedThcMg: values.estimatedThcMg || undefined,
      cbdMg: values.cbdMg || undefined,
      notes: values.notes,
    });

    toast({
      title: "Dose Logged",
      description: "Your entry has been saved.",
    });

    setLocation("/");
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center gap-2 mb-4">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-display font-bold">Log Dose</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="datetime">Time of Dose</Label>
              <Input 
                id="datetime" 
                type="datetime-local" 
                {...form.register("datetime")} 
              />
            </div>

            <div className="space-y-3">
              <Label>Route of Administration</Label>
              <RadioGroup 
                defaultValue="flower" 
                onValueChange={(val) => form.setValue("route", val as any)}
                className="grid grid-cols-2 gap-3"
              >
                {[
                  { id: 'flower', label: 'Vaporised Flower' },
                  { id: 'oil', label: 'Oil' },
                  { id: 'capsule', label: 'Capsule' },
                  { id: 'other', label: 'Other' }
                ].map((item) => (
                  <div key={item.id}>
                    <RadioGroupItem value={item.id} id={item.id} className="peer sr-only" />
                    <Label
                      htmlFor={item.id}
                      className="flex flex-col items-center justify-center text-center h-14 rounded-md border-2 border-muted bg-transparent hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 peer-data-[state=checked]:text-primary cursor-pointer transition-all font-medium text-sm"
                    >
                      {item.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="productName">Product / Strain Name (Optional)</Label>
              <Input id="productName" placeholder="e.g. Adven EMT-1" {...form.register("productName")} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Label htmlFor="thcStrength">
                     {route === 'flower' ? 'THC %' : 'Strength'}
                  </Label>
                  {route === 'flower' && (
                     <span className="text-xs text-muted-foreground">(e.g. 20)</span>
                  )}
                </div>
                <div className="relative">
                   <Input 
                    id="thcStrength" 
                    type="number" 
                    step="0.1"
                    placeholder="0"
                    {...form.register("thcStrength")} 
                   />
                   <span className="absolute right-3 top-2.5 text-xs text-muted-foreground">
                     {route === 'flower' ? '%' : 'mg/unit'}
                   </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity Consumed</Label>
                <div className="relative">
                  <Input 
                    id="quantity" 
                    type="number" 
                    step="0.01"
                    placeholder="0"
                    {...form.register("quantity")} 
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-muted-foreground">
                    {form.watch("quantityUnit")}
                  </span>
                </div>
              </div>
            </div>
            
             <p className="text-[11px] text-muted-foreground -mt-4">
               Enter the amount you actually consumed, not the amount prepared.
             </p>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <Label htmlFor="estimatedThcMg" className="text-muted-foreground">Est. THC (mg)</Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Info className="h-3.5 w-3.5 text-muted-foreground/70" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="w-48 text-xs">
                        {route === 'flower' 
                          ? "Formula: Grams × THC% × 10. " 
                          : "Formula: Quantity × Strength. "}
                        This is a rough estimate for personal tracking only. Absorption varies widely.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input 
                  id="estimatedThcMg" 
                  type="number" 
                  step="0.1"
                  className="bg-muted/30"
                  {...form.register("estimatedThcMg")} 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="cbdMg">CBD (mg) (Optional)</Label>
                <Input id="cbdMg" type="number" placeholder="0" {...form.register("cbdMg")} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea 
                id="notes" 
                placeholder="Symptoms, reason for dose..." 
                className="resize-none"
                {...form.register("notes")} 
              />
            </div>

            <Button type="submit" className="w-full h-12 text-base font-medium">
              Save Entry
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
