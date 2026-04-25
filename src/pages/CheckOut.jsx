export default function CheckOut() {
    const handleCheckOut = () => {
      const data = JSON.parse(localStorage.getItem("attendance"));
  
      if (!data) {
        alert("Belum check-in!");
        return;
      }
  
      data.checkout = new Date().toLocaleTimeString();
      localStorage.setItem("attendance", JSON.stringify(data));
  
      alert("Check-out berhasil!");
      window.location.href = "/dashboard";
    };
  
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Check Out</h1>
  
        <button
          onClick={handleCheckOut}
          className="bg-red-500 text-white p-2 rounded w-full"
        >
          Check Out
        </button>
      </div>
    );
  }