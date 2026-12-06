import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function StatCard({titel, count , icon, color}) {
  return (
    <div className='flex items-center bg-green-100 hover:bg-green-300 cursor-pointer shadow-md rounded-lg p-2'>
       <div>
        <h3 className='text-gray-500' >{titel}</h3>
        <h2 className='text-2xl font-bold '>{count}</h2>
       </div>
       <div className={`${color} p-6 ml-12 rounded-2xl`}>
       <FontAwesomeIcon icon={icon} 
       className="text-green-900 text-1xl"
       />
       </div>
    </div>
  );
}
