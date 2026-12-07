import { FormEvent, useMemo, useState } from "react";

const latestMovies = [
  ["Maan Karate (2014) Original DVDRip", " Tamil 2014 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added "],
  ["Arunachalam (1997) Original DVDRip", " Tamil 1997 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added "],
  ["Uzhaippali (1993) Original DVDRip", " Tamil 1993 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added "],
  ["Thiruthani (2012) Original DVDRip", " Tamil 2012 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added "],
  ["Sivaji (2007) Original DVDRip", " Tamil 2007 HD Movie 360p Mp4 HD, 720p Mp4 HD + 1080p HD Single Part Added "],
  ["Deepavali (2007) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Ananthapurathu Veedu (2010) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Thaandavam (2012) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Ponnumani (1993) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Sachein (2005) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Uyire (1998) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Unnai Ninaithu (2002) Original DVDRip", " Tamil Latest 2022 HD Movie 360p Mp4 HD, 320p Mp4 HD + 720p HD Single Part Added "],
  ["Drohi (2010) Original DVDRip (Rating: 6.4/10)", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ", "HD"],
  ["Enemy (2021) Original DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added "],
  ["Vaayai Moodi Pesavum (2014), Idhu Kathirvelan Kadhal (2014) HD DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ", "HD"],
  ["Azhagai Irukkirai Bayamai Irukkirathu (2006), Punnagai Poove (2003) ​HD DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added "],
  ["Oviya Win Kadhal Kathai (2021) Original DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added "],
  ["Prithviraj’s Mozhi (2007) HD DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added ", "HD"],
  ["Keshavan (2021) Original DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added "],
  ["Pazhagiya Naatkal (2021) Original DVDRip", " Tamil HD Movie Mp4, Mp4 HD + Single Part Added "],
];

const downloadCategories = [
  "Tamil 2026 Movies",
  "Tamil 2025 Movies",
  "Tamil 2024 Movies",
  "Tamil 2023 Movies",
  "Tamil 2022 Movies",
  "Tamil 2021 Movies",
  "Tamil 2020 Movies",
  "Tamil 2019 Movies",
  "Tamil 2018 Movies",
  "Tamil 2017 Movies",
  "Tamil 2016 Movies",
  "Tamil 2015 Movies",
  "Tamil 2012 Movies",
  "Tamil Movies Collection",
  "Tamil Single Parts Movies",
  "Tamil HD Mobile Movies",
  "Tamil Dubbed Movies [Hollywood]",
];

const moreCategories = [
  "Tamil A to Z Movies",
  "Latest Tamil Web Series",
  "Tamil Dubbed Movies [Indian Movies]",
  "Tamil Daily Movies",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="section-title">{children}</h2>;
}

function CategoryRow({ children }: { children: React.ReactNode }) {
  return (
    <a className="category-row" href="#moviesda-downloads">
      <img src="/assets/folder.svg" alt="" width="15" height="15" />
      <span>{children}</span>
    </a>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const filteredMovies = useMemo(() => {
    const search = activeQuery.trim().toLowerCase();
    return search
      ? latestMovies.filter(([title]) => title.toLowerCase().includes(search))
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
            filteredMovies.map(([title, detail, badge]) => (
              <article className="movie-row" key={title}>
                {badge && <span className="hd-badge">[HD]</span>}
                <strong>{badge ? ` ${title}` : title}</strong>
                {detail}
                <a href="#official-notice">Download Now</a>
              </article>
            ))
          ) : (
            <p className="no-results">No movies found. Try another search.</p>
          )}
        </section>

        <section id="moviesda-downloads">
          <SectionTitle>Moviesda Downloads</SectionTitle>
          <CategoryRow>
            Tamil 2026 Movies <span className="new-page">(New Page)</span>
          </CategoryRow>
          {downloadCategories.map((category) => (
            <CategoryRow key={category}>{category}</CategoryRow>
          ))}
          <SectionTitle>More Categories</SectionTitle>
          {moreCategories.map((category) => (
            <CategoryRow key={category}>{category}</CategoryRow>
          ))}
          <SectionTitle>More Choices</SectionTitle>
          <CategoryRow>Request a Movie</CategoryRow>
        </section>

        <section id="official-notice">
          <SectionTitle>Official Moviesda Website Notice</SectionTitle>
          <div className="notice">
            <p><strong>Moviesda36.com</strong> is the only official and current website of Moviesda for downloading <strong>Tamil movies</strong> and the <strong>latest tamil web series</strong>.</p>
            <p>For your online safety, privacy, and best user experience, always download content only from our official website - <span>moviesda36.com</span>.</p>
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
