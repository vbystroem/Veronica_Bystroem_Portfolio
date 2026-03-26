<script lang="ts">
	import snarkdown from 'snarkdown';
	
	let { data } = $props();
	let post = data.post;
	let rendered_content = $derived(post.content ? snarkdown(post.content) : '');
</script>

<svelte:head>
	<title>{post.title} - Portfolio Blog</title>
</svelte:head>

<main>
	{#if post.image_url}
		<img class="big-img" src={post.image_url} alt="" />
	{/if}

	<h1 class="heading-primary">
		<span class="heading-primary--main">{post.title}</span>
	</h1>

	<section class="essay">
		<div class="essay__textbox">
			<!-- We wrap in a div and use CSS to apply paragraph styles to parsed content -->
			<div class="markdown-content">
				{@html rendered_content}
			</div>
		</div>
	</section>
</main>

<style>
	/* Global rules for markdown content to match Varför's styles */
	:global(.markdown-content p) {
		font-family: inherit;
		font-size: inherit;
		color: inherit;
		margin-bottom: 2rem;
		/* mimicking .paragraph */
		font-size: 1.25rem;
		line-height: 1.5;
	}

	:global(.markdown-content a) {
		text-decoration: underline;
		font-weight: 600;
	}

	:global(.markdown-content em) {
		font-style: italic;
	}

	:global(.markdown-content br) {
		display: block;
		margin: 1.2rem 0;
		content: "";
	}
</style>
