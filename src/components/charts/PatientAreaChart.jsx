import React from 'react'
import {Chartdata} from "../../data/DashData";
import { ResponsiveContainer } from 'recharts';
import { AreaChart } from 'recharts';
import { CartesianGrid } from 'recharts';
import { XAxis } from 'recharts';
import { YAxis } from 'recharts';
import { Tooltip } from 'recharts';
import { Area } from 'recharts';
const PatientAreaChart = () => {
  return (
    <div className='bg-white rounded-lg shadow-md w-full p-2 hover:bg-gray-100 cursor-pointer'>
      <h2 className='font-bold text-sm ml-4 items-center mb-3 mt-3'>
        Patient Total
        </h2>
        <ResponsiveContainer width="100%" height={300}>
        <AreaChart data= {Chartdata} mt-10 mr-30 ml-0 mb-0>
         <CartesianGrid strokeDasharray={`3 3`} />
         <XAxis dataKey= "month"/>
         <YAxis />
         <Tooltip />
         <Area type="monotone"
         dataKey="patients"
         stroke='#fbbf24'
         fill="#fbbf24"
         fillOpacity={0.6}
         />
         <Area type="monotone"
         dataKey="discharged"
         stroke='#38bdf8'
         fill="#38bdf8"
         fillOpacity={0.5}
         />
        </AreaChart>
         </ResponsiveContainer>
    </div>
  );
};
export default PatientAreaChart;
