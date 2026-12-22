// ESP32 Service for communicating with the IoT device
// In production, this would connect to ESP32 at 192.168.4.1

export interface ESP32Status {
  connectivity: boolean;
  batteryPercentage: number;
  plantedSaplings: number;
  fault: boolean;
}

export interface JobRecord {
  id: string;
  jobName: string;
  dateTime: string;
  saplingsPlanted: number;
  duration: number; // in seconds
}

const ESP32_BASE_URL = 'http://192.168.4.1';

class ESP32Service {
  private pollingInterval: number | null = null;
  private listeners: ((status: ESP32Status) => void)[] = [];
  private mockStatus: ESP32Status = {
    connectivity: true,
    batteryPercentage: 85,
    plantedSaplings: 0,
    fault: false,
  };
  private isRunning = false;
  private startTime: number | null = null;

  // Mock mode for development/demo
  private mockMode = true;

  async sendCommand(command: 'start' | 'pause' | 'stop' | 'emergency', plantDistance?: number): Promise<boolean> {
    try {
      if (this.mockMode) {
        console.log(`[ESP32 Mock] Command: ${command}${plantDistance ? `, Distance: ${plantDistance}mm` : ''}`);
        
        if (command === 'start') {
          this.isRunning = true;
          this.startTime = Date.now();
          this.startMockPlanting();
        } else if (command === 'pause') {
          this.isRunning = false;
          this.stopMockPlanting();
        } else if (command === 'stop' || command === 'emergency') {
          this.isRunning = false;
          this.stopMockPlanting();
        }
        
        return true;
      }

      // Real ESP32 communication
      const params = new URLSearchParams();
      if (plantDistance) {
        params.append('distance', plantDistance.toString());
      }

      const url = `${ESP32_BASE_URL}/${command}${params.toString() ? '?' + params.toString() : ''}`;
      const response = await fetch(url, {
        method: 'GET',
        mode: 'no-cors', // Required for cross-origin requests to ESP32
      });

      return response.ok;
    } catch (error) {
      console.error('ESP32 command error:', error);
      return false;
    }
  }

  async getStatus(): Promise<ESP32Status> {
    try {
      if (this.mockMode) {
        return this.mockStatus;
      }

      // Real ESP32 status fetch
      const response = await fetch(`${ESP32_BASE_URL}/status`);
      const data = await response.json();
      
      return {
        connectivity: data.connected,
        batteryPercentage: data.battery,
        plantedSaplings: data.saplings,
        fault: data.fault,
      };
    } catch (error) {
      console.error('ESP32 status error:', error);
      return this.mockStatus;
    }
  }

  startPolling(callback: (status: ESP32Status) => void, intervalMs: number = 1000) {
    this.listeners.push(callback);

    if (!this.pollingInterval) {
      this.pollingInterval = window.setInterval(async () => {
        const status = await this.getStatus();
        this.listeners.forEach(listener => listener(status));
      }, intervalMs);
    }
  }

  stopPolling(callback?: (status: ESP32Status) => void) {
    if (callback) {
      this.listeners = this.listeners.filter(l => l !== callback);
    } else {
      this.listeners = [];
    }

    if (this.listeners.length === 0 && this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
  }

  private plantingTimer: ReturnType<typeof setInterval> | null = null;

  private startMockPlanting() {
    this.stopMockPlanting();
    this.plantingTimer = setInterval(() => {
      if (this.isRunning) {
        this.mockStatus.plantedSaplings += 1;
        // Random battery drain
        if (Math.random() < 0.1) {
          this.mockStatus.batteryPercentage = Math.max(0, this.mockStatus.batteryPercentage - 1);
        }
        // Random fault simulation (very rare)
        if (Math.random() < 0.01) {
          this.mockStatus.fault = true;
          this.isRunning = false;
        }
      } else {
        this.stopMockPlanting();
      }
    }, 2000); // Plant a sapling every 2 seconds in mock mode
  }

  private stopMockPlanting() {
    if (this.plantingTimer !== null) clearInterval(this.plantingTimer);
    this.plantingTimer = null;
  }

  getCurrentJobDuration(): number {
    if (this.startTime) {
      return Math.floor((Date.now() - this.startTime) / 1000);
    }
    return 0;
  }

  resetJob() {
    this.mockStatus.plantedSaplings = 0;
    this.mockStatus.fault = false;
    this.startTime = null;
  }

  setMockMode(enabled: boolean) {
    this.mockMode = enabled;
  }
}

export const esp32Service = new ESP32Service();
