import type { Post } from '../types/posts'

export const mockFeedPosts: Post[] = [
  {
    id: 1,
    title: "The hardest part of distributed systems isn't the distribution.",
    excerpt:
      "It's deciding what you can afford to get wrong. After a decade of building systems at scale, here are the architectural trade-offs I wish we talked about more openly.",
    topic: 'Software Engineering',
    readMinutes: 5,
    createdAtLabel: '2h ago',
    author: { id: 1, name: 'Maya Chen', initials: 'MC', role: 'Distributed Systems', verified: true },
    likes: 142,
    comments: 28,
    body: [
      { type: 'paragraph', text: "It's deciding what you can afford to get wrong. After a decade of building systems at scale, here are the trade-offs I wish we discussed with greater candor." },
      { type: 'paragraph', text: 'Every architecture is a bet about which failures you can tolerate. The mistake is not making the bet explicitly. When we argue about consensus protocols before we have agreed on the cost of a lost write, we are optimizing the wrong thing.' },
      { type: 'heading', text: 'Rehearsed failure recovery' },
      { type: 'paragraph', text: 'The teams that survive incidents are rarely the ones with the cleverest design. They are the ones who have practiced failing. They know which region can go dark, which queue can back up for an hour, and which dashboard lies when the network partitions.' },
      { type: 'quote', text: 'Write down which mistakes your users can tolerate. That sentence, agreed in a room, prevents more outages than any diagram.' },
      { type: 'paragraph', text: 'Cut the ceremony that exists only to route information a decision already implies. Keep the ritual that keeps people unafraid to raise a problem early.' },
      { type: 'heading', text: 'What I would tell my past self' },
      { type: 'paragraph', text: 'Start from the failure budget. Decide what may be stale, what may be lost, and what must never diverge. Only then choose the storage engine. The database is the last decision, not the first.' },
      { type: 'paragraph', text: "And treat 'in-flight' as a first-class state in your UI. When consistency isn't synchronous, the user interface is part of the distributed system whether you designed it that way or not." },
    ],
  },
  {
    id: 2,
    title: "Good interfaces make a promise. Great ones keep it.",
    excerpt:
      "Consistency is not about making every screen look the same. It's about giving people a reliable model of how things work.",
    topic: 'Design & Human Behavior',
    readMinutes: 4,
    createdAtLabel: '5h ago',
    author: { id: 2, name: 'Omar Haddad', initials: 'OH', role: 'Design & Human Behavior', verified: true },
    likes: 96,
    comments: 14,
    body: [
      { type: 'paragraph', text: 'Consistency is not about making every screen look the same. It is about giving people a reliable model of how things work.' },
      { type: 'paragraph', text: 'An interface makes a promise the moment it invites an action. The promise is kept when the result is predictable, reversible, and quick to explain.' },
    ],
  },
  {
    id: 3,
    title: "What your model's accuracy isn't telling you",
    excerpt:
      'A benchmark is a starting point, not a verdict. Three questions to ask before you put a model into production.',
    topic: 'Artificial Intelligence',
    readMinutes: 8,
    createdAtLabel: '8h ago',
    author: { id: 3, name: 'Elena Rossi', initials: 'ER', role: 'Machine Learning', verified: true },
    likes: 210,
    comments: 41,
    body: [
      { type: 'paragraph', text: 'A benchmark is a starting point, not a verdict. Accuracy answers a question you asked; it says nothing about the questions you forgot.' },
      { type: 'paragraph', text: 'Before shipping, ask what the model costs when it is wrong, how often "wrong" is acceptable, and who notices first. The answers change the design far more than another point of accuracy.' },
    ],
  },
  {
    id: 4,
    title: "Your team doesn't need more process. It needs fewer surprises.",
    excerpt:
      'Rituals are not a substitute for clarity. How to tell the difference between a habit that helps and one that hides a missing decision.',
    topic: 'Engineering Leadership',
    readMinutes: 6,
    createdAtLabel: '1d ago',
    author: { id: 4, name: 'Priya Nair', initials: 'PN', role: 'Engineering Leadership', verified: true },
    likes: 73,
    comments: 9,
    body: [
      { type: 'paragraph', text: 'Rituals are not a substitute for clarity. A standup that repeats status is a symptom; the missing decision is the cause.' },
      { type: 'paragraph', text: 'Cut the ceremony that exists only to route information a decision already implies. Keep the ritual that keeps people unafraid to raise a problem early.' },
    ],
  },
]

export const mockExplorePosts: Post[] = [
  {
    id: 101,
    title: "The hardest part of distributed systems isn't the distribution.",
    excerpt:
      "It's deciding what you can afford to get wrong. After a decade of building systems at scale, here are the trade-offs I wish we talked about more.",
    topic: 'Software Engineering',
    readMinutes: 6,
    createdAtLabel: '2h ago',
    author: { id: 1, name: 'Maya Chen', initials: 'MC', role: 'Distributed Systems', verified: true },
    likes: 142,
    comments: 28,
    body: [],
  },
  {
    id: 102,
    title: 'Good interfaces make a promise. Great ones keep it.',
    excerpt:
      "Consistency is not about making every screen look the same. It's about giving people a reliable model of how things work.",
    topic: 'Design & Human Behavior',
    readMinutes: 4,
    createdAtLabel: '5h ago',
    author: { id: 2, name: 'Omar Haddad', initials: 'OH', role: 'Design & Human Behavior', verified: true },
    likes: 96,
    comments: 14,
    body: [],
  },
  {
    id: 103,
    title: "What your model's accuracy isn't telling you",
    excerpt:
      'A benchmark is a starting point, not a verdict. Three questions to ask before you put a model into production.',
    topic: 'Artificial Intelligence',
    readMinutes: 8,
    createdAtLabel: '8h ago',
    author: { id: 3, name: 'Elena Rossi', initials: 'ER', role: 'Machine Learning', verified: true },
    likes: 210,
    comments: 41,
    body: [],
  },
]

const allPosts: Post[] = [ ...mockFeedPosts, ...mockExplorePosts ]

export function mockPostById(id: number): Post | undefined {
  return allPosts.find((post) => post.id === id)
}