export default function MasonryGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
      {children}
    </div>
  );
}
