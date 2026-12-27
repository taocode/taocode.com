<script>
  import { fade } from 'svelte/transition';
  import * as Pancake from '@sveltejs/pancake';
  import techEx from './experience';

  const techs = ['years'];
  let dChildren = $state(techEx);
  let stacks = $derived(Pancake.stacks(dChildren, techs, 'name'));
  let currentChild = $state('');

  let max = $derived(
    stacks.reduce(
      (max, stack) => Math.max(max, ...stack.values.map((v) => v.end)),
      0,
    ),
  );

  const showChild = (n) => {
    if (!currentChild && techEx[n].children) {
      dChildren = techEx[n].children;
      currentChild = techEx[n].name;
    }
  };
  const showOverview = () => {
    dChildren = techEx;
    currentChild = '';
  };

  const barTitle = (item) => {
    if (item.blurb) {
      return `${item.name}: ${item.blurb} (${item.years} years)`;
    }
    return `${item.years} years of experience with ${item.name}`;
  };
</script>

<div class="chart mx-auto -mt-3 max-w-screen-sm lg:-mt-10 lg:pl-3">
  <button
    class={[
      'overview my-2 rounded px-2 py-1 font-display text-sm uppercase',
      currentChild && 'activated',
    ]}
    onclick={showOverview}>
    Overview
  </button>
  {#if currentChild}
    <span transition:fade|global class="inline-block px-2 font-display text-sm">
      {currentChild}
    </span>
  {/if}
  <Pancake.Chart x1={0} x2={max} y1={dChildren.length - 0.5} y2={-0.5}>
    <Pancake.Grid horizontal count={dChildren.length}>
      {#snippet children({ value, first })}
        <div transition:fade|global class="grid-line horizontal"></div>
      {/snippet}
    </Pancake.Grid>

    <Pancake.Grid vertical count={5}>
      {#snippet children({ value })}
        <div transition:fade|global class="grid-line vertical"></div>
        <span class="x-label">{value}</span>
      {/snippet}
    </Pancake.Grid>

    {#each stacks as stack, i (i)}
      {#each stack.values as d, n (dChildren[n].name)}
        <Pancake.Box x1={d.start} x2={d.end} y1={n - 0.5} y2={n + 0.5}>
          <button
            class={[
              'experience box absolute left-0 py-2 pl-2 opacity-80 transition duration-150 hover:opacity-100',
              dChildren[n].children && 'has-children',
            ]}
            disabled={!dChildren[n].children}
            title={barTitle(dChildren[n])}
            onclick={() => showChild(n)}></button>
        </Pancake.Box>
        <div
          class="pointer-events-none relative z-0 block p-2 font-display text-sm font-semibold text-gray-300">
          {dChildren[n].name}
        </div>
      {/each}
    {/each}
  </Pancake.Chart>
  <div class="x-meta-label">Years of Experience</div>
</div>

<style lang="postcss" global>
  @reference "../../../app.css";
  .chart {
    position: relative;
  }

  .grid-line {
    position: relative;
    display: block;
  }

  .grid-line.horizontal {
    width: calc(100% + 3em);
    left: -3em;
  }

  .grid-line.vertical {
    height: 100%;
    border-left: 1px dashed #ccc;
  }

  .x-label {
    @apply absolute text-gray-500;
    width: 4em;
    left: -2em;
    bottom: -2em;
    font-family: sans-serif;
    font-size: 14px;
    text-align: center;
  }
  .x-meta-label {
    @apply pointer-events-none pt-4 text-center font-display text-base text-gray-500;
  }

  .box {
    position: absolute;
    left: 0;
    top: 2px;
    width: 100%;
    height: calc(100% - 4px);
    border-radius: 2px;
  }
  button.experience {
    @apply bg-green-750;
    &:not([disabled]) {
      @apply cursor-pointer;
    }
    &:not([disabled]):hover {
      @apply bg-green-800;
    }
    &[disabled] {
      @apply cursor-default;
    }
  }
  .overview {
    @apply pointer-events-none cursor-auto border-2 border-gray-200/25 text-white transition duration-200 ease-out;
  }
  .activated {
    @apply pointer-events-auto cursor-pointer text-primary-500;
  }
  .activated:hover {
    @apply border-gray-900 bg-gray-700;
  }
</style>
