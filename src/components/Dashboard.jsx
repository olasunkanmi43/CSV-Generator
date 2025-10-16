import React, { useState } from "react";

export default function Dashboard({ onLogout }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [records, setRecords] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addRecord = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setRecords([...records, formData]);
    setFormData({ name: "", email: "", message: "" });
  };

  const generateCSV = () => {
    if (records.length === 0) return alert("No data to export!");
    const csvHeaders = ["Name,Email,Message"];
    const csvRows = records.map((r) => `${r.name},${r.email},${r.message}`);
    const csvContent = [csvHeaders, ...csvRows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "records.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearRecords = () => setRecords([]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-white text-gray-800">
      {/* Navbar */}
      <header className="bg-white shadow-md py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">CSV Generator</h1>
          <div className="flex gap-4">
            <button
              onClick={clearRecords}
              className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
            >
              Clear All
            </button>
            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="text-center py-12 bg-blue-100">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Generate CSV Files
        </h2>
      </section>

      {/* CSV Form */}
      <section
        id="generate"
        className="flex justify-center items-center py-10 px-4"
      >
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold mb-6 text-center text-gray-700">
            Add a Record
          </h3>
          <form onSubmit={addRecord} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Add Record
            </button>
          </form>
        </div>
      </section>

      {/* Table */}
      <section className="py-10 px-4">
        <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-700">All Records</h3>
            <button
              onClick={generateCSV}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Download CSV
            </button>
          </div>

          {records.length === 0 ? (
            <p className="text-gray-500 text-center py-10">
              No records added yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 rounded-lg">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="border px-4 py-2 text-left text-gray-700">
                      Name
                    </th>
                    <th className="border px-4 py-2 text-left text-gray-700">
                      Email
                    </th>
                    <th className="border px-4 py-2 text-left text-gray-700">
                      Message
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="border px-4 py-2">{r.name}</td>
                      <td className="border px-4 py-2">{r.email}</td>
                      <td className="border px-4 py-2">{r.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-50 text-gray-700 py-8 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <p className="text-sm md:text-base">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold">
              <span className="text-blue-600">Olasunkanmi </span>
            </span>
             Built with 
            <span className="font-medium text-gray-900"> React</span> &
            <span className="font-medium text-blue-600"> TailwindCSS</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
