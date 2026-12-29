import { InstanceStatus } from '@companion-module/base'

const TIMEOUT = 5000
const RETRY = 5000

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }

export class Tcw181b {
	/** The last values of the tags in status.xml */
	state = {}

	#url
	#login
	#loginForCommands
	#polling
	#events
	#timer
	#abort = new AbortController()

	/**
	 * @param {{ host: string, port: number, username?: string, password?: string, apiAuth: boolean, polling: number }} options
	 * @param {{ onStatus: Function, onLog: Function, onChange: Function }} events
	 */
	constructor({ host, port, username, password, apiAuth, polling }, events) {
		this.#events = events
		this.#polling = polling
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the device')
			return
		}
		this.#url = `http://${host.includes(':') ? `[${host}]` : host}:${port}/status.xml`
		if (username || password || apiAuth)
			this.#login = `a=${encodeURIComponent(username ?? '')}:${encodeURIComponent(password ?? '')}`
		this.#loginForCommands = apiAuth
		events.onStatus(InstanceStatus.Connecting)
	}

	destroy() {
		clearTimeout(this.#timer)
		this.#abort.abort()
	}

	/** Reads the state, and keeps doing so */
	async poll() {
		if (!this.#url) return
		const ok = await this.#request(this.#login)
		if (this.#abort.signal.aborted) return
		const wait = ok ? this.#polling : Math.max(this.#polling, RETRY)
		if (wait) this.#timer = setTimeout(() => this.poll(), wait)
	}

	/** @param {string} command such as r1=1 */
	async send(command) {
		if (!this.#url) return
		this.#events.onLog('debug', `Sending: ${command}`)
		await this.#request(this.#loginForCommands ? `${this.#login}&${command}` : command)
	}

	/** The device answers commands with its state too */
	async #request(query) {
		try {
			const response = await fetch(query ? `${this.#url}?${query}` : this.#url, {
				signal: AbortSignal.any([this.#abort.signal, AbortSignal.timeout(TIMEOUT)]),
			})
			const body = await response.text()
			if (response.status === 401 || response.status === 403) {
				this.#events.onStatus(InstanceStatus.AuthenticationFailure, 'Check the username and password')
				return false
			}
			if (!response.ok) throw new Error(`HTTP ${response.status}`)
			this.#events.onStatus(InstanceStatus.Ok)
			this.#update(parseStatus(body))
			return true
		} catch (err) {
			if (this.#abort.signal.aborted) return false
			const reason = err.name === 'TimeoutError' ? 'The device does not answer' : err.cause?.message || err.message
			this.#events.onStatus(InstanceStatus.ConnectionFailure, reason)
			this.#events.onLog('debug', `Request failed: ${reason}`)
			return false
		}
	}

	#update(state) {
		const changed = Object.keys(state).some((tag) => state[tag] !== this.state[tag])
		if (!changed) return
		this.state = state
		this.#events.onChange()
	}
}

/** status.xml is a flat list of tags inside <Monitor> */
export function parseStatus(xml) {
	const tags = [...xml.matchAll(/<(\w+)>([^<]*)<\/\1>/g)]
	return Object.fromEntries(
		tags.map(([, tag, value]) => [tag, value.replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all).trim()]),
	)
}
