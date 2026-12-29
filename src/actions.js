import { RELAY_CHOICES } from './relays.js'

export function getActions(instance) {
	const action = (name, getCommand) => ({
		name,
		options: [{ type: 'dropdown', id: 'action', label: 'Relay', default: '1', choices: RELAY_CHOICES }],
		callback: ({ options }) => instance.device?.send(getCommand(options.action)),
	})
	return {
		relay_on: action('Turn Relay ON', (relay) => `r${relay}=1`),
		relay_off: action('Turn Relay OFF', (relay) => `r${relay}=0`),
		relay_toggle: action('Toggle Relay ON / OFF', (relay) => `tg${relay}=1`),
		relay_pulse: action('Pulse Relay ON / OFF', (relay) => `pl${relay}=1`),
	}
}
