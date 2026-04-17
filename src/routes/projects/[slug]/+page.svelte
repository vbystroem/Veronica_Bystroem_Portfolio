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


		{#if parsedContent}
			<div class="markdown-content project-markdown">
				{@html parsedContent}
			</div>
		{/if}

		<LightboxGallery images={data.project.screenshots} />
	</section>
</main>



