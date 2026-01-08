export default function TransactionRow({ name, type, amount }) {
  return (
    <tr className="border-b dark:border-slate-700">
      <td className="p-4">{name}</td>
      <td className="p-4">{type}</td>
      <td className="p-4">₹ {amount}</td>
    </tr>
  );
}
