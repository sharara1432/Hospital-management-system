
{
  /* dashbord card */
}
const cards = [
  {
    id: 1,
    titel: "TOTAL REVENUE - MTD",
    number: "$ 40,014",
    description:"0% vs last month",
    chartColor: "#16a34a",
    chartData: [
      {value:10},
      {value:15},
      {value:12},
      {value:20},
      {value:25},
    ]
  },
  {
    id: 2,
   titel: "BED OCCUPANCY",
    number: "67%",
    description:"36 of 54 occupied",
    chartColor: "#16a34a",
    chartData: [
      {value:10},
      {value:14},
      {value:11},
      {value:18},
      {value:20},
    ]
  },
  {
    id: 3,
    titel: "TODAY'S APPOINTMENTS",
    number: "1",
    description:"1 Confirmed - 0 Pending",
    chartColor: "#16a34a",
    chartData: [
      {value:10},
      {value:11},
      {value:12},
      {value:15},
      {value:18},
    ]
  },
  {
    id: 4,
    titel: "OUTSTANDING BILLS",
    number: "$ 17,945",
    description:"183 Unpaid - 80 Overdue",
    chartColor: "#dc2626",
    chartData: [
      {value:23},
      {value:18},
      {value:15},
      {value:11},
      {value:10},
    ]
  },
];

const secondCard = [
  {
    id: 1,
    title: "TODAY APPOINTMENT",
    time: "12:47",
    patient:"FAZILA AHMADI",
    status: "Approved",
  },
  {
   id: 2,
    title: "BED OCCUPANCY",
    totalBeds:54,
    occupied:36,
    available:18,
    percentage:67
  },
  {
    id:3,
    title:"MEDICINES STOCK",
    belowReorder:0,
    critical:0,
    expiring:26,
    days:30
  },
  {
    id:4,
    title:"BLOOD BANK",
    groups:[
      {type: "B+", count:0, color:"text-red-200"},
      {type: "A+", count:1, color:"text-red-200"},
      {type: "AB-", count:1, color:"text-red-200"},
      {type: "AB+", count:7, color:"text-gray-200" },
      {type: "O-", count:6, color:"text-gray-200"},
      {type: "A-", count:9, color:"text-gray-200"},
      {type: "B-", count:5, color:"text-yellow-200"},
      {type: "O+", count:2, color:"text-red-200"}
    ],
    today:0,
    thisWeek:12
  }
];

{
  /* dashbord area chart */
}
const Chartdata = [
  {
    month: "Jan",
    patients: 40,
    discharged: 20,
  },
  {
    month: "Feb",
    patients: 80,
    discharged: 50,
  },
  {
    month: "Mar",
    patients: 90,
    discharged: 30,
  },
  {
    month: "Apr",
    patients: 60,
    discharged: 40,
  },
  {
    month: "May",
    patients: 70,
    discharged: 40,
  },
  {
    month: "Jun",
    patients: 30,
    discharged: 20,
  },
  {
    month: "July",
    patients: 78,
    discharged: 35,
  },
  {
    month: "Aug",
    patients: 120,
    discharged: 80,
  },
  {
    month: "Sep",
    patients: 50,
    discharged: 20,
  },
  {
    month: "Oct",
    patients: 65,
    discharged: 40,
  },
  {
    month: "Nov",
    patients: 85,
    discharged: 30,
  },
  {
    month: "Dec",
    patients: 100,
    discharged: 50,
  },
];
{
  /* dashbord bar chart */
}

const Bardata = [
  {
    month: "Jan",
    ICU: 34,
    OPD: 20,
    Total: 54,
  },
  {
    month: "Feb",
    ICU: 43,
    OPD: 35,
    Total: 78,
  },
  {
    month: "Mar",
    ICU: 50,
    OPD: 20,
    Total: 70,
  },
  {
    month: "Apr",
    ICU: 34,
    OPD: 30,
    Total: 64,
  },
  {
    month: "May",
    ICU: 65,
    OPD: 15,
    Total: 80,
  },
  {
    month: "Jun",
    ICU: 34,
    OPD: 20,
    Total: 54,
  },
  {
    month: "Jul",
    ICU: 43,
    OPD: 20,
    Total: 63,
  },
  {
    month: "Aug",
    ICU: 34,
    OPD: 40,
    Total: 74,
  },
  {
    month: "Sep",
    ICU: 40,
    OPD: 20,
    Total: 60,
  },
  {
    month: "Oct",
    ICU: 34,
    OPD: 20,
    Total: 54,
  },
  {
    month: "Nov",
    ICU: 63,
    OPD: 20,
    Total: 83,
  },
  {
    month: "Dec",
    ICU: 50,
    OPD: 20,
    Total: 70,
  },
];
{
  /* Recent Appointments */
}
const RecentAppointment = [
  {
    id:1,
    PatientName: "Ahmad",
    DoctorName: "Dr.Ali",
    Department: "Cardiology",
    Date: "12/12/2026",
    Time: "09:00Am",
    Status: "Completed",
  },
  {
    id:2,
    PatientName: "Fatima",
    DoctorName: "Dr.Yaser",
    Department: "Dermatology",
    Date: "12/12/2026",
    Time: "09:30Am",
    Status: "Pending",
  },
  {
    id:3,
    PatientName: "Marzya",
    DoctorName: "Dr.Maryam",
    Department: "Orthopedics",
    Date: "12/12/2026",
    Time: "11:00Am",
    Status: "Cancelled",
  },
  {
    id:4,
    PatientName: "Zhara",
    DoctorName: "Dr.Ahmad",
    Department: "Neurology",
    Date: "12/12/2026",
    Time: "01:00Am",
    Status: "Pending",
  },
  {
    id:5,
    PatientName: "Hamidullah",
    DoctorName: "Dr.Omar",
    Department: "Pediatrics",
    Date: "12/12/2026",
    Time: "02:00Am",
    Status: "Pending",
  },
];
 /* Recent Patients */

 const RecentPatient = [
  {
    id:1,
    PatientName: "Fazila Ahmadi",
    PatienID: "P-1025",
    Gender: "Female",
    Age:"30",
    Phone:"0774480184",
    Date: "12/12/2026",
  },
  {
    id:2,
    PatientName: "Sharara Nadiry",
    PatienID: "P-1024",
    Gender: "Female",
    Age:"28",
    Phone:"0774480234",
    Date: "12/12/2026",
  },
  {
    id:3,
    PatientName: "Hajer Alizada",
    PatienID: "P-1023",
    Gender: "Female",
    Age:"27",
    Phone:"0774234184",
    Date: "12/12/2026",
  },
  {
    id:4,
    PatientName: "Ali Ahmadi",
    PatienID: "P-1022",
    Gender: "Male",
    Age:"32",
    Phone:"0774780184",
    Date: "12/12/2026",
  },
  {
    id:5,
    PatientName: "Shayan Ahmadi",
    PatienID: "P-1021",
    Gender: "Male",
    Age:"18",
    Phone:"0774234184",
    Date: "12/12/2026",
  },
 ]
export { cards,secondCard ,Chartdata, Bardata, RecentAppointment, RecentPatient };
