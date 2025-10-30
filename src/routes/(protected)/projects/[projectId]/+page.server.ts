import { error } from '@sveltejs/kit';

export const load = async ({ params, locals }) => {
	const projectResult = await locals.services.projects().getById(params.projectId);

	if (projectResult.isErr()) {
		error(404, projectResult.error);
	}

	if (!projectResult.value) {
		error(404, {
			message: 'Project not found',
			meta: { projectId: params.projectId },
			type: 'NOT_FOUND'
		});
	}

	return {
		project: projectResult.value
	};
};
