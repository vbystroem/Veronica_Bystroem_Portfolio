<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>New Blog Post - Admin</title>
</svelte:head>

<main class="form-container">
	<header>
		<h1>Add New Blog Post</h1>
		<a href="/admin" class="back-link">← Back to Dashboard</a>
	</header>

	<form method="POST" action="?/create" use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	}} enctype="multipart/form-data">
		<label for="title">Title <span class="required">*</span></label>
		<input type="text" id="title" name="title" required />

		<label for="content">Markdown Content</label>
		<textarea id="content" name="content" rows="12"></textarea>

		<label for="image">Blog Image</label>
		<input type="file" id="image" name="image" accept="image/*" />

		<div class="checkbox-wrapper">
			<input type="checkbox" id="published" name="published" value="true" />
			<label for="published">Publish immediately</label>
		</div>

		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}

		<button type="submit" disabled={submitting}>
			{submitting ? 'Creating...' : 'Create Post'}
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

	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	label {
		font-weight: 600;
	}

	input[type="text"], textarea {
		padding: 0.75rem;
		border: 1px solid var(--grey-light);
		border-radius: 4px;
		font-family: inherit;
	}

	.checkbox-wrapper {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}

	.checkbox-wrapper label {
		font-weight: 400;
	}

	.required {
		color: red;
	}

	button {
		margin-top: 1rem;
		padding: 1rem;
		background: var(--grey-dark);
		color: var(--white);
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 1rem;
	}

	button:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.error {
		color: red;
		background: #ffebee;
		padding: 0.75rem;
		border-radius: 4px;
	}
</style>
