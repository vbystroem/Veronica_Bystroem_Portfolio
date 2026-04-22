<script lang="ts">
	import { enhance } from '$app/forms';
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
					{#each data.projects as project, i}
						<li>
							<div class="reorder-controls">
								<form action="?/reorderProjects" method="POST" use:enhance>
									<input type="hidden" name="projectId" value={project.id} />
									<input type="hidden" name="direction" value="up" />
									<button type="submit" class="btn-reorder" disabled={i === 0} title="Flytta upp">
										↑
									</button>
								</form>
								<form action="?/reorderProjects" method="POST" use:enhance>
									<input type="hidden" name="projectId" value={project.id} />
									<input type="hidden" name="direction" value="down" />
									<button type="submit" class="btn-reorder" disabled={i === data.projects.length - 1} title="Flytta ner">
										↓
									</button>
								</form>
							</div>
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



