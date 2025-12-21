"use client";

import "./page.css";
import { useRouter } from "next/navigation";

export default function About_Page() {
  const router = useRouter();

  return (
    <div className="about_container">
      <button className="back-btn" onClick={() => router.back()}>
        ← Back
      </button>

      <div className="about_content">
        <h1>🛕 About Our Mandir</h1>

        <p>
          JAY MATA DI 🙏  
          Yeh pavitra mandir bhakton ki shraddha aur vishwas ka pratik hai.
          Is mandir ka nirman samaj ke dharmik aur sanskritik moolyon ko
          aage badhane ke liye kiya ja raha hai.
        </p>

        <h2>🎯 Our Mission</h2>
        <p>
          Hamara mission hai ek aisa mandir nirmit karna jahan sabhi bhakt
          shanti, bhakti aur positivity ka anubhav kar saken.
        </p>

        <h2>🌸 Our Vision</h2>
        <p>
          Yeh mandir aane wali peedhiyon ke liye dharmik shiksha aur
          sanskriti ka kendr banega.
        </p>

        <h2>🙏 Why Your Donation Matters</h2>
        <p>
          Aapka har ek yogdaan — chhota ya bada — mandir nirman me
          mahatvapurn bhumika nibhata hai. Aapka sahyog hi is pavitra karya
          ko sambhav banata hai.
        </p>

        <p className="trust_note">
          ✨ 100% donations mandir nirman ke liye hi upyog kiye jaate hain.
        </p>
      </div>
    </div>
  );
}
