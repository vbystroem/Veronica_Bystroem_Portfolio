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
    <div class="markdown-content cv-markdown">
      {@html rendered_cv}
    </div>
  </section>

  <h2 class="heading-secondary projects__h2">Mina Projekt</h2>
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
