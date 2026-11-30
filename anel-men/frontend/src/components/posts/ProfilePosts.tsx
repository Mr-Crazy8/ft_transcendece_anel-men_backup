// ── NEW FILE: frontend/src/components/posts/ProfilePosts.tsx
// ── CHANGED: copied verbatim from abrami's src/components/posts/ProfilePosts.tsx.
import { useState } from "react";
import PostComp from './PostComp';
import PostsFeed from "./PostsFeed";

type Props = {username: string; currentUserId: number; onCountChange?: (count: number) => void}

export default function ProfilePosts({username, currentUserId, onCountChange}: Props)
{
    const [refreshKey, setRefreshKey] = useState(0)
    return (
        <div className="space-y-5">
            <PostComp onCreated={() => setRefreshKey((k) => k + 1)} />
            <PostsFeed username={username} currentUserId={currentUserId} refreshKey={refreshKey} onCountChange={onCountChange} />
        </div>
    )
}
