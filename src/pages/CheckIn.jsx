import { useState } from "react";

export default function CheckIn() {
  const [code, setCode] = useState("");

  const handleCheckIn = () => {
    if (code === "123456") {
      const data = {
        date: new Date().toLocaleDateString(),
        checkin: new Date().toLocaleTimeString(),
        checkout: "-",
        status: "Hadir",
      };

      localStorage.setItem("attendance", JSON.stringify(data));
      alert("Check-in berhasil!");
      window.location.href = "/dashboard";
    } else {
      alert("Password salah!");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Check In</h1>

      <input
        className="border p-2 w-full mb-3"
        placeholder="Masukkan password"
        onChange={(e) => setCode(e.target.value)}
      />

      <button
        onClick={handleCheckIn}
        className="bg-green-500 text-white p-2 rounded w-full"
      >
        Submit
      </button>
    </div>
  );
}