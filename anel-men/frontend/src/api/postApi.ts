import { client } from "./client";
import type { Comment, Post, PostBlock } from "../types/posts";
import { timeAgo } from "../utils/datetime";
import { getInitials } from "../components/ui/Avatar";

export interface ApiPost {
    id: number;
    content: string;
    created_at: string;
    edited_at: string | null;
    author: { id: number; username: string };
    like_count: number;
    comment_count: number;
}


export interface ApiComment {
    id: number;
    content: string;
    created_at: string;
    author: { id: number; username: string};
}

function contentToBlocks(content: string): PostBlock[] {
    const blocks: PostBlock[] = [];
    let paragraph: string[] = [];

    const flushParagraph = () => {
        const text = paragraph.join(" ").trim();
        if (text) blocks.push({ type: "paragraph", text });
        paragraph = [];
    };


    for (const line of content.split("\n")) {
        const text = line.trim();

        if (!text) {
            flushParagraph();
        } else if (text.startsWith("## ")) {
            flushParagraph();
            blocks.push({ type: "heading", text: text.slice(3) });
        } else if (text.startsWith("> ")) {
            flushParagraph();
            blocks.push({ type: "quote", text: text.slice(2) });
        } else {
            paragraph.push(text);
        }
    }
    flushParagraph();
    return blocks.length > 0 ? blocks : [{ type : "paragraph", text: content}];
}





export function apiPostToPost(api: ApiPost): Post {
    const content = api.content.trim();
    const [firstLine, ...restLines] = content.split("\n");
    const bodyText = restLines.join("\n").trim();
    const excerptSource = bodyText || content;
    const titleSource = firstLine.trim() || "Untitled post";
    const title =  titleSource.length > 90 ? `${titleSource.slice(0, 90)}...` : titleSource;

    const excerpt = excerptSource.length > 180 ? `${excerptSource.slice(0, 180)}...` :  excerptSource;

    const words = excerptSource.split(/\s+/).filter(Boolean).length;


    return {
        id: api.id,
        title,
        excerpt,
        topic: "General",
        readMinutes: Math.max(1, Math.round(words / 200)),
        createdAtLabel: timeAgo(api.created_at),
        author: {
            id: api.author.id,
            name: api.author.username,
            initials: getInitials(api.author.username),
            role: "Member",
            verified: false,
        },
        body: contentToBlocks(excerptSource),
        likes: api.like_count,
        comments: api.comment_count,
    };
}


export function apiCommentToComment(api: ApiComment): Comment {

    return {
        id: api.id,
        author: {
            id: api.author.id,
            name: api.author.username,
            initials: getInitials(api.author.username),
            role: "Member",
            verified: false,
        },
        createdAtLabel: timeAgo(api.created_at),
        body: api.content,
        likes: 0,
        replies: [],
    };

}


export const postApi = {
    feed: (limit = 20, offset = 0) => client.get<ApiPost[]>(`/posts?limit=${limit}&offset=${offset}`),

    get: (id: number) => client.get<ApiPost>(`/posts/${id}`),

    create: (content: string) => client.post<ApiPost>("/posts", { content }),

    userPosts: (username: string) => client.get<ApiPost[]>(`/posts/user/${username}`),

    comments: (postId: number) => client.get<ApiComment[]>(`/posts/${postId}/comments`),

    addComment: (postId: number, content: string) => client.post<ApiComment>(`/posts/${postId}/comments`, { content}),

    likeStatus: (postId: number) => client.get<{ liked: Boolean; like_count: Number}>(`/posts/${postId}/like`),

    toggleLike: (postId: number) => client.post<{ liked: Boolean; like_count: Number}>(`/posts/${postId}/like`),
};