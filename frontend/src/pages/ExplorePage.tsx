import PostCard from "../components/post/PostCard";


export default function ExplorePage() {
    const posts = [
        {
            id: 101,
            title: 'Building resilient distributed systems as scale',
            excerpt: 'Patterns for handling failure, latency, and partition tolerance.',
            topic: 'Distributed Systems',
            readMinutes: 12,
            createdAtLabel: '3h ago',
            author: {
                id: 1,
                name: 'Anas',
                initials: 'AN',
                role: 'Engineering',
                verified: true,
                likes: 0,
                comments: 0,
            },
            body: [],
            likes: 42,
            comments: 8,
        },
        {
            id: 102,
            title: 'Type-safe API contracts with GraphQL and TypeScript',
            excerpt: 'End-to-end type safety from schema to client.',
            topic: 'Software Engineering',
            readMinutes: 8,
            createdAtLabel: '1d ago',
            author: {
                id: 2,
                name: 'Bob',
                initials: 'BO',
                role:  'Engineering',
                verified: false,
                likes: 0,
                comments: 0,
            },
            body: [],
            likes: 27,
            comments: 4,

        },
        {
            id: 103,
            title: 'Observability patterns for modern backends',
            excerpt: 'Logs, metrics, traces - and how to correlate them.',
            topic: 'DevOps',
            readMinutes: 10,
            createdAtLabel: '2d ago',
            author: {
                id: 3,
                name: 'Cara',
                initials: 'CA',
                role: 'DevOps',
                verified: true,
                likes: 0,
                comments: 0,
            },
            body: [],
            likes: 15,
            comments: 2,
        },
    ]




    return (
        <section className="mx-auto max-w-4xl py-8">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="font-[Newsreader, Georgia, serif] text-2xl font-medium text-[#F4F4F7]">
                    Explore
                </h2>
                <span className="text-sm text-[#9E9EA7]">
                    {posts.length} articles
                </span>
            </div>
            {posts.map((post) => (
                <PostCard 
                    key={post.id}
                    post={post}
                    variant="explore"
                    onClick={() => {}} 
                />
            ))}
        </section>
    )
}