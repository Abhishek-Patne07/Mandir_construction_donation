import Link from "next/link";
import "./page.css";

export default function Footer() {
  return (
    <footer className="mandir-footer">

      {/* 🔹 TOP SECTION */}
      <div className="footer-top">

        {/* LEFT */}
        <div className="footer-col">
          <h2>JAY MATA DI 🙏</h2>
          <p>
            Mandir Nirman ek pavitra karya hai.  
            Aapka sahyog bhagwan ke charno me arpan hai.
          </p>
        </div>

        {/* CENTER – NAV LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/navbar/home">Home</Link></li>
            <li><Link href="/navbar/about_us">About Us</Link></li>
            <li><Link href="/navbar/contact_us">Contact Us</Link></li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h3>Temple Address</h3>
          <p>
            Shree Mandir Trust<br />
            Bharat, India 🇮🇳
          </p>
          <p>📞 +91 XXXXX XXXXX</p>
        </div>

      </div>

      {/* 🔹 BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© 2025 Mandir Nirman Trust | JAY MATA DI 🙏</p>
      </div>

    </footer>
  );
}
