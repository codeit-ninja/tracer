import type { Prisma } from '@prisma/client';
import { fromPromise } from 'neverthrow';
import { BaseService } from './base.service';

export class ProjectService extends BaseService {
	create(data: Prisma.ProjectCreateInput) {
		return fromPromise(this.db.project.create({ data }), (error) => {
			return this.error('PROJECT_CREATION_FAILED', 'A project with this name already exists.');
		});
	}

	getById(id: string) {
		return fromPromise(this.db.project.findUnique({ where: { id }, include: { traces: true } }), (error) =>
			this.error('PROJECT_RETRIEVAL_FAILED', 'Failed to retrieve project', { detail: error })
		);
	}

	getByName(name: string) {
		return fromPromise(this.db.project.findUnique({ where: { name } }), (error) =>
			this.error('PROJECT_RETRIEVAL_FAILED', 'Failed to retrieve project', { detail: error })
		);
	}

	getMany(args?: Prisma.ProjectFindManyArgs) {
		return fromPromise(this.db.project.findMany(args), (error) =>
			this.error('PROJECTS_RETRIEVAL_FAILED', 'Failed to retrieve projects', { detail: error })
		);
	}

	update(id: string, data: Prisma.ProjectUpdateInput) {
		return fromPromise(this.db.project.update({ where: { id }, data }), (error) =>
			this.error('PROJECT_UPDATE_FAILED', 'Failed to update project', { detail: error })
		);
	}

	delete(id: string) {
		return fromPromise(this.db.project.delete({ where: { id } }), (error) =>
			this.error('PROJECT_DELETION_FAILED', 'Failed to delete project', { detail: error })
		);
	}
}
