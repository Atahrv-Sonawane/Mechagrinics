# MechAgrinics ESP32 Integration Guide

## Overview

This application is designed to communicate with an ESP32 microcontroller configured as a SoftAP/Server at IP address `192.168.4.1`.

## ESP32 API Endpoints

The app expects the following HTTP endpoints on the ESP32:

### Control Endpoints

1. **Start Machine**
   - URL: `GET http://192.168.4.1/start?distance=<300|450|600>`
   - Description: Starts the planting machine with specified plant distance
   - Parameters:
     - `distance`: Plant spacing in millimeters (300, 450, or 600)

2. **Pause Machine**
   - URL: `GET http://192.168.4.1/pause`
   - Description: Pauses the current planting operation

3. **Stop Machine**
   - URL: `GET http://192.168.4.1/stop`
   - Description: Stops the machine and completes the current job

4. **Emergency Stop**
   - URL: `GET http://192.168.4.1/emergency`
   - Description: Immediately halts all machine operations

### Status Endpoint

**Get Status**
- URL: `GET http://192.168.4.1/status`
- Description: Returns current machine status
- Response Format (JSON):
```json
{
  "connected": true,
  "battery": 85,
  "saplings": 42,
  "fault": false
}
```

## ESP32 Implementation Notes

### Limit Switch Counter

The ESP32 should:
1. Monitor a limit switch that triggers each time a sapling is planted
2. Increment the sapling counter on each switch press
3. Update the status endpoint with the current count
4. Support real-time status updates via HTTP polling (app polls every 1 second)

### WebSocket Alternative (Optional)

For more efficient real-time updates, you can implement WebSocket support:

```cpp
// Example ESP32 WebSocket implementation
#include <WebSocketsServer.h>

WebSocketsServer webSocket = WebSocketsServer(81);

void notifySaplingPlanted() {
  String msg = "{\"saplings\": " + String(saplingCount) + "}";
  webSocket.broadcastTXT(msg);
}
```

## Demo Mode

The application currently runs in **demo mode** which:
- Simulates ESP32 responses
- Auto-increments sapling count when machine is running
- Simulates battery drain
- Does not require actual ESP32 connection

To switch to real ESP32 mode, update `esp32Service.ts`:

```typescript
// In src/app/services/esp32Service.ts
private mockMode = false; // Change from true to false
```

## Connecting to ESP32

1. Connect your device to the ESP32's WiFi network
2. The ESP32 should be configured as SoftAP with IP: 192.168.4.1
3. Disable demo mode in the app
4. The app will automatically connect to the ESP32

## Testing Endpoints

You can test ESP32 endpoints using curl:

```bash
# Start machine with 300mm spacing
curl "http://192.168.4.1/start?distance=300"

# Get status
curl "http://192.168.4.1/status"

# Pause
curl "http://192.168.4.1/pause"

# Stop
curl "http://192.168.4.1/stop"

# Emergency stop
curl "http://192.168.4.1/emergency"
```

## Security Considerations

- The ESP32 SoftAP should use WPA2 encryption
- Consider implementing authentication for control endpoints
- Add rate limiting to prevent command flooding
- Validate all incoming parameters

## Troubleshooting

### Connection Issues
- Verify ESP32 WiFi is active
- Check IP address (should be 192.168.4.1)
- Ensure CORS is properly configured on ESP32
- Check firewall settings

### Status Not Updating
- Verify status endpoint returns valid JSON
- Check polling interval (default: 1000ms)
- Monitor browser console for errors

### Commands Not Working
- Ensure ESP32 is receiving HTTP requests
- Check endpoint URLs match exactly
- Verify ESP32 is processing commands correctly
