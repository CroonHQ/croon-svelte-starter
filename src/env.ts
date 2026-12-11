import { defineEnvVars } from '@sveltejs/kit/env';

/** Fails the build at once, naming the variable, when it is not set. */
function required(name: string) {
	return (value: string | undefined): string => {
		if (!value) throw new Error(`Set ${name}: see .env.example`);

		return value;
	};
}

// Private unless they say otherwise: only server modules can import them.
export const variables = defineEnvVars({
	CROON_URL: {
		description: 'Your Croon installation, without a trailing slash.',
		schema: required('CROON_URL')
	},
	CROON_CONTENT_TOKEN: {
		description: 'A read token from Croon, used only while the site builds.',
		schema: required('CROON_CONTENT_TOKEN')
	}
});
