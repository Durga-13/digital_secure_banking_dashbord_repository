export default function AccountCard({ bank, balance }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 shadow">
      <p className="text-sm">{bank}</p>
      <h3 className="text-xl font-bold mt-2">₹ {balance}</h3>
    </div>
  );
}
