import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Tcw181b, parseStatus } from '../src/device.js'
import { UpgradeScripts } from '../src/upgrades.js'

const XML =
	'<Monitor>\r\n<Device>TCW181B-CM</Device>\r\n<Relay1Description>Lamp &amp; fan</Relay1Description>\r\n<Relay1>in pulse</Relay1>\r\n</Monitor>'

test('reads the state', () => {
	assert.deepEqual(parseStatus(XML), { Device: 'TCW181B-CM', Relay1Description: 'Lamp & fan', Relay1: 'in pulse' })
})

test('sends the login the way the manual describes', async (t) => {
	const urls = []
	t.mock.method(globalThis, 'fetch', async (url) => {
		urls.push(url.replace('http://10.0.0.1:80/status.xml', ''))
		return new Response(XML)
	})
	const events = { onStatus: () => {}, onLog: () => {}, onChange: () => {} }
	const run = async (options) => {
		const device = new Tcw181b({ host: '10.0.0.1', port: 80, polling: 0, ...options }, events)
		await device.poll()
		await device.send('r1=1')
		assert.equal(device.state.Relay1, 'in pulse')
		return urls.splice(0)
	}
	const login = { username: 'admin', password: 'a&b' }
	assert.deepEqual(await run({ apiAuth: false }), ['', '?r1=1'])
	assert.deepEqual(await run({ apiAuth: true, ...login }), ['?a=admin:a%26b', '?a=admin:a%26b&r1=1'])
	// Only the web pages have a login
	assert.deepEqual(await run({ apiAuth: false, ...login }), ['?a=admin:a%26b', '?r1=1'])
})

test('settings are converted', () => {
	const config = { host: '10.0.0.1', httpPort: '8080', apiPollInterval: '0', username: 'admin', password: 'pw' }
	const result = UpgradeScripts[1]({ currentConfig: {} }, { config, secrets: null })
	assert.deepEqual(result.updatedConfig, { host: '10.0.0.1', httpPort: 8080, apiPollInterval: 0, username: 'admin' })
	assert.deepEqual(result.updatedSecrets, { password: 'pw' })
})
