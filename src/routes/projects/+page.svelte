<script lang="ts">
  import { marked } from "marked";

  let { data } = $props();

  function wrapSectionsInDetails(md: string) {
    if (!md) return "";

    // Split by H1 headers at the start of lines
    const sections = md.split(/^# /m);
    let html = "";

    for (let i = 0; i < sections.length; i++) {
      const section = sections[i].trim();
      if (!section) continue;

      // Handle content before the first # if any
      if (i === 0 && !md.startsWith("# ")) {
        html += marked.parse(section);
        continue;
      }

      const lines = section.split(/\r?\n/);
      const title = lines[0].trim();
      const content = lines.slice(1).join("\n").trim();

      // Remove trailing HR (---) if it exists at the end of the section
      const cleanContent = content.replace(/\n---\s*$/, "").trim();

      // Parse both title and content
      // use parseInline for summary to allow bold/italic but no block elements
      const renderedTitle = marked.parseInline(title);
      const renderedContent = marked.parse(cleanContent);

      html += `<details class="cv-accordion">
				<summary class="cv-summary">${renderedTitle}</summary>
				<div class="cv-content">
					${renderedContent}
				</div>
			</details>\n`;
    }

    const finalHtml = html
      .replace(/<table/g, '<div class="table-container"><table')
      .replace(/<\/table>/g, "</table></div>");
    return finalHtml;
  }

  let rendered_cv = $derived(wrapSectionsInDetails(data.cv));
</script>

<svelte:head>
  <title>Hur? - Projects</title>
</svelte:head>

<main class="hub-page">
  <h1 class="heading-primary">
    <span class="heading-primary--main">CV & Projekt</span>
  </h1>

  <section class="cv-section">
    <div class="markdown-content">
      {@html rendered_cv}
    </div>
  </section>

  <h2 class="heading-secondary projects-heading">Mina Projekt</h2>
  <div class="card-grid">
    {#each data.projects as project}
      <a href="/projects/{project.slug}" class="hub-card">
        {#if project.image_url}
          <img src={project.image_url} alt="" class="card-img" />
        {/if}
        <div class="card-content">
          <h2>{project.title}</h2>
          <p>{project.description?.slice(0, 100)}...</p>
        </div>
      </a>
    {:else}
      <p>No projects to display.</p>
    {/each}
  </div>
</main>

<style>
  .hub-page {
    width: 100%;
    max-width: 1000px;
    margin: 2rem auto;
    padding: 0 2rem;
    scrollbar-gutter: stable;
  }

  .heading-primary {
    text-align: center;
    margin-bottom: 3rem;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2.5rem;
  }

  .hub-card {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    border: 1px solid var(--grey-midlight);
    border-radius: 12px;
    overflow: hidden;
    transition:
      transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275),
      box-shadow 0.3s ease;
    background-color: var(--white);
  }

  .hub-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
    border-color: var(--grey-midlight);
  }

  .card-img {
    margin: 0.5rem;
    border-radius: 0.5rem;
    aspect-ratio: 4 / 4;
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
    font-family: "Funnel Display", sans-serif;
    font-weight: 800;
    font-size: 1.75rem;
    line-height: 1.2;
    margin-bottom: 0.5rem;
    color: var(--black);
  }

  .card-content p {
    font-size: 1rem;
    line-height: 1.4;
    color: var(--grey-mid);
  }

  /* CV Markdown Styles */
  .cv-section {
    margin-block: 4rem;
    padding: 3rem 1rem;
    background-color: var(--grey-light);
    width: 100vw;
  }

  .projects-heading {
    text-align: center;
    margin-bottom: 2rem;
  }

  /* Accordion Styles */
  :global(.cv-accordion) {
    display: block;
    width: min(800px, 93.5vw);
    margin: 0 auto 1.5rem auto;
    border: 1px solid var(--grey-midlight);
    border-radius: 12px;
    background-color: var(--white);
    transition: all 0.3s ease;
    overflow: hidden;
  }

  :global(.cv-accordion[open]) {
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    border-color: var(--grey-midlight);
  }

  :global(.cv-summary) {
    display: flex;
    align-items: center;
    padding: 1.5rem 2rem;
    cursor: pointer;
    font-family: "Funnel Display", system-ui;
    font-weight: 800;
    font-size: clamp(1.5rem, 1rem + 1vw, 2rem);
    color: var(--black);
    list-style: none;
    position: relative;
    transition: background-color 0.2s;
  }

  :global(.cv-summary:hover) {
    background-color: var(--grey-lightest);
  }

  :global(.cv-summary::-webkit-details-marker) {
    display: none;
  }

  :global(.cv-summary::after) {
    content: "+";
    position: absolute;
    right: 2rem;
    font-family: sans-serif;
    font-size: 2rem;
    font-weight: 300;
    color: var(--grey-mid);
    transition: transform 0.3s ease;
  }

  :global(.cv-accordion[open] .cv-summary::after) {
    transform: rotate(45deg);
    color: var(--black);
  }

  :global(.cv-content) {
    padding: 0 2rem 2rem 2rem;
    border-top: 1px solid var(--grey-lightest);
  }
</style>
