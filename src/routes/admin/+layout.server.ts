import { redirect } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession } }) => {
	const { session, user } = await safeGetSession();

	if (!session || !user) {
		throw redirect(303, '/login');
	}

	const adminEmail = env.ADMIN_EMAIL;

	// If ADMIN_EMAIL is set and the user doesn't match, or if it isn't set, block access
	/* if (!adminEmail || user.email !== adminEmail) {
		throw redirect(303, '/login?error=unauthorized');
	} */

	return {
		session,
		user
	};
};
