<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let submitting = $state(false);
	let wasValidated = $state(false);
</script>

<svelte:head>
	<title>Kontakta mig - Portfolio</title>
</svelte:head>

<main class="contact-page">
	<header>
		<h1 class="heading-primary">
			<span class="heading-primary--main">Kontakta mig</span>
		</h1>
		<p class="subtitle">Har du en fråga eller vill du samarbeta? Skicka ett meddelande!</p>
	</header>

	{#if form?.success}
		<div class="success-message">
			<h2>Tack för ditt meddelande!</h2>
			<p>Jag återkommer till dig så snart som möjligt.</p>
			{#if form.dummy}
				<p><small>(Obs: Ditt meddelande loggades till konsolen eftersom Resend API-nyckeln saknas)</small></p>
			{/if}
		</div>
	{:else}
		<form 
			method="POST" 
			action="?/send" 
			class:was-validated={wasValidated}
			novalidate
			use:enhance={() => {
				submitting = true;
				wasValidated = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
		>
			<div class="form-group">
				<label for="name">Namn</label>
				<div class="input-container">
					<input 
						type="text" 
						id="name" 
						name="name" 
						required 
						aria-required="true"
					/>
					<span class="error-icon" aria-hidden="true">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
							<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
						</svg>
					</span>
				</div>
				<p class="field-error-message">fältet är obligatoriskt</p>
			</div>

			<div class="form-group">
				<label for="email">E-post</label>
				<div class="input-container">
					<input 
						type="email" 
						id="email" 
						name="email" 
						required 
						aria-required="true"
					/>
					<span class="error-icon" aria-hidden="true">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
							<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
						</svg>
					</span>
				</div>
				<p class="field-error-message">ange en giltig e-postadress</p>
			</div>

			<div class="form-group">
				<label for="message">Meddelande</label>
				<div class="input-container">
					<textarea 
						id="message" 
						name="message" 
						required 
						rows="6" 
						aria-required="true"
					></textarea>
					<span class="error-icon" aria-hidden="true">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
							<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
						</svg>
					</span>
				</div>
				<p class="field-error-message">fältet är obligatoriskt</p>
			</div>

			{#if form?.error}
				<div class="server-error">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
					</svg>
					<span>{form.error}</span>
				</div>
			{/if}

			<button type="submit" disabled={submitting} class="btn-submit">
				{submitting ? 'Skickar...' : 'Skicka meddelande'}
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
		width: min(600px, 93.5vw);
		margin: 0 auto;
		display: flex;
		flex-direction: column;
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
</style>
