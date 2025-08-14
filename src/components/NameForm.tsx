"use client";
import { useState } from "react";

export default function NameForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess(false);
    setError("");
    try {
      const res = await fetch("/api/names", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName }),
      });
      if (res.ok) {
        setSuccess(true);
        setFirstName("");
        setLastName("");
      } else {
        setError("Failed to submit. Try again.");
      }
    } catch {
      setError("Failed to submit. Try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8 p-6 border border-gray-300 rounded-lg bg-white shadow-lg">
      <label className="text-gray-800 font-medium">
        First Name:
        <input
          type="text"
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
          required
          className="ml-2 border border-gray-400 px-3 py-2 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </label>
      <label className="text-gray-800 font-medium">
        Last Name:
        <input
          type="text"
          value={lastName}
          onChange={e => setLastName(e.target.value)}
          required
          className="ml-2 border border-gray-400 px-3 py-2 rounded-md text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </label>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium transition-colors">Submit</button>
      {success && <div className="text-green-700 font-medium">Name submitted successfully!</div>}
      {error && <div className="text-red-700 font-medium">{error}</div>}
    </form>
  );
} 