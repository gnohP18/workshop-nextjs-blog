import Image from "next/image";
import Link from "next/link";

type PostType = "standard" | "video" | "audio" | "gallery" | "quote" | "link";

interface PostBrickProps {
  type?: PostType;
  title?: string;
  excerpt?: string;
  image?: string;
  date?: string;
  author?: string;
  categories?: string[];
  link?: string;
  quote?: string;
  quoteAuthor?: string;
}

export default function PostBrick({
  type = "standard",
  title,
  excerpt,
  image,
  categories = [],
  link = "/blog/single-standard",
  quote,
  quoteAuthor,
}: PostBrickProps) {
  
  if (type === "quote") {
    return (
      <article className="brick entry format-quote bg-[#151515] p-8 md:p-10 text-center mb-8 break-inside-avoid">
        <div className="entry-thumb">
          <blockquote className="m-0 p-0 border-none">
            <p className="text-white text-xl md:text-2xl leading-relaxed font-serif italic mb-6">
              {quote}
            </p>
            <cite className="text-[#cc005f] text-sm font-bold uppercase tracking-[2px] not-italic">
              {quoteAuthor}
            </cite>
          </blockquote>
        </div>
      </article>
    );
  }

  return (
    <article className="brick entry mb-10 break-inside-avoid">
      {image && (
        <div className="entry-thumb mb-6 relative group">
          <Link href={link} className="thumb-link block relative overflow-hidden">
            <Image
              src={image}
              alt={title || "Post image"}
              width={600}
              height={400}
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
            {type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                    <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6 ml-1 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                </div>
            )}
             {type === "audio" && (
                <div className="absolute bottom-0 left-0 w-full bg-[#151515] p-2">
                    {/* Placeholder for audio player visual */}
                    <div className="h-8 bg-gray-700 rounded w-full flex items-center px-2">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                        <div className="h-1 bg-gray-500 flex-1 ml-2"></div>
                    </div>
                </div>
            )}
          </Link>
        </div>
      )}

      <div className="entry-text">
        <div className="entry-header mb-4">
          <div className="entry-meta text-xs font-bold uppercase tracking-[2px] text-[#888888] mb-2">
            <span className="cat-links">
              {categories.map((cat, index) => (
                <span key={cat}>
                  <a href="#" className="hover:text-[#cc005f] transition-colors">{cat}</a>
                  {index < categories.length - 1 && <span className="mx-1"> </span>}
                </span>
              ))}
            </span>
          </div>

          <h1 className="entry-title text-2xl font-bold leading-tight mb-0">
            <Link href={link} className="text-[#151515] hover:text-[#cc005f] transition-colors">
              {title}
            </Link>
          </h1>
        </div>
        <div className="entry-excerpt text-[#666666] leading-7">
          {excerpt}
        </div>
      </div>
    </article>
  );
}
