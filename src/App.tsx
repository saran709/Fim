import { FormEvent, useMemo, useState } from "react";

// Change `SITE_DOMAIN` in one place to update all domain references and links across the page.
const SITE_DOMAIN = "moviesda36.com";
const SITE_DOMAIN_LABEL = SITE_DOMAIN.charAt(0).toUpperCase() + SITE_DOMAIN.slice(1);
const SITE_BASE_URL = `https://${SITE_DOMAIN}`;

// Replace placeholder `href` and `downloadText` values with real destination URLs and link labels.
type MovieItem = {
  title: string;
  detail: string;
  badge?: string;
  downloadText?: string;
  href: string;
};

type CategoryItem = {
  label: string;
  href: string;
  isNewPage?: boolean;
};

const latestMovies: MovieItem[] = [
  {
    title: "Maan Karate (2014) Original DVDRip",
    detail: " Tamil 2014 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Arunachalam (1997) Original DVDRip",
    detail: " Tamil 1997 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Uzhaippali (1993) Original DVDRip",
    detail: " Tamil 1993 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Thiruthani (2012) Original DVDRip",
    detail: " Tamil 2012 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Sivaji (2007) Original DVDRip",
    detail: " Tamil 2007 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Deepavali (2007) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Ananthapurathu Veedu (2010) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Thaandavam (2012) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Ponnumani (1993) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Sachein (2005) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Uyire (1998) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Unnai Ninaithu (2002) Original DVDRip",
    detail: " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Drohi (2010) Original DVDRip (Rating: 6.4/10)",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    badge: "HD",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Enemy (2021) Original DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Vaayai Moodi Pesavum (2014), Idhu Kathirvelan Kadhal (2014) HD DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    badge: "HD",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Azhagai Irukkirai Bayamai Irukkirathu (2006), Punnagai Poove (2003) ​HD DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Oviya Win Kadhal Kathai (2021) Original DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Prithviraj’s Mozhi (2007) HD DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    badge: "HD",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Keshavan (2021) Original DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
  {
    title: "Pazhagiya Naatkal (2021) Original DVDRip",
    detail: " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ",
    downloadText: "Download Now",
    href: `${SITE_BASE_URL}/movies.php`,
  },
];

const featuredDownloadCategory: CategoryItem = {
  label: "Tamil 2026 Movies",
  href: `${SITE_BASE_URL}/moviesda-tamil-movies-2026/`,
  isNewPage: true,
};

const downloadCategories: CategoryItem[] = [
  { label: "Tamil 2026 Movies", href: `${SITE_BASE_URL}/tamil-2026-movies/` },
  { label: "Tamil 2025 Movies", href: `${SITE_BASE_URL}/tamil-2025-movies/` },
  { label: "Tamil 2024 Movies", href: `${SITE_BASE_URL}/tamil-2024-movies/` },
  { label: "Tamil 2023 Movies", href: `${SITE_BASE_URL}/tamil-2023-movies/` },
  { label: "Tamil 2022 Movies", href: `${SITE_BASE_URL}/tamil-2022-movies/` },
  { label: "Tamil 2021 Movies", href: `${SITE_BASE_URL}/tamil-2021-mo1vies/` },
  { label: "Tamil 2020 Movies", href: `${SITE_BASE_URL}/tamil-2020-movies/` },
  { label: "Tamil 2019 Movies", href: `${SITE_BASE_URL}/tamil-2019-movies/` },
  { label: "Tamil 2018 Movies", href: `${SITE_BASE_URL}/tamil-2018-movies/` },
  { label: "Tamil 2017 Movies", href: `${SITE_BASE_URL}/tamil-2017-movies/` },
  { label: "Tamil 2016 Movies", href: `${SITE_BASE_URL}/tamil-2016-movies/` },
  { label: "Tamil 2015 Movies", href: `${SITE_BASE_URL}/tamil-2015-movies/` },
  { label: "Tamil 2012 Movies", href: `${SITE_BASE_URL}/tamil-2012-movies/` },
  { label: "Tamil Movies Collection", href: `${SITE_BASE_URL}/tamil-movies-collection/` },
  { label: "Tamil Single Parts Movies", href: `${SITE_BASE_URL}/moviesda-tamil-collections/` },
  { label: "Tamil HD Mobile Movies", href: `${SITE_BASE_URL}/tamil-hd-movies/` },
  { label: "Tamil Dubbed Movies [Hollywood]", href: "https://www.isaidub.world/" },
];

const moreCategories: CategoryItem[] = [
  { label: "Tamil A to Z Movies", href: `${SITE_BASE_URL}/tamil-atoz-movies/` },
  { label: "Latest Tamil Web Series", href: `${SITE_BASE_URL}/tamil-web-series-download/` },
  { label: "Tamil Dubbed Movies [Indian Movies]", href: `${SITE_BASE_URL}/tamil-dubbed-movies/` },
  { label: "Tamil Daily Movies", href: `${SITE_BASE_URL}/tamilrockers-movies/` },
];

const requestMovieCategory: CategoryItem = {
  label: "Request a Movie",
  href: `${SITE_BASE_URL}/page/movie-request/`,
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="section-title">{children}</h2>;
}

function CategoryRow({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="category-row" href={href}>
      <img src="/assets/folder.svg" alt="" width="15" height="15" />
      <span>{children}</span>
    </a>
  );
}

function getInitialSearchQuery() {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

export default function App() {
  const [query, setQuery] = useState(getInitialSearchQuery);
  const [activeQuery, setActiveQuery] = useState(getInitialSearchQuery);
  const filteredMovies = useMemo(() => {
    const search = activeQuery.trim().toLowerCase();
    return search
      ? latestMovies.filter((movie) => movie.title.toLowerCase().includes(search))
      : latestMovies;
  }, [activeQuery]);

  function handleSearch(event: FormEvent) {
    event.preventDefault();
    setActiveQuery(query);
    document.querySelector("#latest-updates")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="site-shell">
      <div className="site-column">
        <header>
          <div className="brand">
            <h1>Moviesda.Mobi</h1>
            <p>Name Of Quality</p>
          </div>
          <div className="community">
            <p className="telegram">
              Join our <a href="#footer">Telegram Channel</a> for the Latest Updates and News!
            </p>
            <div className="bookmark">
              <p>Moviesda.io</p>
              <span>(Please Bookmark &amp; Search)</span>
            </div>
            <form className="movie-search" onSubmit={handleSearch}>
              <label className="sr-only" htmlFor="movie-query">
                Search movies and web series
              </label>
              <input
                id="movie-query"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search movies, web series…"
              />
              <button type="submit">
                <img src="/assets/search.svg" alt="" width="17" height="17" />
                Search Movie
              </button>
            </form>
          </div>
        </header>

        <section>
          <SectionTitle>Moviesda Trends</SectionTitle>
          <div className="about">
            <p>
              <strong>Moviesda.Mobi -&gt;</strong> Tamil Full Movies Download Tamil 2026 Movies Download Moviesda Latest Tamil Movies 720p 1080p HD Download isaimini Movies Download Moviesda 2026 HD Movies Download Moviesda.io
            </p>
            <h3>Moviesda</h3>
            <p>Moviesda is a leading website for downloading all Tamil movies, Tamil movies 2026, Tamil dubbed movies, and latest Tamil web series in 360p 720p and 1080p HD.</p>
            <h3>Moviesda 2026 Tamil Movies</h3>
            <p>Moviesda 2026 Tamil Movies, Moviesda Latest HD Movies Download 2026. Moviesda Tamil 1080p Movies Download 2026. Moviesda Tamil webseries download, Moviesda Tamil Dubbed Movies.</p>
            <h3>Moviesda 2025 Tamil Movies</h3>
            <p>Moviesda 2025 Tamil Movies, Moviesda Tamil Movies Download 2025. Moviesda 720p 4K Movies Download</p>
            <p className="browse-note">Browse all categories of movies below the Moviesda download menu section.</p>
          </div>
        </section>

        <section id="latest-updates">
          <SectionTitle>Moviesda Latest Updates</SectionTitle>
          <div className="updates-heading">
            <strong>Moviesda Tamil</strong> <span>Latest Movies Updates</span>
          </div>
          {filteredMovies.length ? (
            filteredMovies.map(({ title, detail, badge, downloadText = "Download Now", href }) => (
              <article className="movie-row" key={title}>
                {badge && <span className="hd-badge">[HD]</span>}
                <strong>{badge ? ` ${title}` : title}</strong>
                {detail}
                <a href={href}>{downloadText}</a>
              </article>
            ))
          ) : (
            <p className="no-results">No movies found. Try another search.</p>
          )}
        </section>

        <section id="moviesda-downloads">
          <SectionTitle>Moviesda Downloads</SectionTitle>
          <CategoryRow href={featuredDownloadCategory.href}>
            {featuredDownloadCategory.label}{" "}
            {featuredDownloadCategory.isNewPage && <span className="new-page">(New Page)</span>}
          </CategoryRow>
          {downloadCategories.map((category) => (
            <CategoryRow key={category.label} href={category.href}>
              {category.label}
            </CategoryRow>
          ))}
          <SectionTitle>More Categories</SectionTitle>
          {moreCategories.map((category) => (
            <CategoryRow key={category.label} href={category.href}>
              {category.label}
            </CategoryRow>
          ))}
          <SectionTitle>More Choices</SectionTitle>
          <CategoryRow href={requestMovieCategory.href}>
            {requestMovieCategory.label}
          </CategoryRow>
        </section>

        <section id="official-notice">
          <SectionTitle>Official Moviesda Website Notice</SectionTitle>
          <div className="notice">
            <p><strong>{SITE_DOMAIN_LABEL}</strong> is the only official and current website of Moviesda for downloading <strong>Tamil movies</strong> and the <strong>latest tamil web series</strong>.</p>
            <p>For your online safety, privacy, and best user experience, always download content only from our official website - <span>{SITE_DOMAIN}</span>.</p>
            <p>Any other website claiming to be Moviesda is fake, unauthorized, and not associated with us. Avoid duplicate or misleading sites and trust only the original source.</p>
          </div>
          <div className="tags-title">Page Tags :</div>
          <p className="tags">Moviesda Tamil Movies Download Moviesda 2026, Moviesda Latest Tamil HD Movies 1080p 720p Download, Moviesda.io, Moviesda.com. Tamil Latest Mobile Movies Download, isaimini 2026 Movies Download, Moviesda Watch Tamil Movies Online, isaimini.com, Moviesda.Mobi</p>
        </section>

        <footer id="footer">
          <p className="footer-nav">Moviesda Home | Disclaimer</p>
          <div className="copyright">
            <p>© Moviesda.io</p>
            <p>All Right Reserved</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
