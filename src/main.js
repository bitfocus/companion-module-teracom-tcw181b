import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { DEFAULT_POLLING, DEFAULT_PORT, MIN_POLLING, getConfigFields } from './config.js'
import { Tcw181b } from './device.js'
import { getFeedbacks } from './feedbacks.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'
import { VARIABLE_DEFINITIONS, getVariableValues } from './variables.js'

export { UpgradeScripts }

export default class TeracomInstance extends InstanceBase {
	/** @type {Tcw181b | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		this.setActionDefinitions(getActions(this))
		this.setFeedbackDefinitions(getFeedbacks(this))
		this.setVariableDefinitions(VARIABLE_DEFINITIONS)
		const { structure, presets } = getPresets()
		this.setPresetDefinitions(structure, presets)
		await this.configUpdated(config, secrets)
	}

	async configUpdated(config, secrets) {
		await this.destroy()
		const polling = config.apiPollInterval ?? DEFAULT_POLLING
		this.device = new Tcw181b(
			{
				host: config.host,
				port: config.httpPort || DEFAULT_PORT,
				username: config.username,
				password: secrets?.password,
				apiAuth: config.api_auth,
				polling: polling && Math.max(polling, MIN_POLLING),
			},
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
				onChange: () => this.#showState(),
			},
		)
		this.#showState()
		void this.device.poll()
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#showState() {
		this.setVariableValues(getVariableValues(this.device.state))
		this.checkAllFeedbacks()
	}
}
