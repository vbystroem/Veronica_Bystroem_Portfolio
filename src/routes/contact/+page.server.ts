import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { Resend } from 'resend';
import { RESEND_API_KEY, ADMIN_EMAIL } from '$env/static/private';

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

export const actions: Actions = {
	send: async ({ request }) => {
		const formData = await request.formData();
		const name = formData.get('name')?.toString();
		const email = formData.get('email')?.toString();
		const message = formData.get('message')?.toString();

		if (!name || !email || !message) {
			return fail(400, { error: 'Vänligen fyll i alla obligatoriska fält' });
		}

		if (!resend) {
			console.log('--- SIMULERAD E-POSTSKICKNING ---');
			console.log(`Från: ${name} <${email}>`);
			console.log(`Till: ${ADMIN_EMAIL}`);
			console.log(`Meddelande: ${message}`);
			// Fallback if API key is not configured
			return { success: true, dummy: true };
		}

		try {
			const { error } = await resend.emails.send({
				from: 'Portfolio Kontaktformulär <onboarding@resend.dev>', // usually needs a verified domain, using their default for dev
				to: [ADMIN_EMAIL || 'veronica.bystroem@gmail.com'],
				subject: `Nytt meddelande från ${name} på din Portfolio`,
				replyTo: email,
				text: `Namn: ${name}\nE-post: ${email}\n\nMeddelande:\n${message}`,
			});

			if (error) {
				console.error('Resend Error:', error);
				return fail(500, { error: 'Ett fel uppstod när e-postmeddelandet skulle skickas via API:et' });
			}

			return { success: true };
		} catch (err) {
			console.error('Server Error:', err);
			return fail(500, { error: 'Ett internt serverfel uppstod vid sändning av e-post' });
		}
	}
};
