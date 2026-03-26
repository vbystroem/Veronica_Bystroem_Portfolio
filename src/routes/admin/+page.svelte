<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Admin Dashboard - Portfolio</title>
</svelte:head>

<main class="admin-container">
	<header>
		<h1>Admin Dashboard</h1>
		<div class="user-info">
			Logged in as <strong>{data.user.email}</strong>
			<form action="/auth/logout" method="POST" style="display:inline;">
				<button type="submit" class="logout-btn">Logout</button>
			</form>
		</div>
	</header>

	<section class="dashboard-content">
		<p>Welcome to the admin area. Use this dashboard to manage your portfolio.</p>
		<div class="actions">
			<div class="card">
				<h2>Manage Projects</h2>
				<p>Add, edit, or remove portfolio projects.</p>
				<br/>
				<a href="/admin/projects/new" class="btn btn-primary">Add New Project</a>
				
				<ul class="item-list">
					{#each data.projects as project}
						<li>
							<span>{project.title}</span>
							<a href="/admin/projects/{project.id}" class="btn-small">Edit</a>
						</li>
					{/each}
				</ul>
			</div>
			<div class="card">
				<h2>Manage Blog Posts</h2>
				<p>Write and publish new articles.</p>
				<br/>
				<a href="/admin/posts/new" class="btn btn-primary">Add New Post</a>
				
				<ul class="item-list">
					{#each data.posts as post}
						<li>
							<span>{post.title}</span>
							<a href="/admin/posts/{post.id}" class="btn-small">Edit</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>
</main>

<style>
	.admin-container {
		max-width: 1200px;
		margin: 2rem auto;
		padding: 0 2rem;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 2rem;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--grey-light);
	}

	.user-info {
		font-size: 0.9rem;
		color: var(--grey-mid);
	}

	.logout-btn {
		margin-left: 1rem;
		background: none;
		border: 1px solid var(--grey-mid);
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
		cursor: pointer;
	}

	.logout-btn:hover {
		background: var(--grey-light);
		color: var(--black);
	}

	.actions {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 1.5rem;
		margin-top: 2rem;
	}

	.card {
		border: 1px solid var(--grey-light);
		padding: 1.5rem;
		border-radius: 8px;
		box-shadow: 0 2px 4px rgba(0,0,0,0.05);
	}

	.card h2 {
		margin-bottom: 0.5rem;
		font-size: 1.25rem;
	}

	.card p {
		color: var(--grey-mid);
	}

	.btn-primary {
		display: inline-block;
		background: var(--grey-dark);
		color: var(--white);
		padding: 0.5rem 1rem;
		border-radius: 4px;
		text-decoration: none;
	}

	.item-list {
		margin-top: 1.5rem;
		list-style: none;
		padding: 0;
	}

	.item-list li {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.75rem 0;
		border-bottom: 1px solid var(--grey-light);
	}

	.btn-small {
		background: none;
		border: 1px solid var(--grey-mid);
		padding: 0.25rem 0.5rem;
		border-radius: 4px;
		font-size: 0.85rem;
		text-decoration: none;
		color: inherit;
	}

	.btn-small:hover {
		background: var(--grey-light);
	}
</style>
