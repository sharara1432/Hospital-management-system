import{faUserDoctor,faUsers,faCalendarCheck,faClock}from "@fortawesome/free-solid-svg-icons";
{/* dashbord card */}
    const cards =[
      {
      id: 1,
      titel:"Total Doctors",
      count: 98,
      icon: faUserDoctor,
      color: "bg-green-100",
      iconColor:"text-green-600"
    },
      {
      id: 2,
      titel:"Total Patients",
      count: 986,
      icon: faUsers,
      color: "bg-blue-100",
      iconColor:"text-blue-600"
    },
      {
      id: 3,
      titel:"Total Attend",
      count: 80,
      icon: faCalendarCheck,
      color: "bg-gray-200",
      iconColor:"text-gray-600"
    },
      {
      id: 4,
      titel:"Total Pending",
      count: 564,
      icon: faClock,
      color: "bg-yellow-100",
      iconColor:"text-yellow-600"
    },
    ];
{/* dashbord area chart */}
    const Chartdata =[
      {
        month: "Jan",
        patients:40,
        discharged:20
      },
         {
        month: "Feb",
        patients:80,
        discharged:50
      },
         {
        month: "Mar",
        patients:90,
        discharged:30
      },
         {
        month: "Apr",
        patients:60,
        discharged:40
      },
         {
        month: "May",
        patients:70,
        discharged:40
      },
         {
        month: "Jun",
        patients:30,
        discharged:20
      },
         {
        month: "July",
        patients:78,
        discharged:35
      },
         {
        month: "Aug",
        patients:120,
        discharged:80
      },
         {
        month: "Sep",
        patients:50,
        discharged:20
      },
         {
        month: "Oct",
        patients:65,
        discharged:40
      },
         {
        month: "Nov",
        patients:85,
        discharged:30
      },
         {
        month: "Dec",
        patients:100,
        discharged:50
      },
    ]
    {/* dashbord bar chart */}

    const Bardata = [
      {
        month: "Jan",
        ICU: 34,
        OPD:20,
        Total:54
      },
       {
        month: "Feb",
        ICU: 43,
        OPD:35,
        Total:78
      },
       {
        month: "Mar",
        ICU: 50,
        OPD:20,
        Total:70
      },
       {
        month: "Apr",
        ICU: 34,
        OPD:30,
        Total:64
      },
       {
        month: "May",
        ICU: 65,
        OPD:15,
        Total:80
      },
       {
        month: "Jun",
        ICU: 34,
        OPD:20,
        Total:54
      },
       {
        month: "Jul",
        ICU: 43,
        OPD:20,
        Total:63
      },
       {
        month: "Aug",
        ICU: 34,
        OPD:40,
        Total:74
      },
       {
        month: "Sep",
        ICU: 40,
        OPD:20,
        Total:60
      },
       {
        month: "Oct",
        ICU: 34,
        OPD:20,
        Total:54
      },
       {
        month: "Nov",
        ICU: 63,
        OPD:20,
        Total:83
      },
       {
        month: "Dec",
        ICU: 50,
        OPD:20,
        Total:70
      },
    ]
 export {cards, Chartdata, Bardata};
 
