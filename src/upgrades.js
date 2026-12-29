import { CreateConvertToBooleanFeedbackUpgradeScript } from '@companion-module/base'
import { DEFAULT_POLLING, DEFAULT_PORT } from './config.js'

const toNumber = (value, fallback) => {
	const number = Number(value)
	return value === '' || Number.isNaN(number) ? fallback : number
}

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	CreateConvertToBooleanFeedbackUpgradeScript({
		relayState: { fg: 'color', bg1: 'bgcolor' },
		relayPulse: { fg: 'color', bg2: 'bgcolor' },
		digitalInputState: { fg: 'color', bg: 'bgcolor' },
	}),
	// 2.0.0: the port and the polling interval were text, and the password moved to the secrets store
	(_context, { config, secrets }) => {
		const result = { updatedConfig: null, updatedSecrets: null, updatedActions: [], updatedFeedbacks: [] }
		if (!config) return result
		if (typeof config.httpPort === 'string') {
			config.httpPort = toNumber(config.httpPort, DEFAULT_PORT)
			result.updatedConfig = config
		}
		if (typeof config.apiPollInterval === 'string') {
			config.apiPollInterval = toNumber(config.apiPollInterval, DEFAULT_POLLING)
			result.updatedConfig = config
		}
		if (config.password !== undefined) {
			result.updatedSecrets = { ...secrets, password: secrets?.password || config.password }
			delete config.password
			result.updatedConfig = config
		}
		return result
	},
]
