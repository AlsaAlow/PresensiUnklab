export default function History() {
    const data = JSON.parse(localStorage.getItem("attendance"));
  
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Riwayat</h1>
  
        {data ? (
          <div className="bg-white p-4 rounded shadow">
            <p>Tanggal: {data.date}</p>
            <p>Check-in: {data.checkin}</p>
            <p>Check-out: {data.checkout}</p>
            <p>Status: {data.status}</p>
          </div>
        ) : (
          <p>Belum ada data</p>
        )}
      </div>
    );
  }