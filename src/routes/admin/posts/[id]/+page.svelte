<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let post = data.post;
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Edit Post - Admin</title>
</svelte:head>

<main class="form-container">
	<header>
		<h1>Edit Post: {post.title}</h1>
		<a href="/admin" class="back-link">← Back</a>
	</header>

	<form method="POST" action="?/update" use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	}} enctype="multipart/form-data">
		<label for="title">Title <span class="required">*</span></label>
		<input type="text" id="title" name="title" value={post.title} required />

		<label for="content">Markdown Content</label>
		<textarea id="content" name="content" rows="12">{post.content || ''}</textarea>

		<label for="image">Update Blog Image (Leaves current image if blank)</label>
		<input type="file" id="image" name="image" accept="image/*" />
		{#if post.image_url}
			<p class="current-image">Current Image: <a href={post.image_url} target="_blank">View</a></p>
		{/if}

		<div class="checkbox-wrapper">
			<input type="checkbox" id="published" name="published" value="true" checked={post.published} />
			<label for="published">Publish immediately</label>
		</div>

		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}

		<button type="submit" disabled={submitting}>
			{submitting ? 'Updating...' : 'Update Post'}
		</button>
	</form>

	<form method="POST" action="?/delete" use:enhance onsubmit={(e) => {
		if (!confirm('Are you sure you want to delete this post?')) e.preventDefault();
	}} class="danger-zone">
		<h2>Danger Zone</h2>
		<button type="submit" class="btn-danger">Delete Post</button>
	</form>
</main>

<style>
	.form-container { max-width: 800px; margin: 2rem auto; padding: 0 2rem; }
	header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
	.back-link { color: var(--grey-mid); }
	form { display: flex; flex-direction: column; gap: 1rem; }
	label { font-weight: 600; }
	input[type="text"], textarea { padding: 0.75rem; border: 1px solid var(--grey-light); border-radius: 4px; font-family: inherit; }
	.checkbox-wrapper { display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem; }
	.checkbox-wrapper label { font-weight: 400; }
	.required { color: red; }
	button { margin-top: 1rem; padding: 1rem; background: var(--grey-dark); color: var(--white); border: none; border-radius: 4px; cursor: pointer; font-size: 1rem; }
	button:disabled { opacity: 0.7; cursor: not-allowed; }
	.error { color: red; background: #ffebee; padding: 0.75rem; border-radius: 4px; }
	.current-image { font-size: 0.85rem; color: var(--grey-mid); margin-top: -0.5rem; }
	.danger-zone { margin-top: 3rem; padding-top: 2rem; border-top: 2px dashed #ffcdd2; }
	.danger-zone h2 { color: #d32f2f; margin-bottom: 1rem; }
	.btn-danger { background: #d32f2f; margin-top: 0; }
</style>
