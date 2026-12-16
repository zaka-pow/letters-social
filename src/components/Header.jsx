function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <span className="logo" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m3.5 7.5 8.5 6 8.5-6" />
          </svg>
        </span>
        <div>
          <h1 className="brand">Letters Social Mini</h1>
          <p className="tagline">Bảng tin lớp Ứng dụng Web</p>
        </div>
      </div>
    </header>
  );
}
export default Header;