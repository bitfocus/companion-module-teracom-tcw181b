import { RELAYS } from './relays.js'

/** Variable id: [name, tag in status.xml] */
const VARIABLES = {
	Device_Type: ['Device Type', 'Device'],
	Device_ID: ['Device ID', 'ID'],
	Device_Hostname: ['Device Hostname', 'Hostname'],
	Device_FW: ['Device FW', 'FW'],
	Digital_IN_Name: ['Digital IN Name', 'DigitalInputDescription'],
	Digital_IN_State: ['Digital IN State', 'DigitalInput'],
	Digital_IN_Alarm: ['Digital IN Alarm', 'DinAlarm'],
}
for (const relay of RELAYS) {
	VARIABLES[`Relay_${relay}_Name`] = [`Relay ${relay} Name`, `Relay${relay}Description`]
	VARIABLES[`Relay_${relay}_State`] = [`Relay ${relay} State`, `Relay${relay}`]
	VARIABLES[`Relay_${relay}_PW`] = [`Relay ${relay} Pulse Width`, `pw${relay}`]
}

export const VARIABLE_DEFINITIONS = Object.fromEntries(Object.entries(VARIABLES).map(([id, [name]]) => [id, { name }]))

export function getVariableValues(state) {
	return Object.fromEntries(Object.entries(VARIABLES).map(([id, [, tag]]) => [id, state[tag]]))
}
