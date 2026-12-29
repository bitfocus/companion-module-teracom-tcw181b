import { combineRgb } from '@companion-module/base'
import { STYLES } from './feedbacks.js'
import { RELAY_CHOICES } from './relays.js'

const KINDS = [
	['relay_on', 'Relay ON', 'ON', ['relayState', 'relayPulse']],
	['relay_off', 'Relay OFF', 'OFF', ['relayState', 'relayPulse']],
	['relay_toggle', 'Relay Toggle', 'Toggle', ['relayState', 'relayPulse']],
	['relay_pulse', 'Relay Pulse', 'Pulse', ['relayPulse']],
]

export function getPresets() {
	const preset = (text, down, feedbacks) => ({
		type: 'simple',
		name: text,
		style: { text, size: 18, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
		steps: [{ down, up: [] }],
		feedbacks,
	})
	const presets = {}
	const structure = KINDS.map(([actionId, name, suffix, feedbackIds]) => ({
		id: actionId,
		name,
		definitions: RELAY_CHOICES.map(({ id: relay, label }) => {
			const id = `${actionId}_${relay}`
			presets[id] = preset(
				`${label} ${suffix}`,
				[{ actionId, options: { action: relay } }],
				feedbackIds.map((feedbackId) => ({ feedbackId, options: { relay }, style: STYLES[feedbackId] })),
			)
			return id
		}),
	}))
	presets.digital_input = preset(
		'Digital Input',
		[],
		[{ feedbackId: 'digitalInputState', options: {}, style: STYLES.digitalInputState }],
	)
	structure.push({ id: 'digital_input', name: 'Digital Input', definitions: ['digital_input'] })
	return { structure, presets }
}
