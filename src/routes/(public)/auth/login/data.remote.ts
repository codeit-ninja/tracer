import { form, getRequestEvent } from '$app/server';
import { loginSchema } from '$lib/schema/auth.schema';

export const login = form(loginSchema, async (data) => {
	const { locals, cookies } = getRequestEvent();
	const user = await locals.services.auth().login(data.username, data.password);

	if (user.isErr()) {
		return {
			success: false,
			error: user.error
		};
	}

	const session = await locals.services.session().create(user.value.id);

	if (session.isErr()) {
		return {
			success: false,
			error: session.error
		};
	}

	cookies.set('sid', session.value.token, {
		httpOnly: true,
		secure: true,
		sameSite: 'lax',
		path: '/'
	});

	return {
		success: true,
		user: user.value,
		session: session.value
	};
});
