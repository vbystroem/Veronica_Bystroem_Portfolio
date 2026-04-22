import type { PageServerLoad } from './$types';
import cvContent from '$lib/content/cv.md?raw';

export const load: PageServerLoad = async ({ locals: { supabase } }) => {
	const { data: projects, error } = await supabase
		.from('projects')
		.select('*')
		.order('sort_order', { ascending: true });

	if (error) {
		console.error('Error fetching projects:', error);
	}

	return {
		projects: projects || [],
		cv: cvContent
	};
};
