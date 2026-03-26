import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals: { supabase } }) => {
	const { data: post, error: dbError } = await supabase
		.from('posts')
		.select('*')
		.eq('slug', params.slug)
		.single();

	if (dbError || !post) {
		throw error(404, 'Blog post not found');
	}

	// We can choose to render markdown on the server or on the client.
	// We will pass the raw content to the client and let a component or just render it, 
	// but it's often easier to just pass the string to the page.

	return { post };
};
