const articles = [
  {
    image: "/assets/generated/blog-asean.dim_800x500.jpg",
    title:
      "The ASEAN Market Is Open for Indian Business: StartupFlora Leads MSMEs Toward Global Growth",
    slug: "asean-market",
  },
  {
    image: "/assets/generated/blog-china.dim_800x500.jpg",
    title:
      "Startup Flora's Strategic MOU with China's Govt Officials to Empower Indian Business Ecosystem",
    slug: "india-china-mou",
  },
  {
    image: "/assets/generated/blog-nepal.dim_800x500.jpg",
    title:
      "Honoured as Global Ambassador by Putalibazar Municipality Office, Nepal",
    slug: "nepal-ambassador",
  },
];

function ArticleCard({ image, title, slug }: (typeof articles)[0]) {
  return (
    <article
      className="group rounded-2xl overflow-hidden bg-white transition-all duration-300"
      style={{
        border: "1px solid #E0E0E0",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 32px rgba(26,92,42,0.12)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 2px 10px rgba(0,0,0,0.05)";
      }}
    >
      {/* Image wrapper */}
      <div className="relative overflow-hidden" style={{ height: 200 }}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Badge */}
        <span
          className="absolute top-3 left-3 text-xs font-bold text-white rounded-full px-3 py-1"
          style={{ backgroundColor: "#1A5C2A" }}
        >
          Highlight
        </span>
        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: "rgba(26,92,42,0.5)" }}
        >
          <span className="text-white font-bold text-sm">View More</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className="font-display font-bold text-base leading-snug mb-4"
          style={{
            color: "#1A1A1A",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}
        </h3>
        <a
          href={`#blog-${slug}`}
          className="inline-flex items-center gap-1 text-sm font-bold no-underline transition-opacity duration-150 hover:opacity-70"
          style={{ color: "#1A5C2A" }}
        >
          Read full article →
        </a>
      </div>
    </article>
  );
}

export function BlogSection() {
  return (
    <section
      id="blog"
      style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2
          className="font-display font-extrabold text-3xl md:text-4xl mb-10"
          style={{ color: "#1A1A1A" }}
        >
          <span>Startupflora </span>
          <span className="animate-blink" aria-hidden="true">
            _
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
}
