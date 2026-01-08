export default function StatCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6">
      <p className="text-gray-500 dark:text-gray-400">{title}</p>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
        {value}
      </h2>
    </div>
  );
}
