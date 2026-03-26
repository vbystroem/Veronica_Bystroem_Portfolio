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

<style>
	.hub-page {
		max-width: 1000px;
		margin: 2rem auto;
		padding: 0 2rem;
	}

	.heading-primary {
		text-align: center;
		margin-bottom: 3rem;
	}

	.card-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 2.5rem;
	}

	.hub-card {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		color: inherit;
		border: 1px solid var(--grey-light);
		border-radius: 12px;
		overflow: hidden;
		transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
		background-color: var(--white);
	}

	.hub-card:hover {
		transform: translateY(-8px);
		box-shadow: 0 12px 24px rgba(0,0,0,0.12);
		border-color: var(--grey-midlight);
	}

	.card-img {
		width: 100%;
		aspect-ratio: 9 / 10;
		object-fit: cover;
		display: block;
		background-color: var(--grey-lightest);
	}

	.card-content {
		padding: 1.5rem;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.card-content h2 {
		font-family: 'Funnel Display', sans-serif;
		font-weight: 800;
		font-size: 1.75rem;
		line-height: 1.2;
		margin-bottom: 1rem;
		color: var(--black);
	}

	.card-content p {
		font-size: 0.75rem;
		color: var(--grey-mid);
		font-weight: 500;
	}
</style>
