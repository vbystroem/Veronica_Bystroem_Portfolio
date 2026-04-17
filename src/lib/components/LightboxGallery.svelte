<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import { fade, scale } from "svelte/transition";

  let { images = [] } = $props<{ images: string[] }>();

  let currentIndex = $state<number | null>(null);
  let isOpen = $derived(currentIndex !== null);

  function openGallery(index: number) {
    currentIndex = index;
    document.body.style.overflow = "hidden";
  }

  function closeGallery() {
    currentIndex = null;
    document.body.style.overflow = "";
  }

  function nextImage() {
    if (currentIndex !== null) {
      currentIndex = (currentIndex + 1) % images.length;
    }
  }

  function prevImage() {
    if (currentIndex !== null) {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (!isOpen) return;
    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowRight") nextImage();
    if (event.key === "ArrowLeft") prevImage();
  }

  onMount(() => {
    window.addEventListener("keydown", handleKeydown);
  });

  onDestroy(() => {
    if (typeof window !== "undefined") {
      window.removeEventListener("keydown", handleKeydown);
      document.body.style.overflow = "";
    }
  });

  // Swipe logic for touch devices
  let touchStartX = 0;
  let touchEndX = 0;

  function handleTouchStart(e: TouchEvent) {
    touchStartX = e.changedTouches[0].screenX;
  }

  function handleTouchEnd(e: TouchEvent) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) nextImage();
    if (touchEndX > touchStartX + swipeThreshold) prevImage();
  }
</script>

{#if images && images.length > 0}
  <div class="gallery-container">
    <div class="image-grid">
      {#each images as img, i}
        <button class="thumbnail-btn" aria-label="Open image {i + 1}" onclick={() => openGallery(i)}>
          <img src={img} alt="Screenshot {i + 1}" loading="lazy" />
        </button>
      {/each}
    </div>
  </div>
{/if}

{#if isOpen && currentIndex !== null}
  <div
    class="lightbox-overlay"
    transition:fade={{ duration: 300 }}
    onclick={closeGallery}
    role="dialog"
    aria-modal="true"
    aria-label="Image gallery"
  >
    <button class="close-btn" aria-label="Close" onclick={closeGallery}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>

    {#if images.length > 1}
      <button class="nav-btn prev" aria-label="Previous" onclick={(e) => { e.stopPropagation(); prevImage(); }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <button class="nav-btn next" aria-label="Next" onclick={(e) => { e.stopPropagation(); nextImage(); }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    {/if}

    <div 
      class="lightbox-content"
      ontouchstart={handleTouchStart}
      ontouchend={handleTouchEnd}
      onclick={(e) => e.stopPropagation()}
    >
      {#key currentIndex}
        <img
          src={images[currentIndex]}
          alt="Screenshot {currentIndex + 1}"
          in:scale={{ duration: 300, start: 0.95 }}
          class="full-image"
        />
      {/key}
      
      {#if images.length > 1}
        <div class="counter">
          {currentIndex + 1} / {images.length}
        </div>
        
        <div class="dots">
          {#each images as _, i}
            <button 
              class="dot {i === currentIndex ? 'active' : ''}" 
              aria-label="Go to image {i + 1}"
              onclick={(e) => { e.stopPropagation(); currentIndex = i; }}
            ></button>
          {/each}
        </div>
      {/if}
    </div>
  </div>
{/if}



