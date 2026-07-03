import { FaHome, FaFileInvoice, FaWallet, FaCreditCard, FaClipboardList, FaCalendarAlt,FaTools} from "react-icons/fa";

function Sidebar() {

    return (
        
       <aside className ="w-65 min-h-screen bg-slate-950 font-bold text-white flex flex-col rounded-lg mb-4 p-3">
        <h1 className="text-3xl font-bold flex justify-center mb-6 items-center"><FaCreditCard className="text-blue-400" /> Pay </h1>

        <ul className= "or-pointer transition text-2xl space-y-6 ">
          <li className="flex items-center gap-3 px-3 py-3 rounded-lg font-bold cursor-pointer hover:bg-slate-700 hover:scale-105 transition duration-300"><FaHome />Dashboard</li>
          <li className="flex items-center gap-3 px-3 py-3 rounded-lg font-bold cursor-pointer hover:bg-slate-700 hover:scale-105 transition duration-300"><FaClipboardList />Declarations</li>
          <li className="flex items-center gap-3 px-3 py-3 rounded-lg font-bold cursor-pointer hover:bg-slate-700 hover:scale-105 transition duration-300"> <FaWallet /> Wallet </li>
          <li className="flex items-center gap-3 px-3 py-3 rounded-lg font-bold cursor-pointer bg-slate-800 text-blue-400"><FaFileInvoice />Invoice</li>
          <li className="flex items-center gap-3 px-3 py-3 rounded-lg font-bold cursor-pointer hover:bg-slate-700 hover:scale-105 transition duration-300"><FaCalendarAlt /> Timetable</li>
          <li className="flex items-center gap-3 px-3 py-3 rounded-lg font-bold cursor-pointer hover:bg-slate-700 hover:scale-105 transition duration-300"><FaTools />Apparatus</li>
        </ul>
       </aside>
    )
}
export default Sidebar;