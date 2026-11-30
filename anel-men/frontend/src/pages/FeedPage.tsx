import { useEffect ,useState } from "react";
import PostCard from "../components/post/PostCard";
import { apiPostToPost, postApi } from "../api/postApi";
import { navigate } from "../router";
import type { Post } from "../types/posts";


export default function FeedPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading ] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        let cancelled = false;


        postApi.feed().then((data) => {
            if (!cancelled) setPosts(data.map(apiPostToPost));
        })
        .catch((err) => {
            if (!cancelled) {
                setError(err instanceof Error ? err.message : "Failed to load posts");
            }
        })
        .finally(() => {
            if (!cancelled) setLoading(false);
        });


        return () => {
            cancelled = true;
        };

    }, []);

    return (
        <section className="mx-auto max-w-4xl py-8">
            {loading && (
                <p className="text-sm text-[#9E9EA7]">Loading posts...</p>
            )}
            {error && (
                <p className="text-sm text-[#EF4444]">{error}</p>
            )}

            {!loading && !error && posts.length === 0 && (
                <p>No posts yet. Create the first one!</p>
            )}


            {posts.map((post) => (
                <PostCard key={post.id} post={post} variant="feed" onClick={() => navigate(`/post/${post.id}`)} />
            ))}
        </section>
    )


}