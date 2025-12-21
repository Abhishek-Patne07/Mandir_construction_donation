/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import "./page.css";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Contact_Page() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    message: "",
  });

  function handleChange(e: { target: { name: any; value: any; }; }) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: { preventDefault: () => void; }) {
    e.preventDefault();
    console.log("Contact Message:", formData);
    alert("🙏 Dhanyavaad! Aapka sandesh mil gaya hai.");
  }

  return (
    <div className="contact_container">
      <button className="back-btn" onClick={() => router.back()}>
        ← Back
      </button>

      <div className="contact_content">
        <h1>📞 Contact Us</h1>

        <p className="blessing">
          JAY MATA DI 🙏  
          Aap kisi bhi prakar ki jankari ke liye humse sampark kar sakte hain.
        </p>

        <div className="contact_info">
          <p>📍 <strong>Address:</strong> Mandir Road, Your City, India</p>
          <p>📞 <strong>Phone:</strong> +91 98765 43210</p>
          <p>📧 <strong>Email:</strong> mandirtrust@gmail.com</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>📝 Send Us a Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            onChange={handleChange}
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            required
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="send-btn">
            📩 Send Message
          </button>
        </form>

        <p className="thank_you">
          🙏 Aapka sampark hamare liye mahatvapurn hai.
        </p>
      </div>
    </div>
  );
}
