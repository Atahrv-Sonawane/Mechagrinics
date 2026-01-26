import React, { useState, useEffect } from 'react';
import { Button } from '@/app/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';
import { StatusCard } from '@/app/components/StatusCard';
import { useApp } from '@/app/contexts/AppContext';
import { esp32Service, ESP32Status } from '@/app/services/esp32Service';
import { Wifi, Battery, Sprout, AlertTriangle, Play, Pause, StopCircle, AlertOctagon } from 'lucide-react';
import { toast } from 'sonner';

export const Dashboard: React.FC = () => {
  const { addJobRecord } = useApp();
  const [status, setStatus] = useState<ESP32Status>({
    connectivity: false,
    batteryPercentage: 0,
    plantedSaplings: 0,
    fault: false,
  });
  const [plantDistance, setPlantDistance] = useState('300');
  const [machineState, setMachineState] = useState<'idle' | 'running' | 'paused'>('idle');
  const [jobStartTime, setJobStartTime] = useState<Date | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // Initial status fetch
    esp32Service.getStatus().then(initialStatus => {
      setStatus(initialStatus);
      setIsInitializing(false);
    });

    // Start polling ESP32 status
    const updateStatus = (newStatus: ESP32Status) => {
      setStatus(newStatus);
      
      // Handle fault detection
      if (newStatus.fault && machineState === 'running') {
        setMachineState('paused');
        toast.error('Fault detected! Machine paused automatically.');
      }
    };

    esp32Service.startPolling(updateStatus, 1000);

    return () => {
      esp32Service.stopPolling(updateStatus);
    };
  }, [machineState]);

  const handleStart = async () => {
    const success = await esp32Service.sendCommand('start', parseInt(plantDistance));
    if (success) {
      setMachineState('running');
      setJobStartTime(new Date());
      toast.success('Machine started successfully');
    } else {
      toast.error('Failed to start machine');
    }
  };

  const handlePause = async () => {
    const success = await esp32Service.sendCommand('pause');
    if (success) {
      setMachineState('paused');
      toast.info('Machine paused');
    } else {
      toast.error('Failed to pause machine');
    }
  };

  const handleStop = async () => {
    const success = await esp32Service.sendCommand('stop');
    if (success) {
      setMachineState('idle');
      
      // Save job record
      if (jobStartTime) {
        const duration = esp32Service.getCurrentJobDuration();
        const jobRecord = {
          id: Date.now().toString(),
          jobName: `Planting Job - ${plantDistance}mm`,
          dateTime: jobStartTime.toISOString(),
          saplingsPlanted: status.plantedSaplings,
          duration,
        };
        
        addJobRecord(jobRecord);
        toast.success(`Job completed! ${status.plantedSaplings} saplings planted.`);
      }
      
      esp32Service.resetJob();
      setJobStartTime(null);
    } else {
      toast.error('Failed to stop machine');
    }
  };

  const handleEmergencyStop = async () => {
    const success = await esp32Service.sendCommand('emergency');
    if (success) {
      setMachineState('idle');
      setJobStartTime(null);
      toast.error('EMERGENCY STOP ACTIVATED!');
      
      // Reset without saving
      esp32Service.resetJob();
    }
  };

  const getBatteryStatus = () => {
    if (status.batteryPercentage > 50) return 'normal';
    if (status.batteryPercentage > 20) return 'warning';
    return 'error';
  };

  return (
    <div className="space-y-6 p-6 max-w-2xl mx-auto">
      {/* Status Cards */}
      <div className="grid grid-cols-2 gap-4">
        <StatusCard
          icon={Wifi}
          title="Connectivity"
          value={status.connectivity ? 'Connected' : 'Disconnected'}
          status={status.connectivity ? 'normal' : 'error'}
        />
        <StatusCard
          icon={Battery}
          title="Battery"
          value={`${status.batteryPercentage}%`}
          status={getBatteryStatus()}
        />
        <StatusCard
          icon={Sprout}
          title="Planted Saplings"
          value={status.plantedSaplings}
        />
        <StatusCard
          icon={AlertTriangle}
          title="Fault Status"
          value={status.fault ? 'Fault' : 'Normal'}
          status={status.fault ? 'error' : 'normal'}
        />
      </div>

      {/* Machine State Indicator */}
      <div className="bg-card p-4 rounded-lg border border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Machine State:</span>
          <span className={`px-3 py-1 rounded-full text-sm ${
            machineState === 'running' ? 'bg-green-500/20 text-green-700 dark:text-green-400' :
            machineState === 'paused' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400' :
            'bg-gray-500/20 text-gray-700 dark:text-gray-400'
          }`}>
            {machineState.charAt(0).toUpperCase() + machineState.slice(1)}
          </span>
        </div>
      </div>

      {/* Plant Distance Selection */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <Label className="mb-4 block">Plant Distance</Label>
        <RadioGroup value={plantDistance} onValueChange={setPlantDistance} disabled={machineState !== 'idle'}>
          <div className="flex items-center space-x-2 mb-3">
            <RadioGroupItem value="300" id="300mm" />
            <Label htmlFor="300mm" className="cursor-pointer">300mm</Label>
          </div>
          <div className="flex items-center space-x-2 mb-3">
            <RadioGroupItem value="450" id="450mm" />
            <Label htmlFor="450mm" className="cursor-pointer">450mm</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="600" id="600mm" />
            <Label htmlFor="600mm" className="cursor-pointer">600mm</Label>
          </div>
        </RadioGroup>
      </div>

      {/* Control Buttons */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          onClick={handleStart}
          disabled={machineState === 'running' || !status.connectivity || status.fault}
          className="bg-primary hover:bg-primary/90 h-14"
        >
          <Play className="w-5 h-5 mr-2" />
          Start
        </Button>
        <Button
          onClick={handlePause}
          disabled={machineState !== 'running'}
          variant="outline"
          className="h-14"
        >
          <Pause className="w-5 h-5 mr-2" />
          Pause
        </Button>
        <Button
          onClick={handleStop}
          disabled={machineState === 'idle'}
          variant="outline"
          className="h-14"
        >
          <StopCircle className="w-5 h-5 mr-2" />
          Stop
        </Button>
      </div>

      {/* Emergency Stop */}
      <Button
        onClick={handleEmergencyStop}
        disabled={machineState === 'idle'}
        variant="destructive"
        className="w-full h-16 text-lg bg-destructive hover:bg-destructive/90"
      >
        <AlertOctagon className="w-6 h-6 mr-2" />
        EMERGENCY STOP
      </Button>
    </div>
  );
};