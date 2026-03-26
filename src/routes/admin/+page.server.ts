import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	const { session } = await locals.safeGetSession();
	// The layout already redirects if not logged in, but we can verify here if needed
	if (!session) {
		throw redirect(303, '/login');
	}

	const { supabase } = locals;

	const [projectsRes, postsRes] = await Promise.all([
		supabase.from('projects').select('*').order('created_at', { ascending: false }),
		supabase.from('posts').select('*').order('created_at', { ascending: false })
	]);

	return {
		projects: projectsRes.data || [],
		posts: postsRes.data || []
	};
};
