<script lang="ts">
  import SEO from '#lib/components/layout/SEO.svelte';
  import shareImage from '#lib/images/portfolio/ok-chore-thumbnail.jpg';

  const title = 'Why I made OK Chore | TAOCode';
  const description =
    'Thanks for checking out OK Chore, a shared chore list for a household. Here is why I made it, and what is growing under the tarp.';
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
</svelte:head>

<SEO pageInfo={{ title, description, image: shareImage }} />

<section class="mj-container container">
  <div class="mx-auto max-w-2xl">
    <h1>Thanks for checking out OK Chore</h1>

    <p>
      I'm Mark Jones, and TAOCode is where I make things for the web. OK Chore
      is a fun project, and I wanted to tell you more about it and why I made
      it.
    </p>

    <p>
      It's a shared list for a household. It answers two questions: does this
      need doing, and did someone already do it? You do a task, you log it, and
      the clock starts again from when it was <em>actually</em> done. If something
      goes by the calendar, you can set the days instead.
    </p>

    <p class="my-6">
      <a
        href="https://okchore.com"
        class="btn rounded bg-green-700 text-white! btn-lg hover:bg-green-800 hover:no-underline! hover:filter-none!">
        Try OK Chore
      </a>
    </p>

    <h2>Why I made it</h2>

    <p>
      What I wanted was a chore list that feels like people looking after a
      place together.
    </p>

    <p>
      The chores that come around weekly to monthly are the most challenging to
      keep up with. That is the real rhythm of a household, and it's the core
      reason I made OK Chore this way: what matters is when something was last
      done, and when it needs doing again.
    </p>

    <h2>Nobody gets assigned</h2>

    <p>
      Most chore apps start with whose job it is. I did not want that. Once a
      chore belongs to one person, everybody else can stop seeing it, and when
      it is late, it is somebody's fault.
    </p>

    <p>
      So in OK Chore, everyone sees the same list, and whoever gets to a task
      does it. What you can do is tap <strong>I've got it</strong>. Your face
      shows up on the task, everyone sees it is covered, and two people don't
      both make the same trip. If you don't get to it, the offer quietly fades
      after 24 hours. Nobody gets a report about it.
    </p>

    <p>Tasks can be past due here. People can't.</p>

    <h2>No points, no penalties</h2>

    <p>
      We had points in the plan, and even payouts for the kids. We took them out
      before building them. Put a price on a chore and the question stops being
      "what does the house need?" and turns into "what's it worth?" Now you have
      a boss and some workers, and you <em>live</em> there.
    </p>

    <p>
      There are no streaks and no leaderboard either. Skip a busy weekend and
      nothing wilts, shrinks, or looks sad at you.
    </p>

    <p>
      What there is instead is <strong>thanks</strong>. Someone changes the
      sheets, you tap, and they get a heart, a flower, some fruit, or a gold
      star. It is a small thing. It is also the thing I would most like to see
      more of in any house.
    </p>

    <p>
      My favorite part is how fast it goes around. Someone logs a chore, and
      every open screen in the house updates right then. No refresh, no waiting.
      A little message pops up to say who did what, and the button to give
      thanks is right there on it. It feels like magic, and I helped build it.
    </p>

    <h2>So what is under the tarp?</h2>

    <p>
      Here is the silly part. Your household lives in a little world, and
      something is growing in the middle of it.
    </p>

    <img
      src="/images/ok-chore-main-street.webp"
      width="1160"
      height="539"
      loading="lazy"
      class="my-6 h-auto w-full"
      alt="Main Street by day: a covered heap in the middle of an old west street, tumbleweed animals beside it, and the household's characters lined up in front in hats" />

    <p>
      Every shared chore anyone logs adds a little to it. The gutters and the
      furnace filter count the same, and nothing says who did more. You don't
      find out what it is until it is finished. In Western it might be a
      tumbleweed jackalope, or a flying saucer. In Gardenia it is a melon, and
      some of the melons are dragons.
    </p>

    <p>
      Thanks count too. They light the bulbs on a string or fill a honey jar,
      depending on your world. On Main Street, when the whole string is lit, the
      next surprise is a special one. Day and night come and go, and the moon in
      the night sky shows its real phase.
    </p>

    <img
      src="/images/ok-chore-main-street-night.webp"
      width="1160"
      height="539"
      loading="lazy"
      class="my-6 h-auto w-full"
      alt="Main Street at night with every bulb lit and a giant tumbleweed longhorn strung with lights" />

    <p>
      It is a completely ridiculous reward for working together, and I want to
      see every one of them arrive.
    </p>

    <h2>Then I went a bit crazy</h2>

    <p>
      I needed a few faces for the "I've got it" button. There are now
      ninety-six characters from eight worlds. A ninth, Aviaria, is still a
      concept: a world of sky and birds that Claude, the AI I build with, and I
      will design together when we get to it.
    </p>

    <p>
      Every one has a name, and the names were <em>a lot</em> of work. Claude
      would suggest some. I would carry them over to Gemini, another AI, argue
      about them there, and come back with one. Claude only ever saw the winner.
      Behind most names were another four to six rounds with Gemini, and the
      long ones went to about fifteen. For <em>each name.</em>
    </p>

    <p>I regret nothing. A few of my favorite results:</p>

    <ul>
      <li>
        <strong>Shelby</strong>, a tortoise named after a very fast car. Will be
        there shortly.
      </li>
      <li>
        <strong>Wormsworth</strong>, a worm and a poet. Wandered lonely as a
        clod.
      </li>
      <li>
        <strong>Ingrid</strong>, an iceberg. There is more to it than you can
        see.
      </li>
      <li>
        <strong>Fib</strong>, a nautilus, short for Fibonacci. Each story is as
        long as the last two put together.
      </li>
      <li>
        <strong>Thad and Stu</strong>, a toad and the toadstool it sits on. Say
        it quickly.
      </li>
      <li>
        <strong>Pudding</strong>, a pug who works at the cat café. Says "meow."
        Says it as a word.
      </li>
    </ul>

    <p>
      And there is <strong>Percy</strong>, a penguin who is lost in every world
      but one, and quite sure it is blending in.
    </p>

    <img
      src="/images/ok-chore-cat-cafe.webp"
      width="1160"
      height="538"
      loading="lazy"
      class="my-6 h-auto w-full"
      alt="A sketch of the cat café in Felinia: cats at the counter and on the shelves, a giant ball of purple yarn, and a penguin wearing cat ears in a cardboard box" />

    <p>Percy is in this one. Look for the ears.</p>

    <p>
      That café is still a sketch, and so are the other scenes, apart from
      Western and Gardenia, where a household can live today. The characters are
      real, though. You can pick one from any world right now.
    </p>

    <h2>You never have to see a penguin</h2>

    <p>
      All of that is optional. There is a plain look that is just the list, in
      black and white. I will try not to take it personally.
    </p>

    <p>
      You can go further than that and never open the site at all. OK Chore
      connects to Gemini or Claude, so you can ask what is due, or just say "I
      cleaned the cat fountain," and it is logged. You choose whether it can log
      things or only look, and you can disconnect it whenever you like.
    </p>

    <h2>Your history is yours</h2>

    <p>
      A chore list gets more useful the longer you keep it, so it should never
      be a trap. You can download your history as a spreadsheet, or your whole
      household as a zip, and import that zip on okchore.com or another OK Chore
      server.
    </p>

    <h2>It still has to be a good list</h2>

    <p>
      The fun never gets in the way. The tasks are always first, and the picture
      sits below them.
    </p>

    <p>
      I did not draw this by hand, and I did not do it alone. Claude drew it and
      built most of it with me, and I chose, nudged, and said "not yet" a lot.
      That story, including twenty rounds on the icon, is in <a
        href="/blog/moving-from-cursor-to-claude">
        Moving from Cursor to Claude
      </a>.
    </p>

    <p>
      If OK Chore gets you to scrub the cat fountain because you <em>have</em> to
      know what is under the tarp, that is OK.
    </p>

    <p>
      It's open to the public, so anyone can sign up. There's no charge at this
      time, and every feature is included.
    </p>

    <p class="my-6">
      <a
        href="https://okchore.com"
        class="btn rounded bg-green-700 text-white! btn-lg hover:bg-green-800 hover:no-underline! hover:filter-none!">
        Try OK Chore
      </a>
    </p>
  </div>
</section>
