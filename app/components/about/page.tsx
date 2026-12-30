"use client";

import { useState } from "react";

export default function About() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, course }),
    });

    if (response.ok) {
      alert("Student Saved Successfully!");
      setName("");
      setEmail("");
      setPhone("");
      setCourse("");
    } else {
      alert("Failed to save student");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">
          Student Registration
        </h1>

        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="w-full border p-3 rounded-lg"
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="w-full border p-3 rounded-lg"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <select
          className="w-full border p-3 rounded-lg"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          <option value="Web Development">Web Development</option>
          <option value="Medical Coding">Medical Coding</option>
          <option value="Montessori">Montessori</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Register Student
        </button>
      </form>
    </main>
  );
}