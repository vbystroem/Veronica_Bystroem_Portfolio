<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Varför? - Blog</title>
</svelte:head>

<main class="hub-page">
	<h1 class="heading-primary">
		<span class="heading-primary--main">Essay / Blog Posts</span>
	</h1>
	
	<div class="card-grid">
		{#each data.posts as post}
			<a href="/blog/{post.slug}" class="hub-card">
				{#if post.image_url}
					<img src={post.image_url} alt="" class="card-img" />
				{/if}
				<div class="card-content">
					<h3>{post.title}</h3>
					<p>Read more &rarr;</p>
				</div>
			</a>
		{:else}
			<p>No published articles yet or database error retrieving posts.</p>
		{/each}
	</div>
</main>



