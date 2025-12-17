import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Learn() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-display font-bold">Education</h1>
      <p className="text-muted-foreground text-sm">
        Information regarding medical cannabis and driving safety. 
        <br />
        <span className="font-semibold text-primary">Disclaimer: Information only. Not legal advice.</span>
      </p>

      <div className="space-y-4">
        <Accordion type="single" collapsible className="w-full">
          
          <AccordionItem value="item-1">
            <AccordionTrigger className="font-display font-semibold text-left">Impairment vs Detection</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              <p className="mb-2">
                <strong>Impairment</strong> refers to how the medication affects your ability to drive safely (reaction time, focus, coordination). This is subjective and can fade within hours.
              </p>
              <p>
                <strong>Detection</strong> refers to the presence of THC in your body, which can be found in blood or saliva tests long after impairment has passed (days or weeks). The UK has a "zero tolerance" limit for illicit cannabis, but medical patients have a statutory medical defence if they are not impaired and following their prescription.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="font-display font-semibold text-left">Why timing & route matter</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              <p className="mb-2">
                <strong>Inhaled (Vaporised):</strong> Effects are rapid (minutes) and typically last 2-4 hours, though subtle impairment can last longer.
              </p>
              <p>
                <strong>Oral (Oils/Capsules):</strong> Effects are delayed (30-90 mins) and can last much longer (6-12+ hours). It is harder to predict exactly when you will be clear.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="font-display font-semibold text-left">Tolerance != Zero Risk</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              Daily patients often develop tolerance to the psychoactive effects of THC. While this may reduce subjective impairment, it does not guarantee that your reaction times or coordination are unaffected. Always err on the side of caution.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="font-display font-semibold text-left">If stopped by police</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              <ul className="list-disc pl-4 space-y-2">
                <li>Stay calm and polite.</li>
                <li>Inform them you are a legal medical cannabis patient.</li>
                <li>Show your prescription (copy on phone) and original packaging.</li>
                <li>If a roadside swab is positive, you may be arrested for a blood test. This is procedure.</li>
                <li>Do not admit to being impaired.</li>
                <li>Request a solicitor if interviewed.</li>
              </ul>
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </div>

      <Card className="bg-muted/30 border-none">
        <CardContent className="p-4 text-xs text-muted-foreground">
          Sources: Guidelines from UK Medical Cannabis Clinics and Dept of Transport general advice. 
          This app is a tool for personal reflection only.
        </CardContent>
      </Card>
    </div>
  );
}
