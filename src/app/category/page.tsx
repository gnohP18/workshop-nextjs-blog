"use client";

import { Post, postsService } from "@/services/posts";
import { Suspense, useEffect, useState } from "react";
import MasonryGrid from "../../components/MasonryGrid";
import Pagination from "../../components/Pagination";
import PostBrick from "../../components/PostBrick";

function CategoryContent() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await postsService.getPosts(0, 12);
        setPosts(response.posts);
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
      return (
          <div className="flex justify-center items-center min-h-screen">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          </div>
      );
  }

  return (
      <section id="bricks" className="py-20 bg-[#f2f2f2]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">Category: All</h1>
          </div>

          <MasonryGrid>
            {posts.map((post, index) => (
                <PostBrick
                  key={post.id}
                  type="standard"
                  image={`/images/thumbs/masonry/work${(index % 7) + 1}.jpg`}
                  categories={post.tags}
                  title={post.title}
                  excerpt={post.body.substring(0, 150) + "..."}
                  link={`/blog/${post.id}`}
                />
            ))}
          </MasonryGrid>

          <Pagination total={100} limit={12} />
        </div>
      </section>
  );
}

export default function Category() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CategoryContent />
    </Suspense>
  );
}
