import type { Handle } from '@sveltejs/kit';
import { Services } from '../services';

export const boot: Handle = ({ event, resolve }) => {
	event.locals.services = new Services();

	return resolve(event);
};
