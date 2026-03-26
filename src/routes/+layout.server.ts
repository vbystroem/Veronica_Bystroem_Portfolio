import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession }, depends }) => {
	// Re-run the load function when 'supabase:auth' is invalidated
	depends('supabase:auth');

	const { session } = await safeGetSession();

	return {
		session
	};
};
