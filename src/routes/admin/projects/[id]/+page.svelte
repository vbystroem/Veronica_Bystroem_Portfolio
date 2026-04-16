<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let submitting = $state(false);
	let wasValidated = $state(false);
</script>

<svelte:head>
	<title>Redigera projekt - Admin</title>
</svelte:head>

<main class="form-container">
	<header>
		<h1>Redigera projekt: {data.project.title}</h1>
		<a href="/admin" class="back-link">← Tillbaka</a>
	</header>

	<form 
		method="POST" 
		action="?/update" 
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
				<input type="text" id="title" name="title" value={data.project.title} required />
				<span class="error-icon" aria-hidden="true">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
					</svg>
				</span>
			</div>
			<p class="field-error-message">fältet är obligatoriskt</p>
		</div>

		<div class="form-group">
			<label for="description">Beskrivning</label>
			<textarea id="description" name="description" rows="4">{data.project.description || ''}</textarea>
		</div>

		<div class="form-group">
			<label for="content">Markdown Innehåll (Lång beskrivning)</label>
			<textarea id="content" name="content" rows="10">{data.project.content || ''}</textarea>
		</div>

		<div class="form-group">
			<label for="github_url">GitHub-URL</label>
			<input type="url" id="github_url" name="github_url" value={data.project.github_url || ''} />
		</div>

		<div class="form-group">
			<label for="live_url">Live-URL</label>
			<input type="url" id="live_url" name="live_url" value={data.project.live_url || ''} />
		</div>

		<div class="form-group">
			<label for="image">Uppdatera projektbild (Huvudbild) (Lämna tom för att behålla nuvarande)</label>
			<input type="file" id="image" name="image" accept="image/*" />
			{#if data.project.image_url}
				<p class="current-image">Nuvarande bild: <a href={data.project.image_url} target="_blank">Visa</a></p>
			{/if}
		</div>

		<div class="form-group">
			<label for="screenshots">Lägg till nya skärmdumpar (Läggs till i befintligt galleri)</label>
			<input type="file" id="screenshots" name="screenshots" accept="image/*" multiple />
			{#if data.project.screenshots && data.project.screenshots.length > 0}
				<p class="current-image">Har {data.project.screenshots.length} skärmdumpar inlagda för närvarande.</p>
			{/if}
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
			{submitting ? 'Uppdaterar...' : 'Uppdatera projekt'}
		</button>
	</form>

	<form method="POST" action="?/delete" use:enhance onsubmit={(e) => {
		if (!confirm('Är du säker på att du vill ta bort det här projektet?')) e.preventDefault();
	}} class="danger-zone">
		<h2>Faro-zon</h2>
		<button type="submit" class="btn-danger">Ta bort projekt</button>
	</form>
</main>

<style>
	.form-container { max-width: 600px; margin: 2rem auto; padding: 0 2rem; }
	header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
	.back-link { color: var(--grey-mid); }
	
	.required { color: var(--error-red); }
	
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

	.current-image { font-size: 0.85rem; color: var(--grey-mid); margin-top: 0.25rem; }
	
	.danger-zone { margin-top: 3rem; padding-top: 2rem; border-top: 2px dashed #ffcdd2; }
	.danger-zone h2 { color: #d32f2f; margin-bottom: 1rem; }
	.danger-zone .btn-danger { background: #d32f2f; margin-top: 0; }
	
	.btn-danger {
		padding: 0.75rem 1.5rem;
		color: var(--white);
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-weight: 600;
	}
</style>
