"use client";

import "./page.css";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HomePage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    amount: "",
    paymentMode: "UPI",
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleChange(e: { target: { name: any; value: any; }; }) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: { preventDefault: () => void; }) {
    e.preventDefault();
    console.log("Donation Data:", formData);
    alert("🙏 Dhanyavaad! Aapki donation request submit ho gayi.");
  }

  return (
    <div className="home_container">
      <button className="back-btn" onClick={() => router.back()}>
        ← Back
      </button>

      <h1>🛕 JAY MATA DI 🙏</h1>
      <p className="subtitle">
        Mandir Nirman ke liye aapka sahyog anmol hai
      </p>

      <form className="donation-form" onSubmit={handleSubmit}>
        <h2>🙏 Donation Form</h2>

        <input
          type="text"
          name="name"
          placeholder="Donor Name"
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

        <input
          type="address"
          name="address"
          placeholder="address"
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Donation Amount (₹)"
          required
          onChange={handleChange}
        />

        <select name="paymentMode" onChange={handleChange}>
          <option value="UPI">UPI</option>
          <option value="Bank">Bank Transfer</option>
          <option value="Cash">Cash</option>
        </select>

        <button type="submit" className="donate-btn">
          🙏 Donate Now
        </button>
      </form>
    </div>
  );
}
