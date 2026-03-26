import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { supabase } }) => {
	const { data: posts, error } = await supabase
		.from('posts')
		.select('*')
		.eq('published', true)
		.order('created_at', { ascending: false });

	if (error) {
		console.error('Error fetching blog posts:', error);
	}

	return {
		posts: posts || []
	};
};
