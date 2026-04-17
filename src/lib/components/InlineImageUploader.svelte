<script lang="ts">
  let uploading = $state(false);
  let uploadError = $state("");
  let uploadedUrl = $state("");
  let fileInput: HTMLInputElement;

  async function handleFileSelected() {
    if (!fileInput.files || fileInput.files.length === 0) return;

    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("file", file);

    uploading = true;
    uploadError = "";
    uploadedUrl = "";

    try {
      const response = await fetch("/admin/api/upload", {
        method: "POST",
        body: formData,
        credentials: "include"
      });

      let result;
      const text = await response.text();
      try {
        result = JSON.parse(text);
      } catch (e) {
        throw new Error(`Server returned invalid response. Status: ${response.status}. Content: ${text.substring(0, 50)}`);
      }

      if (!response.ok) {
        throw new Error(result.error || "Failed to upload image");
      }

      uploadedUrl = result.url;
    } catch (err: any) {
      console.error(err);
      uploadError = err.message || "Ett oväntat fel uppstod vid uppladdning";
    } finally {
      uploading = false;
      // Reset input so the same file could be selected again if needed
      if (fileInput) fileInput.value = "";
    }
  }

  function copyToClipboard() {
    if (!uploadedUrl) return;
    const markdown = `![Beskrivning av bilden](${uploadedUrl})`;
    navigator.clipboard.writeText(markdown).then(() => {
      // Optional: Add a small toast or visual feedback here
      alert("Kopierad till urklipp!");
    }).catch(() => {
      alert("Kunde inte kopiera. Vänligen kopiera texten manuellt.");
    });
  }
</script>

<div class="inline-uploader">
  <div class="uploader-header">
    <strong>Ladda upp bild för Markdown</strong>
    <p class="help-text">Ladda upp en bild här för att få en kodsnutt du kan klistra in i Markdown-innehållet ovan.</p>
  </div>

  <div class="uploader-body">
    <div class="upload-controls">
      <input 
        type="file" 
        accept="image/*" 
        bind:this={fileInput}
        disabled={uploading}
        class="file-input"
      />
      <button 
        type="button" 
        on:click={handleFileSelected} 
        disabled={uploading} 
        class="btn-inline-upload"
      >
        {uploading ? 'Laddar upp...' : 'Ladda upp och få Markdown-kod'}
      </button>
    </div>
    
    {#if uploading}
      <p class="status-msg">Laddar upp...</p>
    {/if}
    
    {#if uploadError}
      <p class="error-msg">{uploadError}</p>
    {/if}
    
    {#if uploadedUrl}
      <div class="result">
        <p class="success-msg">Bild uppladdad! Kopiera koden nedan och klistra in i din text:</p>
        <div class="copy-box">
          <code>![Beskrivning av bilden]({uploadedUrl})</code>
          <button type="button" on:click={copyToClipboard} class="btn-copy">Kopiera</button>
        </div>
      </div>
    {/if}
  </div>
</div>



