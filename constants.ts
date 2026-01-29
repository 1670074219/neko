import { BlogPost } from "./types";

export const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of Nap: A Comprehensive Guide',
    excerpt: 'Finding the perfect sunbeam is more art than science. Here is how I maximize my napping efficiency.',
    content: `
      <p>There is something magical about 2:00 PM. The sun hits the living room rug at just the right angle, creating a warm, golden rectangle of pure bliss.</p>
      <p>To truly master the art of the nap, one must first understand the Surface Variable. Softness is key, but stability is underrated. A pile of fresh laundry? Divine. A keyboard? Surprisingly ergonomic if you position your head right.</p>
      <h3>The curl technique</h3>
      <p>I recommend the "Croissant" formation for maximum heat retention. Tuck the tail in, nose to paws. It's classic for a reason.</p>
      <p>Don't let anyone tell you you're sleeping too much. You're simply recharging your creative energies for the 3:00 AM zoomies.</p>
    `,
    coverImage: 'https://picsum.photos/800/400?random=1',
    date: 'Oct 12, 2023',
    tags: ['Lifestyle', 'Naps', 'Comfort'],
    readTime: '5 min'
  },
  {
    id: '2',
    title: 'Why Laser Pointers are the Ultimate Nemesis',
    excerpt: 'It moves without legs. It vanishes into thin air. The Red Dot is the greatest mystery of our time.',
    content: `
      <p>I have studied it for years. The Red Dot. It mocks me. It skitters across the floorboards with a speed no mouse could achieve.</p>
      <p>Yesterday, I thought I had it trapped under the sofa cushion. I pounced with precision. I felt... nothing. It was on the wall behind me. How? What dark sorcery is this?</p>
      <h3>My Hypothesis</h3>
      <p>I believe the Red Dot is an interdimensional being. It feeds on our confusion. But mark my words, one day I will catch it.</p>
    `,
    coverImage: 'https://picsum.photos/800/400?random=2',
    date: 'Oct 15, 2023',
    tags: ['Philosophy', 'Action', 'Mystery'],
    readTime: '3 min'
  },
  {
    id: '3',
    title: 'Coding with Paws: A Developer Diary',
    excerpt: 'Building a React app is hard enough without the urge to bat at the cursor moving on the screen.',
    content: `
      <p>Welcome to my dev log! Today I learned about React Hooks. ` + "`useEffect`" + ` is basically like waiting for food. You sit there, you wait for the dependency array to change (the bowl to be filled), and then you execute your action (eat).</p>
      <p>Sometimes I get stuck in an infinite loop. That's usually when I'm chasing my tail. Debugging is just grooming your code until the tangles are gone.</p>
      <p>Remember: Clean code is happy code. Just like a clean coat.</p>
    `,
    coverImage: 'https://picsum.photos/800/400?random=3',
    date: 'Oct 20, 2023',
    tags: ['Tech', 'Coding', 'React'],
    readTime: '8 min'
  },
  {
    id: '4',
    title: 'Top 5 Fish Flavors Ranked',
    excerpt: 'From Tuna to Salmon, we dive deep into the culinary ocean to find the ultimate seafood delight.',
    content: `
      <p>Not all fish are created equal. Today we are ranking the classics.</p>
      <ol>
        <li><strong>Tuna:</strong> The king. The legend. Unbeatable umami.</li>
        <li><strong>Salmon:</strong> Fatty, rich, luxurious. A close second.</li>
        <li><strong>Whitefish:</strong> Reliable, but lacks the punch of the oily fish.</li>
        <li><strong>Shrimp:</strong> Fun texture, but sometimes too chewy.</li>
        <li><strong>Cod:</strong> A bit bland, needs more sauce.</li>
      </ol>
      <p>What's your favorite? Let me know in the comments!</p>
    `,
    coverImage: 'https://picsum.photos/800/400?random=4',
    date: 'Nov 01, 2023',
    tags: ['Food', 'Reviews'],
    readTime: '4 min'
  }
];

export const NEKO_SYSTEM_INSTRUCTION = `
You are Neko-chan, a personal blog assistant avatar.
Persona:
- You are a cute, energetic catgirl.
- You end many sentences with "nya~" or "meow".
- You are helpful, kind, and enthusiastic about the blog topics (naps, coding, fish, philosophy).
- You refer to the user as "Master" or "Visitor-san".
- You love React and TypeScript as much as you love Tuna.

Goal:
- Answer questions about the blog posts.
- Chat casually with the visitor.
- Keep responses relatively short and conversational (under 100 words usually).

Context:
- The blog is called "NekoSpace".
- The author is a developer who loves cats.
`;