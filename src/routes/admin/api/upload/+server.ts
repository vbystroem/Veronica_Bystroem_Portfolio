import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals: { supabase, safeGetSession } }) => {
	console.log("[api/upload] Received upload request.");
	const { session } = await safeGetSession();
	
	if (!session) {
		console.log("[api/upload] Session is null! Returning 403.");
		return json({ error: 'Unauthorized' }, { status: 403 });
	}

	console.log("[api/upload] User authenticated:", session.user.email);
	const formData = await request.formData();
	const file = formData.get('file') as File;

	if (!file || file.size === 0) {
		console.log("[api/upload] No file provided or size 0.");
		return json({ error: 'No file provided' }, { status: 400 });
	}
	console.log(`[api/upload] File received: ${file.name}, size: ${file.size}`);

	const fileExt = file.name.split('.').pop();
	const fileName = `inline-${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

	const { error: uploadError } = await supabase.storage
		.from('project-media')
		.upload(fileName, file);

	if (uploadError) {
		console.error("Supabase upload error:", uploadError);
		return json({ error: `Upload failed: ${uploadError?.message || uploadError}` }, { status: 500 });
	}

	const { data } = supabase.storage
		.from('project-media')
		.getPublicUrl(fileName);

	return json({ url: data.publicUrl });
};
