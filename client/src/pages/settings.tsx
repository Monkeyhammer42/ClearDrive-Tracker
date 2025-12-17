import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Download, Trash2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function SettingsPage() {
  const { settings, updateSettings, deleteData, exportData } = useStore();
  const { toast } = useToast();

  const [localWindow, setLocalWindow] = useState({
    inhaled: settings.inhaledWindowHours,
    oral: settings.oralWindowHours
  });

  const handleSave = () => {
    updateSettings({
      inhaledWindowHours: localWindow.inhaled,
      oralWindowHours: localWindow.oral
    });
    toast({ title: "Settings Saved" });
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cleardrive-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Data Exported", description: "Your JSON file has been downloaded." });
  };

  const handleDelete = () => {
    deleteData();
    toast({ title: "Data Deleted", variant: "destructive" });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-display font-bold">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Caution Windows</CardTitle>
          <CardDescription>
            Set the duration for the "Caution" status after dosing. 
            <br/>
            <span className="text-xs italic">These are conservative reminders, not guarantees of safety.</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="inhaled">Inhaled / Vaped (Hours)</Label>
            <div className="flex items-center gap-2">
              <Input 
                id="inhaled" 
                type="number" 
                min="0" 
                max="48"
                value={localWindow.inhaled}
                onChange={(e) => setLocalWindow(p => ({...p, inhaled: Number(e.target.value)}))}
              />
              <span className="text-sm text-muted-foreground w-12">hrs</span>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="oral">Oral / Oil / Edible (Hours)</Label>
            <div className="flex items-center gap-2">
              <Input 
                id="oral" 
                type="number" 
                min="0" 
                max="48"
                value={localWindow.oral}
                onChange={(e) => setLocalWindow(p => ({...p, oral: Number(e.target.value)}))}
              />
              <span className="text-sm text-muted-foreground w-12">hrs</span>
            </div>
          </div>

          <Button onClick={handleSave} className="w-full mt-2">
            <Save className="mr-2 h-4 w-4" /> Save Preferences
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Privacy & Data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div className="flex items-center justify-between space-x-2">
            <div className="space-y-0.5">
              <Label className="text-base">Store data only on this device</Label>
              <p className="text-xs text-muted-foreground">
                Data is saved to your browser's LocalStorage. It is never sent to a server.
              </p>
            </div>
            <Switch checked={true} disabled />
          </div>

          <Separator />

          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" /> Export my data (JSON)
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="w-full justify-start bg-destructive/10 text-destructive hover:bg-destructive/20 border-destructive/20 shadow-none">
                  <Trash2 className="mr-2 h-4 w-4" /> Delete all data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete your dose logs and settings from this browser.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Delete Data
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

        </CardContent>
      </Card>

      <div className="text-center text-xs text-muted-foreground pt-4">
        ClearDrive Tracker v1.0
      </div>
    </div>
  );
}
