import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals: { supabase } }) => {
	const { data: project, error: dbError } = await supabase
		.from('projects')
		.select('*')
		.eq('slug', params.slug)
		.single();

	if (dbError || !project) {
		throw error(404, 'Project not found');
	}

	return { project };
};
