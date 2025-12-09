"use client";

import { Post, postsService } from "@/services/posts";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

export default function SinglePost({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter(); 
  // Unwrapping params in Nextjs 15+ needs await, but we can use React.use() or just useEffect hook if we treat it as promise
  // actually params is a promise in recent Next versions.

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const unwrappedParams = use(params);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await postsService.getPost(unwrappedParams.id);
        setPost(data);
      } catch (error) {
        console.error("Failed to fetch post", error);
        // router.push("/404");
      } finally {
        setLoading(false);
      }
    };

    if (unwrappedParams.id) {
        fetchPost();
    }
  }, [unwrappedParams.id]);

  if (loading) {
       return (
          <div className="flex justify-center items-center min-h-screen">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          </div>
      );
  }

  if (!post) return null;

  return (
    <article className="format-standard">
      <div className="container mx-auto px-6 lg:px-12 py-20">
        <div className="entry-header text-center max-w-4xl mx-auto mb-12">
          <div className="entry-meta text-xs font-bold uppercase tracking-[2px] text-[#888888] mb-4">
            <span className="cat-links">
              {post.tags.map((tag, i) => (
                  <span key={tag}>
                    <a href="#" className="hover:text-[#cc005f] transition-colors">{tag}</a>
                    {i < post.tags.length - 1 && <span className="mx-1"> </span>}
                  </span>
              ))}
            </span>
          </div>
          <h1 className="entry-title text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-[#151515]">
            {post.title}
          </h1>
          <ul className="entry-meta-header text-xs font-bold uppercase tracking-[2px] text-[#888888] flex justify-center space-x-4">
            <li>Views: {post.views}</li>
            <li>User {post.userId}</li>
          </ul>
        </div>

        <div className="entry-thumb mb-12 flex justify-center">
             {/* Using a placeholder because dummyjson doesn't provide large images for posts, and local images are small thumbs */}
             <div className="w-full max-w-4xl h-[400px] md:h-[500px] bg-gray-200 flex items-center justify-center bg-cover bg-center"
                style={{ backgroundImage: `url(/images/thumbs/single/standard/standard-1000.jpg)` }}
             >
             </div>
        </div>

        <div className="entry-content max-w-3xl mx-auto text-lg leading-8 text-[#555555] font-serif">
          <p className="lead text-2xl mb-8 font-bold">
            {post.body.substring(0, 100)}...
          </p>
          <p className="mb-8">
            {post.body}
          </p>
          <div className="bg-gray-100 p-6 rounded my-8">
              <div className="flex items-center space-x-4">
                  <span className="text-xl">👍 {post.reactions.likes}</span>
                  <span className="text-xl">👎 {post.reactions.dislikes}</span>
              </div>
          </div>
        </div>
      </div>
    </article>
  );
}
