<script lang="ts">
	import { marked } from "marked";
	import LightboxGallery from "$lib/components/LightboxGallery.svelte";

	let { data } = $props();

	let parsedContent = $derived(data.project.content ? marked.parse(data.project.content) : "");
</script>

<svelte:head>
	<title>{data.project.title} - Portfolio</title>
</svelte:head>

<main class="project-view">
	{#if data.project.image_url}
		<img class="project-image" src={data.project.image_url} alt={data.project.title} />
	{/if}
	
	<h1 class="heading-primary">
		<span class="heading-primary--main">{data.project.title}</span>
	</h1>

	<section class="project-details">
		<div class="links">
			{#if data.project.live_url}
				<a href={data.project.live_url} target="_blank" class="btn">View Live</a>
			{/if}
			{#if data.project.github_url}
				<a href={data.project.github_url} target="_blank" class="btn">View on GitHub</a>
			{/if}
		</div>

		{#if data.project.description}
			<div class="description">
				<p>{data.project.description}</p>
			</div>
		{/if}

		{#if parsedContent}
			<div class="markdown-content project-markdown">
				{@html parsedContent}
			</div>
		{/if}

		<LightboxGallery images={data.project.screenshots} />
	</section>
</main>

<style>
	.project-view {
		max-width: 800px;
		margin: 2rem auto;
		padding: 0 2rem;
		text-align: center;
	}

	.project-image {
		max-width: 100%;
		border-radius: 8px;
		margin-bottom: 2rem;
		box-shadow: 0 4px 6px rgba(0,0,0,0.1);
	}

	.heading-primary {
		margin-bottom: 2rem;
	}

	.project-details {
		text-align: left;
		margin-top: 2rem;
	}

	.links {
		display: flex;
		gap: 1rem;
		margin-bottom: 2rem;
		justify-content: center;
	}

	.btn {
		display: inline-block;
		background: var(--grey-dark);
		color: var(--white);
		padding: 0.75rem 1.5rem;
		border-radius: 4px;
		text-decoration: none;
		font-weight: 600;
	}

	.btn:hover {
		background: var(--grey-mid);
	}

	.description p {
		font-size: 1.1rem;
		line-height: 1.6;
		color: var(--grey-dark);
		white-space: pre-wrap;
	}

	.project-markdown {
		margin-top: 3rem;
		margin-bottom: 3rem;
	}
</style>
