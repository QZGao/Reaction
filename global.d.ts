declare global {
	namespace mw {
		interface ApiOptions {
			userAgent?: string;
		}
	}

	interface UjsReactionConfig {
		blacklist?: boolean;
	}

	interface Window {
		ujsReactionConfirmedRequired?: boolean;
		ujsReactionConfig?: UjsReactionConfig;
	}
}

export { };
