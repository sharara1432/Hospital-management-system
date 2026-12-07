import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function StatCard({titel, count , icon, color, iconColor}) {
  return (
    <div className='flex items-center bg-white hover:bg-gray-100 cursor-pointer shadow-md rounded-lg p-2'>
       <div>
        <h3 className='text-gray-500 ml-3' >{titel}</h3>
        <h2 className='text-2xl font-bold ml-3'>{count}</h2>
       </div>
       <div className={`${color} p-6 ml-6 rounded-full`}>
       <FontAwesomeIcon icon={icon} 
       className={`text-2xl ${iconColor}`}
       />
       </div>
    </div>
  );
}
