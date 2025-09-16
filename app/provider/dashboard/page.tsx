// "use client";
// import Header from '@/components/Header';
// import React, { useState, useEffect } from 'react';

// // This is the mock data that will be displayed on the page.
// const mockOrders = [
//   { id: '1', serviceType: 'Towing', location: '123 Main St, Anytown', userId: 'user-001' },
//   { id: '2', serviceType: 'Fuel Delivery', location: '456 Oak Ave, Somewheretown', userId: 'user-002' },
//   { id: '3', serviceType: 'Tire Change', location: '789 Pine Ln, Somewhereville', userId: 'user-003' },
// ];

// const NewOrderPage = () => {
//   const [orders, setOrders] = useState(mockOrders);
//   const [message, setMessage] = useState('');

//   // Simulates a success message on initial load.
//   useEffect(() => {
//     if (orders.length > 0) {
//       setMessage("New orders available!");
//     }
//   }, []);

//   const handleAcceptOrder = (orderId) => {
//     setMessage("Accepting order...");
//     // Simulate a successful API call by filtering out the accepted order
//     const updatedOrders = orders.filter(order => order.id !== orderId);
//     setOrders(updatedOrders);
//     setMessage("Order accepted successfully!");
//   };

//   return (
//     <div className="min-h-screen p-4 font-sans antialiased text-gray-800 bg-gray-100 sm:p-6 md:p-8">
// <Header/>
//       <div className="max-w-4xl mx-auto">
//         <h1 className="mb-6 text-3xl font-extrabold text-center text-gray-900 sm:text-4xl">New Service Requests</h1>
//         <div className="p-6 bg-white shadow-lg rounded-xl sm:p-8">
//           {message && (
//             <div className={`mb-4 p-3 rounded-lg text-center ${message.includes('Error') || message.includes('Failed') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
//               {message}
//             </div>
//           )}
//           {orders.length === 0 ? (
//             <p className="text-center text-gray-500">No new orders at the moment. Check back later!</p>
//           ) : (
//             <ul className="space-y-4">
//               {orders.map((order) => (
//                 <li key={order.id} className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-center transition-transform duration-200 hover:scale-[1.01] hover:shadow-md">
//                   <div className="flex-1 mb-4 sm:mb-0 sm:mr-4">
//                     <p className="text-lg font-bold">Service: <span className="text-blue-600">{order.serviceType}</span></p>
//                     <p className="text-sm text-gray-600">Location: {order.location}</p>
//                     <p className="text-sm text-gray-600">Requested by: {order.userId}</p>
//                   </div>
//                   <button
//                     onClick={() => handleAcceptOrder(order.id)}
//                     className="px-6 py-2 font-semibold text-white transition-colors duration-300 transform bg-green-600 rounded-full hover:bg-green-700 hover:scale-105"
//                   >
//                     Accept
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };
// export default NewOrderPage;



// "use client";
// import Header from '@/components/Header';
// import React, { useState, useEffect } from 'react';

// // Mock data for demonstration
// const mockOrders = [
//   { id: '1', serviceType: 'Towing', location: '123 Main St, Anytown', userId: 'user-001' },
//   { id: '2', serviceType: 'Fuel Delivery', location: '456 Oak Ave, Somewheretown', userId: 'user-002' },
//   { id: '3', serviceType: 'Tire Change', location: '789 Pine Ln, Somewhereville', userId: 'user-003' },
// ];

// const NewOrderPage = () => {
//   const [orders, setOrders] = useState(mockOrders);
//   const [message, setMessage] = useState('');

//   // Show success message on initial load if orders exist
//   useEffect(() => {
//     if (orders.length > 0) {
//       setMessage("New orders available!");
//     }
//   }, [orders]);

//   const handleAcceptOrder = (orderId) => {
//     setMessage("Accepting order...");
//     // Filter out the accepted order
//     const updatedOrders = orders.filter(order => order.id !== orderId);
//     setOrders(updatedOrders);
//     setMessage("Order accepted successfully!");
//   };

//   return (
//     <div className="min-h-screen p-4 font-sans antialiased text-gray-800 sm:p-6 md:p-8 bg-sky-100">
//       <Header />
//       <div className="max-w-4xl mx-auto">
//         <h1 className="mb-6 text-3xl font-extrabold text-center text-gray-900 sm:text-4xl">
//           New Service Requests
//         </h1>

//         <div className="p-6 bg-white shadow-lg rounded-xl sm:p-8">
//           {message && (
//             <div
//               className={`mb-4 p-3 rounded-lg text-center ${
//                 message.includes('Error') || message.includes('Failed')
//                   ? 'bg-red-100 text-red-700'
//                   : 'bg-green-100 text-green-700'
//               }`}
//             >
//               {message}
//             </div>
//           )}

//           {orders.length === 0 ? (
//             <p className="text-center text-gray-500">No new orders at the moment. Check back later!</p>
//           ) : (
//             <ul className="space-y-4">
//               {orders.map((order) => (
//                 <li
//                   key={order.id}
//                   className="bg-gray-50 border border-gray-200 rounded-lg p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-center transition-transform duration-200 hover:scale-[1.01] hover:shadow-md"
//                 >
//                   <div className="flex-1 mb-4 sm:mb-0 sm:mr-4">
//                     <p className="text-lg font-bold">
//                       Service: <span className="text-blue-600">{order.serviceType}</span>
//                     </p>
//                     <p className="text-sm text-gray-600">Location: {order.location}</p>
//                     <p className="text-sm text-gray-600">Requested by: {order.userId}</p>
//                   </div>
//                   <button
//                     onClick={() => handleAcceptOrder(order.id)}
//                     className="px-6 py-2 font-semibold text-white transition-colors duration-300 transform bg-green-600 rounded-full hover:bg-green-700 hover:scale-105"
//                   >
//                     Accept
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NewOrderPage;



// "use client";
// import Header from '@/components/Header';
// import React, { useState, useEffect } from 'react';

// // Indian/Kokan-style mock data
// const mockOrders = [
//   { id: '1', serviceType: 'Towing', location: 'Ganpatipule, Ratnagiri', userId: 'Suresh Patil' },
//   { id: '2', serviceType: 'Fuel Delivery', location: 'Sawantwadi, Sindhudurg', userId: 'Anjali Deshmukh' },
//   { id: '3', serviceType: 'Tire Change', location: 'Malvan, Sindhudurg', userId: 'Rohit Naik' },
//   { id: '4', serviceType: 'Battery Jumpstart', location: 'Dapoli, Ratnagiri', userId: 'Pooja Kadam' },
// ];

// const NewOrderPage = () => {
//   const [orders, setOrders] = useState(mockOrders);
//   const [acceptedOrders, setAcceptedOrders] = useState([]);
//   const [message, setMessage] = useState('');
//   const [activeTab, setActiveTab] = useState('new'); // 'new' or 'accepted'

//   useEffect(() => {
//     if (orders.length > 0 && activeTab === 'new') {
//       setMessage("New orders available!");
//     } else {
//       setMessage('');
//     }
//   }, [orders, activeTab]);

//   const handleAcceptOrder = (orderId) => {
//     const orderToAccept = orders.find(order => order.id === orderId);
//     if (!orderToAccept) return;

//     setOrders(prev => prev.filter(order => order.id !== orderId));
//     setAcceptedOrders(prev => [...prev, orderToAccept]);
//     setMessage("Order accepted successfully!");
//   };

//   return (
//     <div className="w-full min-h-screen font-sans antialiased text-gray-800 bg-sky-100">
//       <Header />
//       {/* Tabs */}
//       <div className="flex justify-center mt-2">
//         <button
//           onClick={() => setActiveTab('new')}
//           className={`px-6 py-2 font-semibold rounded-t-lg ${
//             activeTab === 'new' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'
//           }`}
//         >
//           New Orders
//         </button>
//         <button
//           onClick={() => setActiveTab('accepted')}
//           className={`px-6 py-2 font-semibold rounded-t-lg ${
//             activeTab === 'accepted' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'
//           }`}
//         >
//           Accepted Orders
//         </button>
//       </div>

//       <main className="w-full max-w-6xl mx-auto">
//         {message && (
//           <div
//             className={`p-3 text-center ${
//               message.includes('Error') || message.includes('Failed')
//                 ? 'bg-red-100 text-red-700'
//                 : 'bg-green-100 text-green-700'
//             } mt-2`}
//           >
//             {message}
//           </div>
//         )}

//         {activeTab === 'new' ? (
//           // New Orders View
//           orders.length === 0 ? (
//             <p className="mt-4 text-center text-gray-500">No new orders at the moment. Check back later!</p>
//           ) : (
//             <ul className="w-full mt-4">
//               {orders.map((order) => (
//                 <li
//                   key={order.id}
//                   className="bg-gray-50 border border-gray-200 flex flex-col sm:flex-row justify-between items-center hover:scale-[1.01] hover:shadow-md m-2 rounded-lg"
//                 >
//                   <div className="flex-1 p-4 sm:p-6">
//                     <p className="text-lg font-bold">
//                       Service: <span className="text-blue-600">{order.serviceType}</span>
//                     </p>
//                     <p className="text-sm text-gray-600">Location: {order.location}</p>
//                     <p className="text-sm text-gray-600">Requested by: {order.userId}</p>
//                   </div>
//                   <button
//                     onClick={() => handleAcceptOrder(order.id)}
//                     className="px-6 py-2 m-4 font-semibold text-white bg-green-600 rounded-full hover:bg-green-700"
//                   >
//                     Accept
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )
//         ) : (
//           // Accepted Orders View
//           acceptedOrders.length === 0 ? (
//             <p className="mt-4 text-center text-gray-500">No orders have been accepted yet.</p>
//           ) : (
//             <ul className="w-full mt-4">
//               {acceptedOrders.map((order) => (
//                 <li
//                   key={order.id}
//                   className="flex flex-col items-center justify-between m-2 border border-gray-200 rounded-lg bg-gray-50 sm:flex-row hover:shadow-md"
//                 >
//                   <div className="flex-1 p-4 sm:p-6">
//                     <p className="text-lg font-bold">
//                       Service: <span className="text-blue-600">{order.serviceType}</span>
//                     </p>
//                     <p className="text-sm text-gray-600">Location: {order.location}</p>
//                     <p className="text-sm text-gray-600">Requested by: {order.userId}</p>
//                   </div>
//                   <button
//                     onClick={() => alert(`Viewing details for ${order.serviceType} at ${order.location}`)}
//                     className="px-6 py-2 m-4 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//                   >
//                     View Details
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )
//         )}
//       </main>
//     </div>
//   );
// };

// export default NewOrderPage;




// "use client";

// import React, { useState, useEffect } from "react";
// import Header from "@/components/Header";
// import BottomNav from "@/components/admin/BottomNav";
// import { useRouter } from "next/navigation";

// // Indian/Kokan-style mock data
// const mockOrders = [
//   { id: "1", serviceType: "Towing", location: "Ganpatipule, Ratnagiri", userId: "Suresh Patil", phone: "+91 98765 43210", notes: "Car stuck near beach road" },
//   { id: "2", serviceType: "Fuel Delivery", location: "Sawantwadi, Sindhudurg", userId: "Anjali Deshmukh", phone: "+91 91234 56789", notes: "Car ran out of fuel on highway" },
//   { id: "3", serviceType: "Tire Change", location: "Malvan, Sindhudurg", userId: "Rohit Naik", phone: "+91 99887 66554", notes: "Flat tire, needs urgent assistance" },
//   { id: "4", serviceType: "Battery Jumpstart", location: "Dapoli, Ratnagiri", userId: "Pooja Kadam", phone: "+91 97654 32100", notes: "Battery dead, car won't start" },
// ];

// const DashboardPage: React.FC = () => {
//   const router = useRouter();
//   const [orders, setOrders] = useState(mockOrders);
//   const [acceptedOrders, setAcceptedOrders] = useState([]);
//   const [message, setMessage] = useState("");
//   const [activeTab, setActiveTab] = useState("new"); // 'new' or 'accepted'

//   useEffect(() => {
//     if (orders.length > 0 && activeTab === "new") {
//       setMessage("New orders available!");
//     } else {
//       setMessage("");
//     }
//   }, [orders, activeTab]);

//   const handleAcceptOrder = (orderId: string) => {
//     const orderToAccept = orders.find((o) => o.id === orderId);
//     if (!orderToAccept) return;

//     setOrders((prev) => prev.filter((o) => o.id !== orderId));
//     setAcceptedOrders((prev) => [...prev, orderToAccept]);
//     setMessage("Order accepted successfully!");
//   };

//   const handleViewDetails = (orderId: string) => {
//     router.push(`/provider/dashboard/accepted/${orderId}`);
//   };

//   return (
//     <div className="w-full min-h-screen font-sans antialiased text-gray-800 bg-sky-100">
//       <Header />

//       {/* Tabs */}
//       <div className="flex justify-center mt-2">
//         <button
//           onClick={() => setActiveTab("new")}
//           className={`px-6 py-2 font-semibold rounded-t-lg ${
//             activeTab === "new" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-800"
//           }`}
//         >
//           New Orders
//         </button>
//         <button
//           onClick={() => setActiveTab("accepted")}
//           className={`px-6 py-2 font-semibold rounded-t-lg ${
//             activeTab === "accepted" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-800"
//           }`}
//         >
//           Accepted Orders
//         </button>
//       </div>

//       {/* Message */}
//       {message && (
//         <div
//           className={`p-3 text-center mt-2 ${
//             message.includes("Error") || message.includes("Failed")
//               ? "bg-red-100 text-red-700"
//               : "bg-green-100 text-green-700"
//           }`}
//         >
//           {message}
//         </div>
//       )}

//       {/* Orders List */}
//       <main className="w-full max-w-6xl px-2 mx-auto mt-4 sm:px-4">
//         {activeTab === "new" ? (
//           orders.length === 0 ? (
//             <p className="mt-4 text-center text-gray-500">No new orders at the moment.</p>
//           ) : (
//             <ul className="space-y-4">
//               {orders.map((order) => (
//                 <li
//                   key={order.id}
//                   className="flex flex-col items-start justify-between p-4 transition-transform duration-200 border border-gray-200 rounded-lg bg-gray-50 sm:p-6 sm:flex-row sm:items-center hover:shadow-md"
//                 >
//                   <div className="flex-1 mb-4 sm:mb-0 sm:mr-4">
//                     <p className="text-lg font-bold">
//                       Service: <span className="text-blue-600">{order.serviceType}</span>
//                     </p>
//                     <p className="text-sm text-gray-600">Location: {order.location}</p>
//                     <p className="text-sm text-gray-600">Requested by: {order.userId}</p>
//                   </div>
//                   <button
//                     onClick={() => handleAcceptOrder(order.id)}
//                     className="px-6 py-2 font-semibold text-white bg-green-600 rounded-full hover:bg-green-700"
//                   >
//                     Accept
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           )
//         ) : acceptedOrders.length === 0 ? (
//           <p className="mt-4 text-center text-gray-500">No orders have been accepted yet.</p>
//         ) : (
//           <ul className="space-y-4">
//             {acceptedOrders.map((order) => (
//               <li
//                 key={order.id}
//                 className="flex flex-col items-start justify-between p-4 transition-transform duration-200 border border-gray-200 rounded-lg bg-gray-50 sm:p-6 sm:flex-row sm:items-center hover:shadow-md"
//               >
//                 <div className="flex-1 mb-4 sm:mb-0 sm:mr-4">
//                   <p className="text-lg font-bold">
//                     Service: <span className="text-blue-600">{order.serviceType}</span>
//                   </p>
//                   <p className="text-sm text-gray-600">Location: {order.location}</p>
//                   <p className="text-sm text-gray-600">Requested by: {order.userId}</p>
//                 </div>
//                 <button
//                   onClick={() => handleViewDetails(order.id)}
//                   className="px-6 py-2 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//                 >
//                   View Details
//                 </button>
//               </li>
//             ))}
//           </ul>
//         )}
//       </main>

//       <div className="fixed bottom-0 w-full">
//         <BottomNav activeTab={activeTab} setActiveTab={(tab: string) => setActiveTab(tab)} />
//       </div>
//     </div>
//   );
// };

// export default DashboardPage;



"use client";

import React, { useState, useEffect } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/admin/BottomNav";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebaseConfig";
import { collection, onSnapshot } from "firebase/firestore";

const DashboardPage: React.FC = () => {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [acceptedOrders, setAcceptedOrders] = useState<any[]>([]);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("new"); // 'new' or 'accepted'

  // Inline BottomNav component
const BottomNav: React.FC<{
  activeTab: string;
  setActiveTab: (tab: string) => void;
}> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex justify-around p-3 bg-white border-t shadow-md fixed bottom-0 w-full">
      <button
        className={`font-semibold ${activeTab === "new" ? "text-green-600" : "text-gray-600"}`}
        onClick={() => setActiveTab("new")}
      >
        New Orders
      </button>
      <button
        className={`font-semibold ${activeTab === "accepted" ? "text-green-600" : "text-gray-600"}`}
        onClick={() => setActiveTab("accepted")}
      >
        Accepted Orders
      </button>
    </div>
  );
};

  // 🔄 Real-time Firestore fetch for requests
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "requests"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setOrders(data);
    });
    return () => unsub();
  }, []);

  // ✅ Show message when new orders exist
  useEffect(() => {
    if (orders.length > 0 && activeTab === "new") {
      setMessage("New orders available!");
    } else {
      setMessage("");
    }
  }, [orders, activeTab]);

  const handleAcceptOrder = (orderId: string) => {
    const orderToAccept = orders.find((o) => o.id === orderId);
    if (!orderToAccept) return;

    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    setAcceptedOrders((prev) => [...prev, orderToAccept]);
    setMessage("Order accepted successfully!");
  };

  const handleViewDetails = (orderId: string) => {
    router.push(`/provider/dashboard/accepted/${orderId}`);
  };

  return (
    <div className="w-full min-h-screen font-sans antialiased text-gray-800 bg-sky-100">
      <Header />

      {/* Tabs */}
      <div className="flex justify-center mt-2">
        <button
          onClick={() => setActiveTab("new")}
          className={`px-6 py-2 font-semibold rounded-t-lg ${
            activeTab === "new" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-800"
          }`}
        >
          New Orders
        </button>
        <button
          onClick={() => setActiveTab("accepted")}
          className={`px-6 py-2 font-semibold rounded-t-lg ${
            activeTab === "accepted" ? "bg-green-600 text-white" : "bg-gray-200 text-gray-800"
          }`}
        >
          Accepted Orders
        </button>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`p-3 text-center mt-2 ${
            message.includes("Error") || message.includes("Failed")
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Orders List */}
      <main className="w-full max-w-6xl px-2 mx-auto mt-4 sm:px-4">
        {activeTab === "new" ? (
          orders.length === 0 ? (
            <p className="mt-4 text-center text-gray-500">No new orders at the moment.</p>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex flex-col items-start justify-between p-4 transition-transform duration-200 border border-gray-200 rounded-lg bg-gray-50 sm:p-6 sm:flex-row sm:items-center hover:shadow-md"
                >
                  <div className="flex-1 mb-4 sm:mb-0 sm:mr-4">
                    <p className="text-lg font-bold">
                      Service:{" "}
                      <span className="text-blue-600">{order.issueType || order.serviceType}</span>
                    </p>
                    <p className="text-sm text-gray-600">
                      Location:{" "}
                      {order.location?.lat && order.location?.lng
                        ? `${order.location.lat}, ${order.location.lng}`
                        : order.location || "—"}
                    </p>
                    <p className="text-sm text-gray-600">
                      Phone: {order.phoneNumber || order.phone}
                    </p>
                    <p className="text-sm text-gray-600">
                      Vehicle: {order.vehicleNumber || order.vehicleNo}{" "}
                      ({order.vehicleModel})
                    </p>
                    {order.notes && (
                      <p className="text-sm text-gray-600">Notes: {order.notes}</p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewDetails(order.id)}
                      className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleAcceptOrder(order.id)}
                      className="px-4 py-2 font-semibold text-white bg-green-600 rounded-full hover:bg-green-700"
                    >
                      Accept
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : acceptedOrders.length === 0 ? (
          <p className="mt-4 text-center text-gray-500">No orders have been accepted yet.</p>
        ) : (
          <ul className="space-y-4">
            {acceptedOrders.map((order) => (
              <li
                key={order.id}
                className="flex flex-col items-start justify-between p-4 transition-transform duration-200 border border-gray-200 rounded-lg bg-gray-50 sm:p-6 sm:flex-row sm:items-center hover:shadow-md"
              >
                <div className="flex-1 mb-4 sm:mb-0 sm:mr-4">
                  <p className="text-lg font-bold">
                    Service:{" "}
                    <span className="text-blue-600">{order.issueType || order.serviceType}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Location:{" "}
                    {order.location?.lat && order.location?.lng
                      ? `${order.location.lat}, ${order.location.lng}`
                      : order.location || "—"}
                  </p>
                  <p className="text-sm text-gray-600">
                    Phone: {order.phoneNumber || order.phone}
                  </p>
                  <p className="text-sm text-gray-600">
                    Vehicle: {order.vehicleNumber || order.vehicleNo} ({order.vehicleModel})
                  </p>
                </div>
                <button
                  onClick={() => handleViewDetails(order.id)}
                  className="px-6 py-2 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700"
                >
                  View Details
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>

      <div className="fixed bottom-0 w-full">
        <BottomNav activeTab={activeTab} setActiveTab={(tab: string) => setActiveTab(tab)} />
      </div>
    </div>
  );
};

export default DashboardPage;
