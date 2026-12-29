import { combineRgb } from '@companion-module/base'
import { RELAY_CHOICES } from './relays.js'

const WHITE = combineRgb(255, 255, 255)

export const STYLES = {
	relayState: { color: WHITE, bgcolor: combineRgb(255, 0, 0) },
	relayPulse: { color: WHITE, bgcolor: combineRgb(255, 102, 0) },
	digitalInputState: { color: WHITE, bgcolor: combineRgb(0, 255, 0) },
}

export function getFeedbacks(instance) {
	const relay = { type: 'dropdown', id: 'relay', label: 'Relay', default: '1', choices: RELAY_CHOICES }
	const state = (tag) => instance.device?.state[tag]
	return {
		relayState: {
			type: 'boolean',
			name: 'Relay is ON',
			defaultStyle: STYLES.relayState,
			options: [relay],
			callback: ({ options }) => state(`Relay${options.relay}`) === 'ON',
		},
		relayPulse: {
			type: 'boolean',
			name: 'Relay is pulsing',
			defaultStyle: STYLES.relayPulse,
			options: [relay],
			callback: ({ options }) => state(`Relay${options.relay}`) === 'in pulse',
		},
		digitalInputState: {
			type: 'boolean',
			name: 'Digital input is closed',
			defaultStyle: STYLES.digitalInputState,
			options: [],
			callback: () => state('DigitalInput') === 'CLOSED',
		},
	}
}
