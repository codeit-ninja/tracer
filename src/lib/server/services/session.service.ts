import { fromPromise } from 'neverthrow';
import { BaseService } from './base.service';
import { randomBytes } from 'node:crypto';

export class SessionService extends BaseService {
	create(userId: string) {
		return fromPromise(
			this.prisma.session.create({
				data: {
					userId,
					token: randomBytes(32).toString('hex'),
					expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
				}
			}),
			(error) => this.error('SESSION_CREATION_FAILED', 'Failed to create session', { detail: error })
		);
	}

	findByToken(token: string) {
		return fromPromise(
			this.prisma.session.findUnique({
				where: { token },
				include: { user: true }
			}),
			(error) => this.error('SESSION_RETRIEVAL_FAILED', 'Failed to retrieve session', { detail: error })
		);
	}

	delete(token: string) {
		return fromPromise(
			this.prisma.session.delete({
				where: { token }
			}),
			(error) => this.error('SESSION_DELETION_FAILED', 'Failed to delete session', { detail: error })
		);
	}

	deleteAllForUser(userId: string) {
		return fromPromise(
			this.prisma.session.deleteMany({
				where: { userId }
			}),
			(error) => this.error('USER_SESSIONS_DELETION_FAILED', 'Failed to delete user sessions', { detail: error })
		);
	}

	deleteExpired() {
		return fromPromise(
			this.prisma.session.deleteMany({
				where: { expiresAt: { lt: new Date() } }
			}),
			(error) =>
				this.error('EXPIRED_SESSIONS_DELETION_FAILED', 'Failed to delete expired sessions', { detail: error })
		);
	}
}
