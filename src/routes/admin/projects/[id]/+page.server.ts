import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import { slugify } from '$lib/utils/slugify';

export const load: PageServerLoad = async ({ params, locals: { supabase } }) => {
	const { data: project, error } = await supabase
		.from('projects')
		.select('*')
		.eq('id', params.id)
		.single();

	if (error || !project) {
		throw redirect(303, '/admin');
	}

	return { project };
};

export const actions: Actions = {
	update: async ({ request, params, locals: { supabase } }) => {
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

		let updateData: any = {
			title,
			description,
			content,
			github_url,
			live_url,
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

		if (screenshots_urls.length > 0) {
			const { data: currentProject } = await supabase.from('projects').select('screenshots').eq('id', params.id).single();
			const currentScreenshots = currentProject?.screenshots || [];
			updateData.screenshots = [...currentScreenshots, ...screenshots_urls];
		}

		const { error } = await supabase
			.from('projects')
			.update(updateData)
			.eq('id', params.id);

		if (error) {
			if (error.code === '23505') {
				return fail(400, { error: 'A project with a similar title already exists.' });
			}
			return fail(500, { error: 'Database update failed' });
		}

		throw redirect(303, '/admin');
	},
	delete: async ({ params, locals: { supabase } }) => {
		const { error } = await supabase
			.from('projects')
			.delete()
			.eq('id', params.id);

		if (error) {
			return fail(500, { error: 'Failed to delete project' });
		}

		throw redirect(303, '/admin');
	}
};
