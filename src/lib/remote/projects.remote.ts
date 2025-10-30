import { form, getRequestEvent, query } from '$app/server';
import { projectSchema } from '$lib/schema/project.schema';
import { error } from 'console';
import { z } from 'zod/v4';

export const getProjects = query(
	z
		.object({
			page: z.number().min(1).default(1).optional(),
			pageSize: z.number().min(1).max(100).default(25).optional()
		})
		.optional(),
	async () => {
		const { locals } = getRequestEvent();

		const projects = await locals.services.projects().getMany();

		if (projects.isErr()) {
			return error(500, projects.error);
		}

		return projects.value;
	}
);

export const createProject = form(
	z.object({
		name: z
			.string()
			.min(3)
			.max(100)
			.refine(
				async (val) => {
					const { locals } = getRequestEvent();
					const existingProject = await locals.services.projects().getByName(val);
					return existingProject.isErr() || !existingProject.value;
				},
				{ message: 'A project with this name already exists.' }
			),
		description: z.string().max(500).optional()
	}),
	async (data) => {
		const { locals } = getRequestEvent();

		const project = await locals.services.projects().create(data);

		if (project.isErr()) {
			return {
				success: false,
				error: project.error
			};
		}

		return {
			success: true,
			project: project.value
		};
	}
);
