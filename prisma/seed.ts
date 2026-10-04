// prisma/seed.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, PostStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Seed admin user — single-tier admin, credentials come from .env (see .env.example)
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env before seeding (see .env.example)."
    );
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.adminUser.upsert({
    where: { email: adminEmail.toLowerCase().trim() },
    update: { passwordHash },
    create: {
      email: adminEmail.toLowerCase().trim(),
      passwordHash,
      name: "Neeva M. Pradhan",
    },
  });

  // Seed sample posts
  const posts = [
    {
      title: "The Art of Being Present: Lessons from 15 Years of Mindfulness",
      slug: "art-of-being-present-mindfulness-lessons",
      excerpt:
        "In a world designed for distraction, presence has become the ultimate act of rebellion. Here are the lessons I've gathered from years of practice and teaching.",
      content: `<p>When I first encountered mindfulness practice, I was a Vice President at a U.S. Federal Credit Union, managing teams, deadlines, and the relentless pace of modern finance. I was successful by every measurable standard — and completely disconnected from myself.</p>

<p>The moment I discovered the Art of Living programs, something shifted. Not dramatically — there was no lightning bolt. Instead, it was a gradual return to something I'd always known but had forgotten in the noise of ambition.</p>

<h2>Presence Is a Practice, Not a State</h2>

<p>The first and most important lesson: presence isn't something you achieve and keep. It's something you return to, again and again. Every time you notice you've drifted into worry about the future or regret about the past, and you gently come back — that is the practice.</p>

<p>This has profound implications for leadership. A leader who is truly present with their team doesn't just listen — they hear. They don't just observe — they see. And the people around them feel it.</p>

<h2>The Breath as an Anchor</h2>

<p>Of all the techniques I've learned and taught, the breath remains the most accessible and powerful. It's always there. It's always now. The Sudarshan Kriya, which forms the foundation of Art of Living's corporate programs, leverages breath in specific rhythmic patterns to release accumulated stress from the nervous system.</p>

<p>What I've witnessed in hundreds of workshops — senior executives weeping with relief, young professionals discovering they'd been holding their breath for years, teams finding genuine ease with each other — has never stopped moving me.</p>

<h2>Cultural Roots as a Grounding Practice</h2>

<p>Growing up between Nepal and America, I learned early that identity is not fixed. But I also learned something more subtle: when we lose connection to our roots, we lose a particular kind of depth. Mindfulness, for me, has always been enriched by my Newari heritage — the rituals, the rhythms, the understanding that human beings are embedded in community and time.</p>

<p>When I teach corporate programs in Kathmandu, I often draw on this: the understanding that workplace excellence is not separate from personal integrity, family values, or cultural pride. They are one ecosystem.</p>

<h2>An Invitation</h2>

<p>If you're reading this in the midst of a busy day, I invite you to pause. Take three slow, conscious breaths. Notice where you are. Not metaphorically — literally. What room? What light? What sounds surround you?</p>

<p>That's it. That's the beginning. And in my experience, every beginning brings you closer to what matters most.</p>`,
      category: "MINDFULNESS", // see lib/categories.ts
      status: PostStatus.PUBLISHED,
      featured: true,
      readTime: 6,
      tags: JSON.stringify(["Mindfulness", "Leadership", "Art of Living", "Presence"]),
      publishedAt: new Date("2025-11-15"),
    },
    {
      title: "Preserving What Cannot Be Replaced: Nepal's Vanishing Crafts",
      slug: "preserving-nepals-vanishing-crafts",
      excerpt:
        "In the alleyways of Kathmandu, master craftsmen shape wood and stone the same way their great-grandparents did. But fewer and fewer young hands are learning these arts.",
      content: `<p>There is a family of woodcarvers in Bhaktapur who have practiced their craft for seven generations. The current patriarch, now in his seventies, works with the same chisels his grandfather used. His hands know the grain of sal wood the way a musician knows the strings of their instrument.</p>

<p>His children have moved to Kathmandu. They work in tech.</p>

<p>This is not a story of blame. Economic migration is not only understandable — it is often necessary and right. But it does create a question that the Daya Foundation exists to engage: what do we lose when these lineages break? And is there a way to preserve what matters without romanticizing poverty or freezing culture in amber?</p>

<h2>Culture as Living Organism</h2>

<p>At Daya Foundation, we've come to understand cultural preservation not as conservation — keeping things exactly as they were — but as continuation. A living art form must have practitioners. Those practitioners must be able to sustain themselves. And the work must have audiences who value it.</p>

<p>This means our programs aren't just about documenting endangered crafts. They're about creating economic pathways for artisans, educational platforms for youth, and markets — both local and global — that honor the true value of handmade work.</p>

<h2>The Daya Chhen Project</h2>

<p>One of our most meaningful initiatives has been the restoration of the Daya Chhen, a 200-year-old ancestral structure in Kathmandu. When we began, parts of the woodwork had crumbled. The painted murals had faded to ghosts.</p>

<p>We brought in traditional craftsmen. We documented every step. And in the process, something unexpected happened: younger community members became curious. They started watching. Some started asking questions. A few started learning.</p>

<p>Heritage, it turns out, doesn't need to be explained. It needs to be alive.</p>

<h2>An Invitation to Support</h2>

<p>If Nepal's artistic heritage matters to you — if you believe that cultural diversity is not merely aesthetic but existential — I invite you to learn more about Daya Foundation's work. Whether through partnership, philanthropy, or simply spreading the word, every connection amplifies what we're able to do.</p>`,
      category: "CULTURE", // see lib/categories.ts
      status: PostStatus.PUBLISHED,
      featured: true,
      readTime: 5,
      tags: JSON.stringify(["Nepal", "Culture", "Heritage", "Daya Foundation", "Artisans"]),
      publishedAt: new Date("2025-09-22"),
    },
    {
      title: "Between Two Worlds: Reflections on Writing a Memoir",
      slug: "between-two-worlds-writing-memoir",
      excerpt:
        "Writing 'The Best of Both Worlds' taught me that the stories we're most afraid to tell are often the ones that need to be heard most.",
      content: `<p>The book took me three years to write and about forty years to live. <em>The Best of Both Worlds</em> is the story of an immigrant's journey — but more than that, it's the story of a woman learning that she didn't have to choose between the person she came from and the person she was becoming.</p>

<h2>Why I Had to Write It</h2>

<p>When I arrived in America as a young woman from Kathmandu, I carried Nepal with me in every cell of my body — in the way I spoke, the food I missed, the protocols of respect I'd been raised with, the stories my grandmother told. And I felt, for a long time, that I had to put all of that down in order to pick up what America was offering.</p>

<p>I was wrong. And it took writing the book to fully understand how wrong I was.</p>

<p>The hybrid identity — the "both/and" rather than "either/or" — is not a compromise. It is an expansion. Every immigrant, every person who has navigated between cultures, carries a richness that is genuinely irreplaceable. I wrote the memoir because I wanted to say that out loud.</p>

<h2>On the Writing Process</h2>

<p>Memoir is an act of translation. You're converting lived experience — which is sensory, emotional, often chaotic — into language that can be received by a stranger. That process demands both precision and vulnerability.</p>

<p>The chapters I was most afraid to write were, in every case, the ones that resonated most with readers. The moments of cultural shame. The negotiations with family. The grief of distance. The unexpected gratitude for what displacement had taught me.</p>

<p>If you're sitting with a story you're afraid to tell: write it. Not for publication — just for yourself. The act of writing is itself a form of understanding.</p>`,
      category: "WRITING", // see lib/categories.ts
      status: PostStatus.PUBLISHED,
      featured: false,
      readTime: 4,
      tags: JSON.stringify(["Memoir", "Writing", "Identity", "Immigration", "Storytelling"]),
      publishedAt: new Date("2025-07-10"),
    },
    {
      title: "On Ethical Leadership: What Rotary Taught Me About Service",
      slug: "ethical-leadership-rotary-service",
      excerpt:
        "Thirty-six years of Rotary service has shaped my understanding of leadership in ways that no management book ever could.",
      content: `<p>I became President of the Rotary Club of Kathmandu Mid-Town in 2019, just months before the world changed in ways none of us could have anticipated. Leading a service organization through a global pandemic taught me more about leadership than anything that came before.</p>

<h2>Service as Foundation</h2>

<p>Rotary's motto — "Service Above Self" — sounds simple. It isn't. In practice, it requires constant recalibration of your own ego, your own preferences, your own ideas about what's best. Leading a club of 47 accomplished, opinionated professionals means learning to hold vision and humility simultaneously.</p>

<p>What Rotary has given me, above all else, is this: a community of people who show up. Not because they have to. Not because there's profit in it. But because they've committed to something larger than themselves.</p>

<h2>What This Means for Corporate Leadership</h2>

<p>When I bring Art of Living programs into organizations, I often draw on what I've learned through decades of Rotary service. The most effective leaders I know are servant leaders — people who understand that authority is given by those who follow, not claimed by those who lead.</p>

<p>This reframe — from "I lead" to "I serve" — changes everything. It changes how you run meetings. How you listen. How you handle failure. How you celebrate others' success.</p>`,
      category: "LEADERSHIP", // see lib/categories.ts
      status: PostStatus.PUBLISHED,
      featured: false,
      readTime: 5,
      tags: JSON.stringify(["Leadership", "Rotary", "Service", "Ethics", "Community"]),
      publishedAt: new Date("2025-05-18"),
    },
    {
      title: "Morning Rituals That Actually Work",
      slug: "morning-rituals-that-work",
      excerpt:
        "A personal account of the practices — small and large — that have shaped my mornings and, by extension, my life.",
      content: `<p>I am often asked, especially after corporate training sessions, what my own morning practice looks like. People expect something elaborate — hours of meditation, complex routines. The truth is both simpler and harder than that.</p>

<h2>Simplicity as Practice</h2>

<p>My morning begins with stillness before it begins with anything else. Before the phone. Before email. Before the day's agenda assembles itself in my mind. Five minutes — sometimes ten — of sitting with whatever is present.</p>

<p>Some mornings this is peaceful. Others, it is simply an inventory of anxieties. Both are fine. The point is not to feel a particular way. The point is to know how you feel before the world starts telling you how to feel.</p>

<h2>The Practices</h2>

<p>From there: breathwork. Specifically, the pranayama practices I learned through Art of Living. Bhastrika, Ujjayi, and Sudarshan Kriya have been part of my mornings for over fifteen years. The effect on my baseline stress levels, my emotional resilience, and my cognitive clarity is not subtle.</p>

<p>Then: a few minutes of intention-setting. Not goal-setting — intention-setting. Goals are about achievement. Intentions are about orientation. What quality do I want to bring to today? What matters most? Who needs my attention?</p>

<p>Finally: gratitude. This one is almost clichéd at this point, but I will not omit it because the cliché doesn't diminish its power. Three things. Specific things. Not "my health" — but the exact way my grandson laughed on the phone yesterday. Not "my work" — but the precise moment a student's face changed in last week's workshop.</p>

<p>Specificity is what gives gratitude its weight.</p>`,
      category: "PERSONAL", // see lib/categories.ts
      status: PostStatus.DRAFT,
      featured: false,
      readTime: 4,
      tags: JSON.stringify(["Morning Routine", "Mindfulness", "Habits", "Wellbeing"]),
      publishedAt: null,
    },
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  console.log("✅ Database seeded successfully");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
