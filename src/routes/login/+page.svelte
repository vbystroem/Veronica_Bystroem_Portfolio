<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Behörighetskontroll - Portfolio Admin</title>
</svelte:head>

<main class="login-wrapper">
	<div class="login-card">
		<header class="login-card__header">
			<h1>Admin Dashboard</h1>
			<p>Logga in för att redigera projekt och skapa blogginlägg 😊</p>
		</header>
		
		<form action="?/github" method="POST" class="login-card__form">
			<button class="github-btn" type="submit">
				<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
					<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
				</svg>
				Logga in med Github
			</button>
			<span class="form-clarification">
				(Fast det kommer inte funka om du inte är jag...)
			</span>
		</form>

		{#if page.url.searchParams.has('error')}
			<div class="error-summary">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
					<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
				</svg>
				<p>Inloggningen misslyckades. Du är nog inte den du utger dig för att vara.</p>
			</div>
		{/if}
	</div>
</main>

<style>
	.login-wrapper {
		display: grid;
		place-items: center;
		min-height: 60vh;
		padding: 2rem;
	}

	.login-card {
		background: var(--white);
		border: 1px solid var(--grey-light);
		padding: 3rem 2rem;
		border-radius: 12px;
		max-width: 440px;
		width: 100%;
		text-align: center;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
	}

	.login-card__header {
		margin-bottom: 2.5rem;
	}

	h1 {
		font-family: "Funnel Display", sans-serif;
		font-size: 1.75rem;
		font-weight: 800;
		margin-bottom: 1rem;
		color: var(--black);
		line-height: 1.2;
	}

	p {
		color: var(--grey-mid);
		font-size: 1rem;
		line-height: 1.5;
	}

	.github-btn {
		background-color: var(--black);
		color: var(--white);
		border: none;
		padding: 0.875rem 1.75rem;
		font-size: 1rem;
		font-weight: 600;
		border-radius: 8px;
		cursor: pointer;
		transition: all 0.2s ease;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		width: 100%;
		margin-bottom: 1.25rem;
	}

	.github-btn:hover {
		background-color: #333;
		transform: scale(1.02);
	}

	.github-btn:active {
		transform: scale(0.98);
	}

	.form-clarification {
		display: block;
		font-size: 0.85rem;
		color: var(--grey-mid);
		font-style: italic;
		opacity: 0.8;
	}

	.error-summary {
		margin-top: 2rem;
		text-align: left;
	}

	.error-summary p {
		color: var(--error-red);
		font-size: 0.9rem;
		margin: 0;
	}

	@media (max-width: 480px) {
		.login-card {
			padding: 2rem 1.5rem;
		}
		
		h1 {
			font-size: 1.5rem;
		}
	}
</style>
