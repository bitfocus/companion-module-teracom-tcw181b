# Teracom TCW181B

Controls the 8 relays of a Teracom TCW181B-CM and reads its digital input.

## Configuration

- **Address** and **HTTP port** of the device. The port is 80 by default.
- **Username** and **Password**: leave them empty if authentication is off on the device.
- **XML/HTTP API authentication**: turn this on if it is enabled on the device.
- **Polling interval**: how often the state is read, in milliseconds. A lower number shows changes sooner but makes Companion and the device work harder. With 0, the state is only read at the start and after each action.

## Actions

- **Turn Relay ON** and **Turn Relay OFF**
- **Toggle Relay ON / OFF**
- **Pulse Relay ON / OFF**: the length of the pulse is set on the device

## Feedbacks

- **Relay is ON**
- **Relay is pulsing**
- **Digital input is closed**: use it in a trigger to let the input control something in Companion

## Variables

- `Device_Type`, `Device_ID`, `Device_Hostname`, `Device_FW`
- `Digital_IN_Name`, `Digital_IN_State`, `Digital_IN_Alarm`
- `Relay_1_Name`, `Relay_1_State`, `Relay_1_PW` (pulse width), and the same for relays 2 to 8
