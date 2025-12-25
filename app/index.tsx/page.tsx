import Navbar from "../navbar/page";
import Footer from "../footer/page";
import "./page.css";

export default function Index() {
  return (
    <>
      <Navbar />

      <div className="donation-container">

        {/* 🔹 100vh HERO */}
        <section className="donation-hero">
          <h1>JAY MATA DI 🙏</h1>
          <p>
            Your valuable donation will help us in the construction of the temple.
            Together, let us build a sacred place filled with faith, peace, and devotion.
          </p>
        </section>

        {/* 🔹 50vh MID */}
        <section className="donation-mid">
          <h2>Why Donate?</h2>
          <p>
            Aapka chhota sa yogdan bhi mandir nirman me bada sahyog ban sakta hai 🙏
          </p>
        </section>

        {/* 🔹 FOOTER FULL SECTION */}
        <section className="donation-footer">
          <Footer />
        </section>

      </div>
    </>
  );
}
