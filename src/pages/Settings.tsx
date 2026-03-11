import { useState } from 'react';
import { useEquitask } from '../context/EquitaskContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Settings as SettingsIcon, Bell, Shield, Palette, HardDrive, RefreshCcw } from 'lucide-react';

export function Settings() {
  const { project } = useEquitask();
  const [isResetting, setIsResetting] = useState(false);

  const resetData = () => {
    setIsResetting(true);
    setTimeout(() => {
      localStorage.removeItem('equitask_tasks');
      localStorage.removeItem('equitask_notifications');
      window.location.reload();
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Workspace Settings</h2>
        <p className="text-muted-foreground">Manage your Equitask environment and preferences.</p>
      </div>

      <div className="grid md:grid-cols-[200px_1fr] gap-8 mt-8">
        <nav className="flex flex-col gap-2">
          <Button variant="secondary" className="justify-start gap-2 shadow-sm font-medium">
            <SettingsIcon className="h-4 w-4" /> General
          </Button>
          <Button variant="ghost" className="justify-start gap-2 font-medium">
            <Bell className="h-4 w-4" /> Notifications
          </Button>
          <Button variant="ghost" className="justify-start gap-2 font-medium">
            <Shield className="h-4 w-4" /> Permissions
          </Button>
          <Button variant="ghost" className="justify-start gap-2 font-medium">
            <Palette className="h-4 w-4" /> Appearance
          </Button>
        </nav>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base border-b pb-3">Project Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Project Name</label>
                <input 
                  type="text" 
                  defaultValue={project.name} 
                  className="w-full sm:w-96 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Team Name</label>
                <input 
                  type="text" 
                  defaultValue={project.teamName} 
                  className="w-full sm:w-96 border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base border-b pb-3">Algorithm Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Strict Assignment Weighting</p>
                  <p className="text-xs text-muted-foreground">Forces assignment recommendations exclusively to members with the absolute lowest point load.</p>
                </div>
                <div className="w-11 h-6 bg-slate-200 rounded-full relative cursor-pointer border shadow-inner">
                  <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Auto-resolve Minor Voting Disagreements</p>
                  <p className="text-xs text-muted-foreground">Automatically average votes if the spread is 3 points or less without warning.</p>
                </div>
                <div className="w-11 h-6 bg-primary rounded-full relative cursor-pointer border border-primary shadow-inner">
                  <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-100 bg-rose-50/30">
            <CardHeader>
              <CardTitle className="text-base text-rose-800 flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Prototype Data Control
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-rose-600 mb-4">
                Because this is a mock prototype running in your browser, state is stored in localStorage. You can hard reset the app back to the initial seeded state.
              </p>
              <Button 
                variant="destructive" 
                onClick={resetData}
                disabled={isResetting}
                className="gap-2"
              >
                {isResetting ? 'Resetting...' : <><RefreshCcw className="h-4 w-4" /> Reset All Demo Data</>}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
