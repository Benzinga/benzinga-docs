export const PartnerCatalog = () => {
  const partners = [
    {
      name: "NewsQuantified",
      logo: "/images/partners/newsquantified.svg",
      category: "data",
      label: "Data partner",
      description:
        "News analytics that match news events with market data to measure their impact on stock prices.",
      tags: ["News analytics"],
      endpoint: "/api/v2/newsquantified",
      href: "/partners/newsquantified/overview",
      keywords: "news analytics market data stock price impact sentiment",
    },
    {
      name: "Winston AI",
      logo: "/images/partners/wnstn.svg",
      category: "ai",
      label: "AI partner",
      status: "Coming soon",
      description:
        "Powered by WNSTN: Copilot, the compliance-first AI co-pilot, and the Content API for AI-driven content and insights.",
      tags: ["Copilot", "Content API"],
      href: "/partners/winston-ai/introduction",
      keywords: "wnstn winston artificial intelligence copilot digest story lens summaries questions investment ideas sdk",
    },
  ];

  const categories = [
    { id: "all", label: "All" },
    { id: "data", label: "Data" },
    { id: "ai", label: "AI" },
  ];

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const q = query.trim().toLowerCase();
  const visible = partners.filter((p) => {
    const inCategory = category === "all" || p.category === category;
    const text = (p.name + " " + p.description + " " + p.keywords).toLowerCase();
    return inCategory && (!q || text.includes(q));
  });
  const countFor = (id) =>
    partners.filter((p) => id === "all" || p.category === id).length;

  return (
    <div className="bz-partner-catalog not-prose">
      <div className="bz-partner-controls">
        <input
          className="bz-partner-search"
          type="search"
          placeholder="Search partners"
          aria-label="Search partners"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="bz-partner-chips" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={"bz-partner-chip" + (category === c.id ? " active" : "")}
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
            >
              {c.label} <span className="bz-partner-chip-count">{countFor(c.id)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bz-partner-count">
        {visible.length} {visible.length === 1 ? "partner" : "partners"}
      </div>

      {visible.length === 0 ? (
        <div className="bz-partner-empty">
          No partners match your search.
        </div>
      ) : (
        <div className="bz-partner-grid">
          {visible.map((p) => (
            <a key={p.name} className="bz-partner-card" href={p.href}>
              <div className="bz-partner-head">
                {p.logo ? (
                  <img className="bz-partner-logo" src={p.logo} alt={p.name + " logo"} />
                ) : (
                  <span className="bz-partner-icon" style={{ background: p.color }}>
                    {p.initial}
                  </span>
                )}
                <div>
                  <div className="bz-partner-name">{p.name}</div>
                  <div className="bz-partner-label">
                    {p.label}
                    {p.status && <span className="bz-partner-status">{p.status}</span>}
                  </div>
                </div>
              </div>
              <p className="bz-partner-desc">{p.description}</p>
              <div className="bz-partner-tags">
                {p.tags.map((t) => (
                  <span key={t} className="bz-partner-tag">
                    {t}
                  </span>
                ))}
                {p.endpoint && (
                  <span className="bz-partner-endpoint">
                    <span className="bz-partner-get">GET</span>
                    <code>{p.endpoint}</code>
                  </span>
                )}
              </div>
              <div className="bz-partner-foot">View partner →</div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
