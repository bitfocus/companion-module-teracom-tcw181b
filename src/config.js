export const DEFAULT_PORT = 80
export const DEFAULT_POLLING = 500
export const MIN_POLLING = 100

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the device',
			width: 8,
			default: '',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'httpPort',
			label: 'HTTP port',
			width: 4,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
		{
			type: 'textinput',
			id: 'username',
			label: 'Username',
			description: 'Leave the username and password empty if authentication is off on the device',
			width: 6,
			default: '',
		},
		{
			type: 'secret-text',
			id: 'password',
			label: 'Password',
			width: 6,
		},
		{
			type: 'checkbox',
			id: 'api_auth',
			label: 'XML/HTTP API authentication',
			description: 'Turn this on if it is enabled on the device',
			width: 6,
			default: false,
		},
		{
			type: 'number',
			id: 'apiPollInterval',
			label: 'Polling interval (ms)',
			description: '250 or more is recommended. 0 reads the state only at the start and after each action.',
			width: 6,
			default: DEFAULT_POLLING,
			min: 0,
			max: 3_600_000,
		},
	]
}
