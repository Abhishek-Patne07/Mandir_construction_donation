import "./page.css";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">JAY MATA DI 🙏</div>

      <ul className="nav-links">
        <li>
          <Link href="/navbar/home">Home</Link>
        </li>
        <li><Link href="/navbar/about_us">About Us</Link></li>
        <li><Link href="/navbar/contact_us">Contact Us</Link></li>
      </ul>
    </nav>
  );
}
