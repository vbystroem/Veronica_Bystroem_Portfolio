import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { slugify } from '$lib/utils/slugify';

export const actions: Actions = {
	create: async ({ request, locals: { supabase } }) => {
		const formData = await request.formData();
		const title = formData.get('title') as string;
		const description = formData.get('description') as string;
		const content = formData.get('content') as string;
		const github_url = formData.get('github_url') as string;
		const live_url = formData.get('live_url') as string;
		const image = formData.get('image') as File;
		const screenshots = formData.getAll('screenshots') as File[];

		if (!title) {
			return fail(400, { error: 'Title is required' });
		}

		let image_url = null;

		// Handle image upload if provided
		if (image && image.size > 0) {
			const fileExt = image.name.split('.').pop();
			const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
			const filePath = `${fileName}`;

			const { error: uploadError } = await supabase.storage
				.from('project-media')
				.upload(filePath, image);

			if (uploadError) {
				console.error('Upload Error:', uploadError);
				return fail(500, { error: 'Failed to upload image to Supabase Storage' });
			}

			const { data: publicUrlData } = supabase.storage
				.from('project-media')
				.getPublicUrl(filePath);
			
			image_url = publicUrlData.publicUrl;
		}

		let screenshots_urls: string[] = [];
		if (screenshots && screenshots.length > 0) {
			for (const file of screenshots) {
				if (file.size === 0) continue;
				const fileExt = file.name.split('.').pop();
				const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
				const { error: uploadError } = await supabase.storage.from('project-media').upload(fileName, file);
				if (!uploadError) {
					const { data: publicData } = supabase.storage.from('project-media').getPublicUrl(fileName);
					screenshots_urls.push(publicData.publicUrl);
				}
			}
		}

		const slug = slugify(title);

		// Get max sort_order to place the new project at the end
		const { data: maxOrderData } = await supabase
			.from('projects')
			.select('sort_order')
			.order('sort_order', { ascending: false })
			.limit(1);

		const nextOrder = maxOrderData && maxOrderData.length > 0 ? (maxOrderData[0].sort_order || 0) + 1 : 1;

		const { error } = await supabase.from('projects').insert({
			title,
			description,
			content,
			github_url,
			live_url,
			image_url,
			slug,
			sort_order: nextOrder,
			screenshots: screenshots_urls.length > 0 ? screenshots_urls : null
		});

		if (error) {
			console.error('Insert Error:', error);
			if (error.code === '23505') {
				return fail(400, { error: 'A project with a similar title already exists. Please use a unique title.' });
			}
			return fail(500, { error: 'Database insert failed' });
		}

		throw redirect(303, '/admin?success=project-created');
	}
};
