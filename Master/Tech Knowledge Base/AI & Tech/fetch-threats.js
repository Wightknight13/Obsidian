async function fetchThreats() {
  const PROXY = "https://api.allorigins.win/get?url=";
  const NCSC_FEED = encodeURIComponent("https://www.ncsc.gov.uk/api/1/services/v1/news-rss-feed.xml");

  const res = await fetch(PROXY + NCSC_FEED);
  const json = await res.json();
  const xml = json.contents;

  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, "text/xml");
  const items = Array.from(doc.querySelectorAll("item")).slice(0, 8);

  const finKeywords = [
    "financ", "bank", "payment", "fraud", "ransomware",
    "phishing", "credential", "breach", "critical", "vulnerabilit"
  ];

  const allItems = items.map(item => {
    const title = item.querySelector("title")?.textContent || "";
    const desc  = item.querySelector("description")?.textContent?.replace(/<[^>]+>/g, "").trim() || "";
    const link  = item.querySelector("link")?.textContent || "";
    const date  = item.querySelector("pubDate")?.textContent || "";
    const isFinance = finKeywords.some(kw =>
      title.toLowerCase().includes(kw) || desc.toLowerCase().includes(kw)
    );
    return { title, desc, link, date, isFinance };
  });

  const sorted = [
    ...allItems.filter(i => i.isFinance),
    ...allItems.filter(i => !i.isFinance)
  ].slice(0, 6);

  const now = new Date().toLocaleString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });

  let md = `> [!warning] Last refreshed: ${now} — Source: [NCSC UK](https://www.ncsc.gov.uk/section/keep-up-to-date/reports-advisories)\n\n`;

  if (sorted.length === 0) {
    md += "_No recent threats found._\n";
  } else {
    for (const item of sorted) {
      const tag = item.isFinance ? "🏦 " : "";
      const shortDate = item.date
        ? new Date(item.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
        : "";
      const snippet = item.desc.length > 200 ? item.desc.slice(0, 200) + "…" : item.desc;
      md += `### ${tag}${item.title}\n`;
      md += `*${shortDate}* · [Read more](${item.link})\n\n`;
      md += `${snippet}\n\n`;
      md += `---\n\n`;
    }
  }

  return md;
}

module.exports = fetchThreats;
