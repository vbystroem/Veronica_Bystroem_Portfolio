import { redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { safeGetSession } }) => {
	const { session } = await safeGetSession();

	// if the user is already logged in return them to the admin dashboard
	if (session) {
		throw redirect(303, '/admin');
	}
};

export const actions: Actions = {
	github: async ({ locals: { supabase }, url }) => {
		const { data, error } = await supabase.auth.signInWithOAuth({
			provider: 'github',
			options: {
				redirectTo: `${url.origin}/auth/callback?next=/admin`
			}
		});

		if (data.url) {
			throw redirect(303, data.url);
		}

		throw redirect(303, '/login?error=oauth-failed');
	}
};
