<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Login - Portfolio Admin</title>
</svelte:head>

<main class="login-container">
	<h1>Admin Login</h1>
	<p>Sign in to access the dashboard.</p>
	
	<form action="?/github" method="POST">
		<button class="github-btn" type="submit">
			Login with GitHub
		</button>
	</form>

	{#if page.url.searchParams.has('error')}
		<p class="error">Authentication failed. Please try again.</p>
	{/if}
</main>

<style>
	.login-container {
		max-width: 400px;
		margin: 4rem auto;
		padding: 2rem;
		border: 1px solid var(--grey-light);
		border-radius: 8px;
		text-align: center;
		box-shadow: 0 4px 6px var(--shadow);
	}

	h1 {
		margin-bottom: 0.5rem;
	}

	p {
		margin-bottom: 2rem;
		color: var(--grey-mid);
	}

	.github-btn {
		background-color: var(--grey-dark);
		color: var(--white);
		border: none;
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		border-radius: 4px;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.github-btn:hover {
		background-color: var(--black);
	}

	.error {
		color: red;
		margin-top: 1rem;
	}
</style>
