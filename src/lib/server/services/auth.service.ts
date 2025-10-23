import { err, fromPromise, ok, okAsync } from 'neverthrow';
import { BaseService } from './base.service';
import { prisma } from '$lib/server/core';
import { hash, verify } from '@node-rs/argon2';

export class AuthService extends BaseService {
	hashPassword(password: string) {
		return fromPromise(
			hash(password, {
				memoryCost: 19456, // 19 MiB
				timeCost: 2,
				outputLen: 32,
				parallelism: 1
			}),
			(error) => this.error('HASH_FAILED', 'Failed to hash password', { detail: error })
		);
	}

	login(username: string, password: string) {
		return fromPromise(
			prisma.user.findFirst({
				select: {
					id: true,
					password: true,
					username: true,
					email: true,
					firstName: true,
					lastName: true,
					createdAt: true,
					updatedAt: true
				},
				where: { OR: [{ username }, { email: username }] }
			}),
			(error) => this.error('DATABASE_ERROR', 'Database query failed', { detail: error })
		)
			.andThen((user) => {
				if (!user) {
					return err(this.error('INVALID_CREDENTIALS', 'Invalid username or password'));
				}
				return ok(user);
			})
			.andThen((user) =>
				fromPromise(verify(user.password, password), (error) =>
					this.error('PASSWORD_VERIFICATION_FAILED', 'Password verification failed', { detail: error })
				).map((isValid) => ({ user, isValid }))
			)
			.andThen(({ user, isValid }) => {
				if (!isValid) {
					return err(this.error('INVALID_CREDENTIALS', 'Invalid username or password'));
				}

				const { password: _, ...userWithoutPassword } = user;
				return ok(userWithoutPassword);
			});
	}

	register(username: string, email: string, password: string, firstName?: string, lastName?: string) {
		return this.hashPassword(password).andThen((hashedPassword) =>
			fromPromise(
				prisma.user.create({
					data: {
						username,
						email,
						password: hashedPassword,
						firstName,
						lastName
					},
					select: {
						id: true,
						username: true,
						email: true,
						firstName: true,
						lastName: true,
						createdAt: true,
						updatedAt: true
					}
				}),
				(error) => {
					if (error && typeof error === 'object' && 'code' in error) {
						if (error.code === 'P2002') {
							return this.error('USER_ALREADY_EXISTS', 'Username or email already exists');
						}
					}
					return this.error('USER_CREATE_FAILED', 'Failed to create user', { detail: error });
				}
			)
		);
	}
}
