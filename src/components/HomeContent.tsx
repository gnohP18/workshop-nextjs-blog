"use client";

import { Post, postsService } from "@/services/posts";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import HeroSlider from "./HeroSlider";
import MasonryGrid from "./MasonryGrid";
import Pagination from "./Pagination";
import PostBrick from "./PostBrick";

export default function HomeContent() {
  const searchParams = useSearchParams();
  const [posts, setPosts] = useState<Post[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const page = Number(searchParams.get("page")) || 1;
  const limit = 12;
  const skip = (page - 1) * limit;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await postsService.getPosts(skip, limit);
        setPosts(response.posts);
        setTotal(response.total);
      } catch (error) {
        console.error("Failed to fetch posts", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [skip, limit]);

  if (loading) {
      return (
          <div className="flex justify-center items-center min-h-screen">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
          </div>
      );
  }

  return (
    <>
      <HeroSlider posts={posts} />
      
      <section id="bricks" className="py-20 bg-[#f2f2f2]">
        <div className="container mx-auto px-6 lg:px-12">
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

          <Pagination total={total} limit={limit} />
        </div>
      </section>
    </>
  );
}
