// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Error {
			type: string;
			message: string;
			meta: Record<string, any> | undefined;
		}
		interface Locals {
			services: import('./lib/server/services').Services;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

declare module '*.zmodel' {
	const content: string;
	export default content;
}

export {};
