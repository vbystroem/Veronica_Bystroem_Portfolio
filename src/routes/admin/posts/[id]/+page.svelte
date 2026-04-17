<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let submitting = $state(false);
	let wasValidated = $state(false);
</script>

<svelte:head>
	<title>Redigera inlägg - Admin</title>
</svelte:head>

<main class="form-container">
	<header>
		<h1>Redigera inlägg: {data.post.title}</h1>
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
				<input type="text" id="title" name="title" value={data.post.title} required />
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
				<textarea id="content" name="content" required rows="12">{data.post.content || ''}</textarea>
				<span class="error-icon" aria-hidden="true">
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
						<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
					</svg>
				</span>
			</div>
			<p class="field-error-message">fältet är obligatoriskt</p>
		</div>

		<div class="form-group">
			<label for="image">Uppdatera bloggbild (Lämna tom för att behålla nuvarande)</label>
			<input type="file" id="image" name="image" accept="image/*" />
			{#if data.post.image_url}
				<p class="current-image">Nuvarande bild: <a href={data.post.image_url} target="_blank">Visa</a></p>
			{/if}
		</div>

		<div class="checkbox-wrapper">
			<input type="checkbox" id="published" name="published" value="true" checked={data.post.published} />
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
			{submitting ? 'Uppdaterar...' : 'Uppdatera inlägg'}
		</button>
	</form>

	<form method="POST" action="?/delete" use:enhance onsubmit={(e) => {
		if (!confirm('Är du säker på att du vill ta bort det här inlägget?')) e.preventDefault();
	}} class="danger-zone">
		<h2>Faro-zon</h2>
		<button type="submit" class="btn-danger">Ta bort inlägg</button>
	</form>
</main>



