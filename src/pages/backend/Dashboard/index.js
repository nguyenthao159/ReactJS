const Dashboard = () => {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-blue-500 text-white p-6 rounded-lg shadow">
            <h3 className="text-xl">Total Products</h3>
            <p className="text-3xl">120</p>
          </div>
          <div className="bg-green-500 text-white p-6 rounded-lg shadow">
            <h3 className="text-xl">Total Sales</h3>
            <p className="text-3xl">$50,000</p>
          </div>
          <div className="bg-yellow-500 text-white p-6 rounded-lg shadow">
            <h3 className="text-xl">Total Users</h3>
            <p className="text-3xl">300</p>
          </div>
        </div>
      </div>
    );
  };
  
  export default Dashboard;