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

<style>
  .gallery-container {
    margin: 3rem 0;
  }

  .image-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .thumbnail-btn {
    border: none;
    background: none;
    padding: 0;
    cursor: pointer;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
    border: 1px solid var(--grey-midlight);
    aspect-ratio: 16 / 9;
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
  }

  .thumbnail-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0);
    transition: background-color 0.3s;
  }

  .thumbnail-btn:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    border-color: var(--grey-mid);
  }
  
  .thumbnail-btn:hover::after {
    background-color: rgba(0,0,0,0.05);
  }

  .thumbnail-btn img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
  }
  
  .thumbnail-btn:hover img {
    transform: scale(1.05);
  }

  .lightbox-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background-color: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .lightbox-content {
    position: relative;
    max-width: 90vw;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .full-image {
    max-width: 100%;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 8px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  }

  .close-btn {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: white;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
    z-index: 10000;
  }

  .close-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
  }

  .nav-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(0, 0, 0, 0.5);
    border: none;
    color: white;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
    z-index: 10000;
  }

  .nav-btn:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-50%) scale(1.1);
  }

  .nav-btn.prev {
    left: 2rem;
  }

  .nav-btn.next {
    right: 2rem;
  }
  
  @media (max-width: 768px) {
    .nav-btn.prev { left: 1rem; }
    .nav-btn.next { right: 1rem; }
    .nav-btn { width: 44px; height: 44px; }
  }

  .counter {
    position: absolute;
    top: -2.5rem;
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.9rem;
    font-family: inherit;
    letter-spacing: 2px;
  }

  .dots {
    display: flex;
    gap: 8px;
    margin-top: 1.5rem;
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    border: none;
    padding: 0;
    cursor: pointer;
    transition: background 0.3s, transform 0.3s;
  }

  .dot.active {
    background: white;
    transform: scale(1.25);
  }
</style>
