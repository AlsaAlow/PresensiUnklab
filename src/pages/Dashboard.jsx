import { Link } from "react-router-dom";

export default function Dashboard() {
  const data = JSON.parse(localStorage.getItem("attendance"));
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Halo, {user?.name || "User"}
      </h1>

      <p className="mt-2">
        Status hari ini:{" "}
        {data ? "Sudah absen" : "Belum absen"}
      </p>

      <div className="mt-6 space-y-3">
        <Link
          to="/checkin"
          className="block bg-green-500 text-white p-3 rounded text-center"
        >
          Check In
        </Link>

        <Link
          to="/checkout"
          className="block bg-red-500 text-white p-3 rounded text-center"
        >
          Check Out
        </Link>

        <Link
          to="/history"
          className="block bg-gray-700 text-white p-3 rounded text-center"
        >
          Riwayat
        </Link>
      </div>
    </div>
  );
}