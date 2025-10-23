import { sequence } from '@sveltejs/kit/hooks';
import { boot } from '$lib/server/middlewares/boot';
import { auth } from '$lib/server/middlewares/auth';

export const handle = sequence(boot, auth);
