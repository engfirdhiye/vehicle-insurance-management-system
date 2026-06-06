const DashboardCard = ({ title, value, icon }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-6 flex justify-between items-center">
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800 mt-2">{value}</h3>
      </div>

      <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-900 flex items-center justify-center text-2xl">
        {icon}
      </div>
    </div>
  );
};

export default DashboardCard;
