import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

export default function Dashboard() {
  const navigate = useNavigate();

  // Redirect to login if token is missing
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to continue");
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/login");
  };

  // 🐣 Sample analytics data
  const growthData = [
    { week: "Week 1", weight: 0.2 },
    { week: "Week 2", weight: 0.45 },
    { week: "Week 3", weight: 0.8 },
    { week: "Week 4", weight: 1.2 },
    { week: "Week 5", weight: 1.8 },
  ];

  const incomeData = [
    { month: "Jan", income: 300 },
    { month: "Feb", income: 450 },
    { month: "Mar", income: 600 },
    { month: "Apr", income: 700 },
    { month: "May", income: 900 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-yellow-50 p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-green-700">🌾 FinGrow Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold transition"
        >
          Logout
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white rounded-2xl p-6 shadow-lg border-t-4 border-green-500">
          <h2 className="text-lg font-semibold text-gray-600">Total Chicks</h2>
          <p className="text-3xl font-bold text-green-700 mt-2">60</p>
          <p className="text-sm text-gray-500">Active in brooder</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border-t-4 border-yellow-500">
          <h2 className="text-lg font-semibold text-gray-600">Feed Consumed</h2>
          <p className="text-3xl font-bold text-yellow-700 mt-2">35 kg</p>
          <p className="text-sm text-gray-500">This week</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border-t-4 border-green-700">
          <h2 className="text-lg font-semibold text-gray-600">Total Income</h2>
          <p className="text-3xl font-bold text-green-700 mt-2">KES 4,500</p>
          <p className="text-sm text-gray-500">This month</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Growth Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold text-green-700 mb-4">🐥 Chick Growth Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis label={{ value: "Weight (kg)", angle: -90, position: "insideLeft" }} />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#16a34a" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Income Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-semibold text-yellow-700 mb-4">💰 Monthly Income Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={incomeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="income" fill="#ca8a04" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
