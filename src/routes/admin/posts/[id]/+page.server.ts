import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { slugify } from '$lib/utils/slugify';

export const load: PageServerLoad = async ({ params, locals: { supabase } }) => {
	const { data: post, error } = await supabase
		.from('posts')
		.select('*')
		.eq('id', params.id)
		.single();

	if (error || !post) {
		throw redirect(303, '/admin');
	}

	return { post };
};

export const actions: Actions = {
	update: async ({ request, params, locals: { supabase } }) => {
		const formData = await request.formData();
		const title = formData.get('title') as string;
		const content = formData.get('content') as string;
		const published = formData.get('published') === 'true';
		const image = formData.get('image') as File;

		if (!title) {
			return fail(400, { error: 'Title is required' });
		}

		let updateData: any = {
			title,
			content,
			published,
			slug: slugify(title)
		};

		// Handle image upload if provided
		if (image && image.size > 0) {
			const fileExt = image.name.split('.').pop();
			const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
			const filePath = `${fileName}`;

			const { error: uploadError } = await supabase.storage
				.from('project-media')
				.upload(filePath, image);

			if (uploadError) {
				return fail(500, { error: 'Failed to upload image' });
			}

			const { data: publicUrlData } = supabase.storage
				.from('project-media')
				.getPublicUrl(filePath);
			
			updateData.image_url = publicUrlData.publicUrl;
		}

		const { error } = await supabase
			.from('posts')
			.update(updateData)
			.eq('id', params.id);

		if (error) {
			if (error.code === '23505') {
				return fail(400, { error: 'A post with a similar title already exists.' });
			}
			return fail(500, { error: 'Database update failed' });
		}

		throw redirect(303, '/admin');
	},
	delete: async ({ params, locals: { supabase } }) => {
		const { error } = await supabase
			.from('posts')
			.delete()
			.eq('id', params.id);

		if (error) {
			return fail(500, { error: 'Failed to delete post' });
		}

		throw redirect(303, '/admin');
	}
};
