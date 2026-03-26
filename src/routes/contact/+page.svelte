<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Contact Me - Portfolio</title>
</svelte:head>

<main class="contact-page">
	<header>
		<h1 class="heading-primary">
			<span class="heading-primary--main">Let's Connect</span>
		</h1>
		<p class="subtitle">Have a question or want to work together? Leave a message!</p>
	</header>

	{#if form?.success}
		<div class="success-message">
			<h2>Thank you for your message!</h2>
			<p>I will get back to you as soon as possible.</p>
			{#if form.dummy}
				<p><small>(Note: Your message was logged to the console because the Resend API key is missing)</small></p>
			{/if}
		</div>
	{:else}
		<form method="POST" action="?/send" use:enhance={() => {
			submitting = true;
			return async ({ update }) => {
				await update();
				submitting = false;
			};
		}}>
			<div class="form-group">
				<label for="name">Your Name</label>
				<input type="text" id="name" name="name" required placeholder="Jane Doe" />
			</div>

			<div class="form-group">
				<label for="email">Your Email</label>
				<input type="email" id="email" name="email" required placeholder="jane@example.com" />
			</div>

			<div class="form-group">
				<label for="message">Message</label>
				<textarea id="message" name="message" required rows="6" placeholder="How can I help you?"></textarea>
			</div>

			{#if form?.error}
				<p class="error">{form.error}</p>
			{/if}

			<button type="submit" disabled={submitting} class="btn-submit">
				{submitting ? 'Sending...' : 'Send Message'}
			</button>
		</form>
	{/if}
</main>

<style>
	form {
		width: min(600px, 93.5vw);
	}

	.contact-page {
		margin: 4rem auto;
		padding: 0 2rem;
	}

	header {
		text-align: center;
		margin-bottom: 3rem;
	}

	.subtitle {
		font-size: 1.25rem;
		color: var(--grey-mid);
		margin-top: 1rem;
	}

	.success-message {
		text-align: center;
		padding: 3rem;
		background: #e8f5e9;
		border-radius: 8px;
		color: #2e7d32;
	}

	.success-message h2 {
		margin-bottom: 1rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	label {
		font-weight: 600;
	}

	input, textarea {
		padding: 1rem;
		border: 1px solid var(--grey-light);
		border-radius: 4px;
		font-family: inherit;
		font-size: 1rem;
	}

	input:focus, textarea:focus {
		outline: 2px solid var(--grey-mid);
		outline-offset: -1px;
	}

	.btn-submit {
		margin-top: 1rem;
		padding: 1rem;
		background: var(--grey-dark);
		color: var(--white);
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 1.1rem;
		font-weight: 600;
		transition: background 0.2s;
	}

	.btn-submit:hover:not(:disabled) {
		background: var(--black);
	}

	.btn-submit:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.error {
		color: red;
		background: #ffebee;
		padding: 1rem;
		border-radius: 4px;
	}
</style>
