<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>New Project - Admin</title>
</svelte:head>

<main class="form-container">
	<header>
		<h1>Add New Project</h1>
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

		<label for="description">Description</label>
		<textarea id="description" name="description" rows="4"></textarea>

		<label for="github_url">GitHub URL</label>
		<input type="url" id="github_url" name="github_url" />

		<label for="live_url">Live URL</label>
		<input type="url" id="live_url" name="live_url" />

		<label for="image">Project Image</label>
		<input type="file" id="image" name="image" accept="image/*" />

		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}

		<button type="submit" disabled={submitting}>
			{submitting ? 'Creating...' : 'Create Project'}
		</button>
	</form>
</main>

<style>
	.form-container {
		max-width: 600px;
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

	input, textarea {
		padding: 0.75rem;
		border: 1px solid var(--grey-light);
		border-radius: 4px;
		font-family: inherit;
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
