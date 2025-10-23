import { redirect, type Handle } from '@sveltejs/kit';

export const auth: Handle = async ({ event, resolve }) => {
	const sessionToken = event.cookies.get('sid');

	if (event.route.id?.startsWith('/(protected)') && !sessionToken) {
		throw redirect(303, '/auth/login');
	}

	return resolve(event);
};
