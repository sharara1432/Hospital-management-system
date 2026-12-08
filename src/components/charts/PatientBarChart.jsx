import React from 'react'
import { Bardata } from "../../data/DashData";
import { ResponsiveContainer } from 'recharts';
import { BarChart } from 'recharts';
import { CartesianGrid } from 'recharts';
import { XAxis } from 'recharts';
import { YAxis } from 'recharts';
import { Tooltip } from 'recharts';
import { Legend } from 'recharts';
import { Bar } from 'recharts';
const PatientBarChart = () => {
  return (
    <div className='bg-white rounded-lg shadow-md w-full p-2 hover:bg-gray-100 cursor-pointer'>
      <h2 className='font-bold text-sm items-center mb-3'>
        Patient In
        </h2>
        <ResponsiveContainer width="100%" height={300}>
        <BarChart data= {Bardata} mt-10 mr-30 ml-0 mb-0>
         <CartesianGrid strokeDasharray={`3 3`} />
         <XAxis dataKey= "month"/>
         <YAxis />
         <Tooltip />
         <Bar
         dataKey="ICU"
         fill="#38bdf8"
         name="ICU"
         />
         <Legend />
         <Bar
         dataKey="OPD"
         fill="#fbbf24"
         name="OPD"
         />
         
        </BarChart>
         </ResponsiveContainer>
    </div>
  );
};
export default PatientBarChart;
