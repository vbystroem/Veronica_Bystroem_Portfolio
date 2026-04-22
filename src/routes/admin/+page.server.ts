import { redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { session } = await locals.safeGetSession();
	// The layout already redirects if not logged in, but we can verify here if needed
	if (!session) {
		throw redirect(303, '/login');
	}

	const { supabase } = locals;

	const [projectsRes, postsRes] = await Promise.all([
		supabase.from('projects').select('*').order('sort_order', { ascending: true }),
		supabase.from('posts').select('*').order('created_at', { ascending: false })
	]);

	return {
		projects: projectsRes.data || [],
		posts: postsRes.data || []
	};
};

export const actions: Actions = {
	reorderProjects: async ({ request, locals: { supabase } }) => {
		const formData = await request.formData();
		const projectId = formData.get('projectId') as string;
		const direction = formData.get('direction') as 'up' | 'down';

		if (!projectId || !direction) return { success: false };

		// Fetch all projects ordered by sort_order
		const { data: projects } = await supabase
			.from('projects')
			.select('id, sort_order')
			.order('sort_order', { ascending: true });

		if (!projects) return { success: false };

		const currentIndex = projects.findIndex((p) => p.id === projectId);
		if (currentIndex === -1) return { success: false };

		const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

		if (targetIndex < 0 || targetIndex >= projects.length) return { success: false };

		const currentProject = projects[currentIndex];
		const targetProject = projects[targetIndex];

		// Swap sort_order
		const currentOrder = currentProject.sort_order;
		const targetOrder = targetProject.sort_order;

		// If orders are the same, we need to handle it by ensuring unique values
		// For now, let's assume they are unique as per migration.
		// If they aren't, swapping won't do much. 
		
		const { error: error1 } = await supabase
			.from('projects')
			.update({ sort_order: targetOrder })
			.eq('id', currentProject.id);

		const { error: error2 } = await supabase
			.from('projects')
			.update({ sort_order: currentOrder })
			.eq('id', targetProject.id);

		if (error1 || error2) {
			console.error('Error reordering projects:', error1 || error2);
			return { success: false };
		}

		return { success: true };
	}
};

