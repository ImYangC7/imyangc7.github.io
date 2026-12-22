export default function Navigation({ siteTitle }: { siteTitle: string }) {
  return (
    <header className="site-nav">
      <div className="site-width nav-inner">
        <a className="wordmark" href="#top">{siteTitle}</a>
      </div>
    </header>
  );
}
