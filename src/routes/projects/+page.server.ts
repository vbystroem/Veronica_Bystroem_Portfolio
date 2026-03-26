import type { PageServerLoad } from './$types';
import cvContent from '$lib/content/cv.md?raw';

export const load: PageServerLoad = async ({ locals: { supabase } }) => {
	const { data: projects, error } = await supabase
		.from('projects')
		.select('*')
		.order('created_at', { ascending: false });

	if (error) {
		console.error('Error fetching projects:', error);
	}

	return {
		projects: projects || [],
		cv: cvContent
	};
};
