<script lang="ts">
	import snarkdown from 'snarkdown';
	
	let { data } = $props();
	let rendered_content = $derived(data.post.content ? snarkdown(data.post.content) : '');
</script>

<svelte:head>
	<title>{data.post.title} - Portfolio Blog</title>
</svelte:head>

<main>
	{#if data.post.image_url}
		<img class="big-img" src={data.post.image_url} alt="" />
	{/if}

	<h1 class="heading-primary">
		<span class="heading-primary--main">{data.post.title}</span>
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



