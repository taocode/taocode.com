<script lang="ts">
  import Icon from '@iconify/svelte';
  import TaocodeLogo from '../svg/TaocodeLogo.svelte';

  import ToTop from './ToTop.svelte';
  import Headroom from '@taocode/svelte-headroom';
  import DarkModeToggle from '#lib/components/layout/DarkModeToggle.svelte';

  let open = $state(false);
  interface Props {
    darkMode?: boolean;
  }

  let { darkMode = $bindable(false) }: Props = $props();

  let hamburger: HTMLDivElement;
  const closeOnOutsideClick = (event: MouseEvent) => {
    if (!hamburger.contains(event.target as Node)) open = false;
  };

  const toggleHamburgerMenu = () => {
    open = !open;
  };
</script>

<svelte:window onclick={closeOnOutsideClick} />

<div id="top" hidden></div>

<div class="fixed z-20 w-full">
  <Headroom showAtTop showAtBottom>
    <header class="header-box-shadow w-full bg-gray-900">
      <div
        class="relative container mx-auto flex flex-wrap items-center justify-between p-3">
        <div class="flex">
          <a
            data-sveltekit-prefetch
            href="/"
            class="nav-link mt-0 text-xl font-semibold tracking-tight text-green-500 md:inline-block">
            <TaocodeLogo classes="h-8 -mt-3" />
          </a>
        </div>
        <div
          class="mr-2 flex-grow text-right md:absolute md:right-0 md:flex-none">
          <DarkModeToggle bind:enabled={darkMode} />
        </div>
        <div class="ml-auto flex-shrink md:hidden" bind:this={hamburger}>
          <button
            class="flex items-center rounded border border-green-500 bg-green-500 px-2 py-1
          text-black
          hover:border-green-400 hover:bg-green-400"
            aria-label="Hamburger menu"
            onclick={toggleHamburgerMenu}>
            <div class="icon">
              <Icon icon="fa6-solid:bars" />
            </div>
          </button>
        </div>
        <nav
          aria-label="Header navigation"
          class={[
            'ml-auto w-full md:mr-4 md:flex md:w-auto',
            !open && 'hidden',
          ]}>
          <a
            data-sveltekit-prefetch
            href="/about"
            class="nav-link md:mt-0 md:inline-block">
            About
          </a>
          <a
            data-sveltekit-prefetch
            href="/blog"
            class="nav-link md:mt-0 md:inline-block">
            Blog
          </a>
          <a
            data-sveltekit-prefetch
            href="/services"
            class="nav-link md:mt-0 md:inline-block">
            Services
          </a>
          <a
            data-sveltekit-prefetch
            href="/contact"
            class="nav-link md:mt-0 md:inline-block">
            Contact
          </a>
        </nav>
      </div>
    </header>
  </Headroom>
</div>

<ToTop />

<style>
  .header-box-shadow {
    box-shadow: 0 -0.2rem 0.9rem 0.2rem rgba(0, 0, 0, 0.5);
  }

  header {
    z-index: 1;
  }
  .icon {
    margin: -0.1em;
  }
</style>
