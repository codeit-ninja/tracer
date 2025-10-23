import { getRequestEvent } from '$app/server';
import { prisma } from '../core';

export class BaseService {
	constructor(readonly ctx = getRequestEvent()) {}

	/**
	 * Standardized error response
	 *
	 * @param type - A string representing the type of error
	 * @param message - A descriptive error message
	 * @param meta - Optional additional metadata about the error
	 * @returns An object representing the error response
	 */
	error(type: string, message: string, meta?: Record<string, any>) {
		return {
			type,
			message,
			meta
		};
	}

	/**
	 * Prisma client instance
	 *
	 * @returns Prisma client instance
	 */
	public get prisma() {
		return prisma;
	}
}
