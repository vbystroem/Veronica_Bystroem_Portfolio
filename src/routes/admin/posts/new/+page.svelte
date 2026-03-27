<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let submitting = $state(false);
	let wasValidated = $state(false);
</script>

<svelte:head>
	<title>Nytt blogginlägg - Admin</title>
</svelte:head>

<main class="form-container">
	<header>
		<h1>Lägg till nytt blogginlägg</h1>
		<a href="/admin" class="back-link">← Tillbaka till instrumentpanelen</a>
	</header>

	<form 
		method="POST" 
		action="?/create" 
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
		enctype="multipart/form-data"
	>
		<div class="form-group">
			<label for="title">Titel <span class="required">*</span></label>
			<div class="input-container">
				<input type="text" id="title" name="title" required placeholder="Inläggets titel" />
				<span class="error-icon" aria-hidden="true">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
					</svg>
				</span>
			</div>
			<p class="field-error-message">fältet är obligatoriskt</p>
		</div>

		<div class="form-group">
			<label for="content">Markdown-innehåll <span class="required">*</span></label>
			<div class="input-container">
				<textarea id="content" name="content" required rows="12" placeholder="Skriv ditt inlägg här..."></textarea>
				<span class="error-icon" aria-hidden="true">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
					</svg>
				</span>
			</div>
			<p class="field-error-message">fältet är obligatoriskt</p>
		</div>

		<div class="form-group">
			<label for="image">Bloggbild</label>
			<input type="file" id="image" name="image" accept="image/*" />
		</div>

		<div class="checkbox-wrapper">
			<input type="checkbox" id="published" name="published" value="true" />
			<label for="published">Publicera omedelbart</label>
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
			{submitting ? 'Skapar...' : 'Skapa inlägg'}
		</button>
	</form>
</main>

<style>
	.form-container {
		max-width: 800px;
		margin: 2rem auto;
		padding: 0 2rem;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 2rem;
	}

	.back-link {
		color: var(--grey-mid);
	}

	.checkbox-wrapper {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin: 1rem 0;
	}

	.checkbox-wrapper label {
		font-weight: 500;
		margin-bottom: 0;
	}

	.checkbox-wrapper input {
		width: auto;
	}

	.required {
		color: var(--error-red);
	}

	.btn-submit {
		margin-top: 1rem;
		padding: 1rem;
		background: var(--grey-dark);
		color: var(--white);
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 1rem;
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
