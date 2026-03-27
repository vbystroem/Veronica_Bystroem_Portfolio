<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Admin-instrumentpanel - Portfolio</title>
</svelte:head>

<main class="admin-container">
	<header class="admin-header">
		<h1>Admin-instrumentpanel</h1>
		<div class="user-info">
			<span class="login-status">Inloggad som <strong>{data.user.email}</strong></span>
			<form action="/auth/logout" method="POST" class="logout-form">
				<button type="submit" class="logout-btn">Logga ut</button>
			</form>
		</div>
	</header>

	<section class="dashboard-content">
		<div class="actions">
			<div class="admin-card">
				<div class="card-header">
					<h2>Redigera projekt</h2>
					<p>Lägg till, redigera eller ta bort portföljprojekt.</p>
				</div>
				<a href="/admin/projects/new" class="admin-btn-primary">Lägg till nytt projekt</a>
				
				<ul class="item-list">
					{#each data.projects as project}
						<li>
							<span class="item-title">{project.title}</span>
							<a href="/admin/projects/{project.id}" class="btn-small">Redigera</a>
						</li>
					{/each}
				</ul>
			</div>
			<div class="admin-card">
				<div class="card-header">
					<h2>Redigera blogginlägg</h2>
					<p>Skriv och publicera nya inlägg.</p>
				</div>
				<a href="/admin/posts/new" class="admin-btn-primary">Lägg till nytt inlägg</a>
				
				<ul class="item-list">
					{#each data.posts as post}
						<li>
							<span class="item-title">{post.title}</span>
							<a href="/admin/posts/{post.id}" class="btn-small">Redigera</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>
</main>

<style>
	.admin-container {
		display: block; /* Override global main flex center */
		width: 100%;
		max-width: 1200px;
		margin: 2rem auto;
		padding: 0 2rem;
	}

	.admin-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap; /* Prevent escaping */
		gap: 1.5rem;
		margin-bottom: 2.5rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--grey-light);
	}

	.admin-header h1 {
		margin: 0;
		font-size: clamp(1.5rem, 4vw, 2rem);
	}

	.user-info {
		font-size: 0.9rem;
		color: var(--grey-mid);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
	}

	.login-status {
		word-break: break-all;
	}

	.login-status strong {
		color: var(--black);
	}

	.logout-form {
		margin: 0;
	}

	.logout-btn {
		background: none;
		border: 1px solid var(--grey-light);
		padding: 0.4rem 0.8rem;
		border-radius: 6px;
		cursor: pointer;
		font-size: 0.85rem;
		font-weight: 500;
		transition: all 0.2s ease;
	}

	.logout-btn:hover {
		background: var(--grey-light);
		color: var(--black);
		border-color: var(--grey-mid);
	}

	.welcome-text {
		color: var(--grey-mid);
		font-size: 1.1rem;
		margin-bottom: 2rem;
	}

	.actions {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 350px), 1fr)); /* Prevent grid overflow */
		gap: 2rem;
	}

	.admin-card {
		border: 1px solid var(--grey-light);
		padding: 2rem;
		border-radius: 12px;
		box-shadow: 0 4px 6px rgba(0,0,0,0.02);
		display: flex;
		flex-direction: column;
		transition: transform 0.2s ease, box-shadow 0.2s ease;
		background-color: var(--white);
	}

	.admin-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 12px 24px rgba(0,0,0,0.06);
	}

	.card-header {
		margin-bottom: 1.5rem;
		flex-grow: 1; /* Allow content to push down the button if needed */
	}

	.admin-card h2 {
		margin: 0 0 0.5rem 0;
		font-size: 1.5rem;
		color: var(--black);
	}

	.admin-card p {
		margin: 0;
		color: var(--grey-mid);
		line-height: 1.5;
	}

	.admin-btn-primary {
		display: inline-block;
		background: var(--black);
		color: var(--white);
		padding: 0.75rem 1.5rem;
		border-radius: 6px;
		text-decoration: none;
		font-weight: 500;
		text-align: center;
		transition: background-color 0.2s ease, transform 0.1s ease;
	}
	
	.admin-btn-primary:hover {
		background: var(--grey-dark);
	}
	
	.admin-btn-primary:active {
		transform: scale(0.98);
	}

	.item-list {
		margin: 2rem 0 0 0;
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
	}

	.item-list li {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem 0;
		border-bottom: 1px solid var(--grey-light);
		gap: 1rem;
	}

	.item-list li:last-child {
		border-bottom: none;
		padding-bottom: 0;
	}

	.item-title {
		font-weight: 500;
		overflow-wrap: break-word; /* Prevent text clipping/escaping */
		word-break: break-word;
		flex: 1;
		min-width: 0; /* Important for flex child truncation */
		line-height: 1.4;
	}

	.btn-small {
		background: none;
		border: 1px solid var(--grey-light);
		padding: 0.4rem 0.8rem;
		border-radius: 6px;
		font-size: 0.85rem;
		font-weight: 500;
		text-decoration: none;
		color: var(--grey-dark);
		transition: all 0.2s ease;
		white-space: nowrap; /* Prevent button text breaking */
	}

	.btn-small:hover {
		background: var(--grey-light);
		color: var(--black);
		border-color: var(--grey-mid);
	}

	@media (max-width: 768px) {
		.admin-container {
			padding: 0 1.5rem;
			margin: 1.5rem auto;
		}

		.admin-card {
			padding: 1.5rem;
		}

		.actions {
			gap: 1.5rem;
		}
	}
</style>
