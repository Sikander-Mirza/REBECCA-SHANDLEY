import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";

const Footer = () => {
  return (
<footer className="border-t border-border py-12">
  <div className="max-w-6xl mx-auto px-6 md:px-12">
    <div className="grid gap-6 items-center md:grid-cols-3">
      {/* Left */}
      <div className="md:justify-self-start justify-self-center">
        <Link
          to="/"
          className="font-display text-sm md:text-base tracking-[0.3em] uppercase whitespace-nowrap"
        >
          REBECCA SHANDLEY
        </Link>
      </div>

      {/* Center */}
      <div className="justify-self-center text-center space-y-4 mb-9">
        <div className="flex items-center justify-center gap-6">
          <a
            href="https://www.instagram.com/rebeccashandley?igsh=MWUzMXl4dDV2cDBwdw%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>

          <a
            href="https://www.tiktok.com/@rebeccashandley?_r=1&_t=ZS-95xiCCZHQpg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="TikTok"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
          </a>

          <a
            href="https://www.facebook.com/share/1AQEA4G6hJ/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Facebook"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        <a
          href="mailto:info@rebeccashandley.com"
          className="block text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          info@rebeccashandley.com
        </a>
      </div>

      {/* Right */}
      <div className="md:justify-self-end justify-self-center">
        <p className="text-xs text-muted-foreground tracking-wider text-center md:text-right">
          © {new Date().getFullYear()} All Rights Reserved
        </p>
      </div>
    </div>
  </div>
</footer>
  );
};

export default Footer;