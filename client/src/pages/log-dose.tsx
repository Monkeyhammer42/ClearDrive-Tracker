import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useStore, ProductType } from "@/lib/store";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const formSchema = z.object({
  productType: z.enum(['Oil', 'Vaporised Flower', 'Capsule', 'Other']),
  thc: z.string().min(1, "THC amount is required (e.g., '20mg' or '0.2g')"),
  cbd: z.string().optional(),
  notes: z.string().optional(),
  datetime: z.string(), // ISO string from input type="datetime-local"
});

export default function LogDose() {
  const { addDose } = useStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const now = new Date();
  const defaultDate = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productType: "Vaporised Flower",
      thc: "",
      cbd: "",
      notes: "",
      datetime: defaultDate,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addDose({
      productType: values.productType as ProductType,
      thc: values.thc,
      cbd: values.cbd,
      notes: values.notes,
      timestamp: new Date(values.datetime).toISOString(),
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
              <Label>Product Type</Label>
              <RadioGroup 
                defaultValue="Vaporised Flower" 
                onValueChange={(val) => form.setValue("productType", val as any)}
                className="grid grid-cols-2 gap-3"
              >
                {['Vaporised Flower', 'Oil', 'Capsule', 'Other'].map((type) => (
                  <div key={type}>
                    <RadioGroupItem value={type} id={type} className="peer sr-only" />
                    <Label
                      htmlFor={type}
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                    >
                      {type}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="thc">THC Amount</Label>
                <Input id="thc" placeholder="e.g. 0.2g or 20mg" {...form.register("thc")} />
                {form.formState.errors.thc && (
                  <p className="text-xs text-destructive">{form.formState.errors.thc.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="cbd">CBD (Optional)</Label>
                <Input id="cbd" placeholder="e.g. 10mg" {...form.register("cbd")} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea 
                id="notes" 
                placeholder="Strain name, effects, or context..." 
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
