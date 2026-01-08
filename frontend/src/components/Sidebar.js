//import { Link } from "react-router-dom";

//export default function Sidebar() {
 // return (
 //   <aside className="w-64 min-h-screen bg-gradient-to-b from-blue-700 to-indigo-800 text-white hidden md:block">
  //    <div className="p-6 text-2xl font-bold">DigiBank</div>
//
 //     <nav className="mt-8 space-y-4 px-6">
  //      <Link to="/dashboard" className="block hover:text-blue-200">
   //       Dashboard
     //   </Link>
   //     <Link to="/accounts" className="block hover:text-blue-200">
    //      Accounts
     //   </Link>
     //   <Link to="/transactions" className="block hover:text-blue-200">
     //     Transactions
     //   </Link>
     //   <button className="block text-left w-full hover:text-red-300">
     //     Logout
    //    </button>
     // </nav>
    //</aside>
  //);
//}
export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-700 text-white p-6">
      Sidebar
    </div>
  );
}
