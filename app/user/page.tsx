// // app/user-dashboard/page.tsx  (Next.js App Router)
// // or pages/user-dashboard.tsx (if using Pages Router)
// "use client";

// import { Home, MapPin, History, Users, Settings, Fuel, Car, Wrench, HelpCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Card } from "@/components/Card";

// export default function HomePage() {
//   return (
//     <div className="flex flex-col min-h-screen bg-[#f0f8ff]">
//       {/* Header */}
//       <header className="bg-white shadow-sm">
//         <div className="flex items-center justify-between p-4 mx-auto max-w-7xl">
//           <h1 className="text-xl font-bold text-gray-900">Rural Assist</h1>
//           <button className="flex items-center justify-center w-10 h-10 text-gray-900 bg-gray-100 rounded-full hover:bg-gray-200">
//             <Settings className="w-5 h-5" />
//           </button>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="flex-1 p-4">
//         {/* Need Assistance Section */}
//         <div className="p-6 text-center bg-white shadow-lg rounded-2xl">
//           <h2 className="text-3xl font-bold text-gray-900">Need Assistance?</h2>
//           <p className="mt-2 text-gray-500">Press the button below for immediate help.</p>
//           <Button className="w-full max-w-xs px-8 py-4 mx-auto mt-6 text-lg font-bold transition-transform rounded-full shadow-lg hover:scale-105">
//             Get Help Now
//           </Button>
//         </div>

//         {/* Services */}
//         <h2 className="px-2 mt-8 mb-4 text-2xl font-bold text-gray-900">Select Service</h2>
//         <div className="grid grid-cols-2 gap-4">
//           {[
//             { icon: Fuel, label: "Fuel Shortage" },
//             { icon: Car, label: "Flat Tire" },
//             { icon: Wrench, label: "Engine Issue" },
//             { icon: Car, label: "Accident Support" },
//           ].map((service, i) => (
//             <div
//               key={i}
//               className="flex flex-col items-center justify-center gap-2 p-4 text-center transition-all bg-white border border-gray-200 shadow-sm rounded-2xl hover:border-blue-500 hover:shadow-lg"
//             >
//               <div className="p-3 text-blue-600 bg-blue-100 rounded-full">
//                 <service.icon className="w-8 h-8" />
//               </div>
//               <h3 className="font-bold text-gray-900">{service.label}</h3>
//             </div>
//           ))}

//           {/* General Assistance */}
//           <div className="flex flex-col items-center justify-center col-span-2 gap-2 p-4 text-center transition-all bg-white border border-gray-200 shadow-sm rounded-2xl hover:border-blue-500 hover:shadow-lg">
//             <div className="p-3 text-blue-600 bg-blue-100 rounded-full">
//               <HelpCircle className="w-8 h-8" />
//             </div>
//             <h3 className="font-bold text-gray-900">General Assistance</h3>
//           </div>
//         </div>
//       </main>

//       {/* Bottom Nav */}
//       <footer className="sticky bottom-0 bg-white shadow-[0_-1px_3px_rgba(0,0,0,0.1)]">
//         <nav className="flex justify-around py-2">
//           {[
//             { icon: Home, label: "Home", active: true },
//             { icon: MapPin, label: "Track" },
//             { icon: History, label: "History" },
//             { icon: Users, label: "Contacts" },
//           ].map((item, i) => (
//             <a
//               key={i}
//               href="#"
//               className={`flex flex-col items-center justify-end gap-1 ${
//                 item.active ? "text-blue-600" : "text-gray-500"
//               }`}
//             >
//               <div
//                 className={`flex h-8 w-8 items-center justify-center rounded-full ${
//                   item.active ? "bg-blue-100" : ""
//                 }`}
//               >
//                 <item.icon className="w-5 h-5" />
//               </div>
//               <p className={`text-xs font-${item.active ? "bold" : "medium"}`}>{item.label}</p>
//             </a>
//           ))}
//         </nav>
//       </footer>
//     </div>
//   );
// }









// "use client";

// import { useRouter, usePathname } from "next/navigation";
// import { Fragment } from "react";
// import {
//   Home,
//   FileText,
//   MapPin,
//   Clock,
//   MessageCircle,
//   Settings,
//   Fuel,
//   Car,
//   Wrench,
//   HelpCircle,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Menu, Transition } from "@headlessui/react";

// export default function UserPage() {
//   const router = useRouter();
//   const pathname = usePathname() || "/user";

//   const navItems = [
//     { label: "Home", route: "/user", Icon: Home },
//     { label: "Requests", route: "/user/requests", Icon: FileText },
//     { label: "Track", route: "/user/track", Icon: MapPin },
//     { label: "History", route: "/user/history", Icon: Clock },
//     { label: "Feedback", route: "/user/feedback", Icon: MessageCircle },
//   ];

//   return (
//     <div className="flex flex-col min-h-screen bg-[#f0f8ff]">
//       {/* Header */}
//       <header className="bg-white shadow-sm">
//         <div className="flex items-center justify-between p-4 mx-auto max-w-7xl">
//           <h1 className="text-xl font-bold text-blue-900">MySANmarg</h1>

//           {/* Settings Dropdown */}
//           <Menu as="div" className="relative">
//             <Menu.Button className="flex items-center justify-center w-10 h-10 text-gray-900 bg-gray-100 rounded-full hover:bg-gray-200">
//               <Settings className="w-5 h-5" />
//             </Menu.Button>
//             <Transition
//               as={Fragment}
//               enter="transition ease-out duration-100"
//               enterFrom="transform opacity-0 scale-95"
//               enterTo="transform opacity-100 scale-100"
//               leave="transition ease-in duration-75"
//               leaveFrom="transform opacity-100 scale-100"
//               leaveTo="transform opacity-0 scale-95"
//             >
//               <Menu.Items className="absolute right-0 w-48 mt-2 origin-top-right bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg outline-none">
//                 <div className="px-1 py-1">
//                   <Menu.Item>
//                     {({ active }) => (
//                       <button
//                         onClick={() => router.push("/user/profile")}
//                         className={`${
//                           active ? "bg-blue-100 text-blue-700" : "text-gray-900"
//                         } group flex w-full items-center rounded-md px-4 py-2 text-sm`}
//                       >
//                         Profile
//                       </button>
//                     )}
//                   </Menu.Item>
//                   <Menu.Item>
//                     {({ active }) => (
//                       <button
//                         onClick={() => {
//                           // Clear session or token if needed
//                           router.replace("/login");
//                         }}
//                         className={`${
//                           active ? "bg-blue-100 text-blue-700" : "text-gray-900"
//                         } group flex w-full items-center rounded-md px-4 py-2 text-sm`}
//                       >
//                         Logout
//                       </button>
//                     )}
//                   </Menu.Item>
//                 </div>
//               </Menu.Items>
//             </Transition>
//           </Menu>
//         </div>
//       </header>

//       {/* Main */}
//       <main className="flex-1 p-4">
//         {/* Assistance card */}
//         <div className="max-w-xl p-6 mx-auto text-center bg-white shadow-lg rounded-2xl">
//           <h2 className="text-3xl font-bold text-gray-900">Need Assistance?</h2>
//           <p className="mt-2 text-gray-500">
//             Press the button below for immediate help.
//           </p>
//           <Button
//             onClick={() => router.push("/user/request")}
//             className="w-full max-w-xs px-8 py-4 mx-auto mt-6 text-lg font-bold transition-transform rounded-full shadow-lg hover:scale-105"
//           >
//             Get Help Now
//           </Button>
//         </div>

//         {/* Services grid */}
//         <h2 className="max-w-xl px-2 mx-auto mt-8 mb-4 text-2xl font-bold text-gray-900">
//           Services Available
//         </h2>
//         <div className="grid max-w-xl grid-cols-2 gap-4 mx-auto">
//           {[
//             { icon: Fuel, label: "Fuel Shortage" },
//             { icon: Car, label: "Flat Tire" },
//             { icon: Wrench, label: "Engine Issue" },
//             { icon: Car, label: "Accident Support" },
//           ].map((service, i) => (
//             <div
//               key={i}
//               className="flex flex-col items-center justify-center gap-2 p-4 text-center transition-all bg-white border border-gray-200 shadow-sm rounded-2xl hover:border-blue-500 hover:shadow-lg"
//             >
//               <div className="p-3 text-blue-600 bg-blue-100 rounded-full">
//                 <service.icon className="w-8 h-8" />
//               </div>
//               <h3 className="font-bold text-gray-900">{service.label}</h3>
//             </div>
//           ))}

//           {/* General Assistance */}
//           <div className="flex flex-col items-center justify-center col-span-2 gap-2 p-4 text-center transition-all bg-white border border-gray-200 shadow-sm rounded-2xl hover:border-blue-500 hover:shadow-lg">
//             <div className="p-3 text-blue-600 bg-blue-100 rounded-full">
//               <HelpCircle className="w-8 h-8" />
//             </div>
//             <h3 className="font-bold text-gray-900">General Assistance</h3>
//           </div>
//         </div>
//       </main>

//       {/* Bottom navigation */}
//       <footer className="sticky bottom-0 bg-white shadow-[0_-1px_3px_rgba(0,0,0,0.06)]">
//         <nav className="flex items-center justify-around max-w-3xl px-2 py-3 mx-auto">
//           {navItems.map((item) => {
//             const active = pathname.startsWith(item.route);
//             const Icon = item.Icon;
//             if (active) {
//               return (
//                 <button
//                   key={item.route}
//                   onClick={() => router.push(item.route)}
//                   aria-current="page"
//                   className="flex items-center gap-2 rounded-2xl bg-blue-100 px-3 py-2 text-blue-600 min-w-[92px] justify-center"
//                 >
//                   <Icon className="w-5 h-5" />
//                   <span className="text-sm font-semibold">{item.label}</span>
//                 </button>
//               );
//             }
//             return (
//               <button
//                 key={item.route}
//                 onClick={() => router.push(item.route)}
//                 className="flex flex-col items-center gap-1 text-gray-500"
//               >
//                 <div className="flex items-center justify-center w-8 h-8 rounded-full">
//                   <Icon className="w-5 h-5" />
//                 </div>
//                 <span className="text-xs font-medium">{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>
//       </footer>
//     </div>
//   );
// }




// "use client";

// import { useRouter } from "next/navigation";
// import { Fuel, Car, Wrench, HelpCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Header from "@/components/Header";
// import BottomNav from "@/components/BottomNav";

// export default function UserPage() {
//   const router = useRouter();

//   return (
//     <div className="flex flex-col min-h-screen bg-[#f0f8ff]">
//       {/* Header */}
//       <Header />

//       {/* Main Content */}
//       <main className="flex-1 p-4 pb-20">
//         {/* Assistance card */}
//         <div className="max-w-xl p-6 mx-auto text-center bg-white shadow-lg rounded-2xl">
//           <h2 className="text-3xl font-bold text-gray-900">Need Assistance?</h2>
//           <p className="mt-2 text-gray-500">
//             Press the button below for immediate help.
//           </p>
//           <Button
//             onClick={() => router.push("/user/request")}
//             className="w-full max-w-xs px-8 py-4 mx-auto mt-6 text-lg font-bold transition-transform rounded-full shadow-lg hover:scale-105"
//           >
//             Get Help Now
//           </Button>
//         </div>

//         {/* Services grid */}
//         <h2 className="max-w-xl px-2 mx-auto mt-8 mb-4 text-2xl font-bold text-gray-900">
//           Services Available
//         </h2>
//         <div className="grid max-w-xl grid-cols-2 gap-4 mx-auto">
//           {[
//             { icon: Fuel, label: "Fuel Shortage" },
//             { icon: Car, label: "Flat Tire" },
//             { icon: Wrench, label: "Engine Issue" },
//             { icon: Car, label: "Accident Support" },
//           ].map((service, i) => (
//             <div
//               key={i}
//               className="flex flex-col items-center justify-center gap-2 p-4 text-center transition-all bg-white border border-gray-200 shadow-sm rounded-2xl hover:border-blue-500 hover:shadow-lg"
//             >
//               <div className="p-3 text-blue-600 bg-blue-100 rounded-full">
//                 <service.icon className="w-8 h-8" />
//               </div>
//               <h3 className="font-bold text-gray-900">{service.label}</h3>
//             </div>
//           ))}

//           {/* General Assistance */}
//           <div className="flex flex-col items-center justify-center col-span-2 gap-2 p-4 text-center transition-all bg-white border border-gray-200 shadow-sm rounded-2xl hover:border-blue-500 hover:shadow-lg">
//             <div className="p-3 text-blue-600 bg-blue-100 rounded-full">
//               <HelpCircle className="w-8 h-8" />
//             </div>
//             <h3 className="font-bold text-gray-900">General Assistance</h3>
//           </div>
//         </div>
//       </main>

//       {/* Bottom Navigation */}
//       <BottomNav />
//     </div>
//   );
// }



// "use client";

// import { useRouter } from "next/navigation";
// import { Fuel, Car, Wrench, HelpCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Header from "@/components/Header";
// import BottomNav from "@/components/BottomNav";

// export default function UserPage() {
//   const router = useRouter();

//   return (
//     <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
//       {/* Header (shared) */}
//       <Header />

//       {/* Main Content */}
//       <main className="flex-1 p-6 pb-28">
//         {/* Assistance card */}
//         <div className="max-w-3xl mx-auto text-center">
//           <div className="p-8 transition-all border border-gray-100 shadow-xl bg-white/90 rounded-3xl hover:shadow-2xl">
//             <h2 className="text-3xl font-extrabold text-blue-900">Need Assistance?</h2>
//             <p className="mt-3 text-gray-600">
//               Press the button below for immediate help.
//             </p>

//             <Button
//               onClick={() => router.push("/user/request")}
//               className="inline-flex items-center justify-center px-8 py-4 mt-6 text-lg font-semibold transition-all transform rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//             >
//               🚨 Get Help Now
//             </Button>
//           </div>
//         </div>

//         {/* Services grid */}
//         <div className="max-w-3xl mx-auto mt-10">
//           <h3 className="mb-4 text-2xl font-bold text-blue-900">Services Available</h3>

//           <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
//             {[
//               { icon: Fuel, label: "Fuel Shortage" },
//               { icon: Car, label: "Flat Tire" },
//               { icon: Wrench, label: "Engine Issue" },
//               { icon: Car, label: "Accident Support" },
//             ].map((service, i) => (
//               <div
//                 key={i}
//                 className="flex flex-col items-center gap-3 p-5 text-center transition-transform border border-gray-200 shadow-md cursor-pointer bg-white/70 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
//                 onClick={() => router.push("/user/request")}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={() => {}}
//               >
//                 <div className="p-4 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
//                   <service.icon className="w-7 h-7" />
//                 </div>
//                 <h4 className="text-sm font-semibold text-blue-900">{service.label}</h4>
//               </div>
//             ))}

//             {/* General Assistance — spans full width on small screens */}
//             <div
//               className="flex flex-col items-center col-span-2 gap-3 p-5 text-center transition-transform border border-gray-200 shadow-md cursor-pointer sm:col-span-3 bg-white/70 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
//               onClick={() => router.push("/user/request")}
//             >
//               <div className="p-4 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
//                 <HelpCircle className="w-7 h-7" />
//               </div>
//               <h4 className="text-sm font-semibold text-blue-900">General Assistance</h4>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* Bottom Navigation (shared) */}
//       <BottomNav />
//     </div>
//   );
// }






// "use client";

// import { useRouter } from "next/navigation";
// import { Fuel, Car, Wrench, HelpCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Header from "@/components/Header";
// import BottomNav from "@/components/BottomNav";

// export default function UserPage() {
//   const router = useRouter();

//   return (
//     <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
//       {/* Header */}
//       <Header />

//       {/* Main Content */}
//       <main className="flex-1 px-4 py-6 pb-28 sm:px-6 lg:px-12">
//         {/* Assistance card */}
//         <div className="w-full mb-12 text-center">
//           <div className="w-full p-8 transition-all border border-gray-100 shadow-xl bg-white/95 rounded-3xl hover:shadow-2xl">
//             <h2 className="text-3xl font-extrabold text-blue-900">
//               Need Assistance?
//             </h2>
//             <p className="mt-3 text-gray-600">
//               Press the button below for immediate help.
//             </p>

//             <Button
//               onClick={() => router.push("/user/request")}
//               className="inline-flex items-center justify-center px-10 py-5 mt-6 text-lg font-semibold transition-all transform rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//             >
//               🚨 Get Help Now
//             </Button>
//           </div>
//         </div>

//         {/* Services grid */}
//         <h3 className="mb-6 text-2xl font-bold text-blue-900">
//           Services Available
//         </h3>

//         <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
//           {[
//             { icon: Fuel, label: "Fuel Shortage" },
//             { icon: Car, label: "Flat Tire" },
//             { icon: Wrench, label: "Engine Issue" },
//             { icon: Car, label: "Accident Support" },
//           ].map((service, i) => (
//             <div
//               key={i}
//               className="flex flex-col items-center gap-4 p-8 text-center transition-transform border border-gray-200 shadow-md cursor-pointer bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
//               onClick={() => router.push("/user/request")}
//               role="button"
//               tabIndex={0}
//               onKeyDown={() => {}}
//             >
//               <div className="p-6 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
//                 <service.icon className="w-8 h-8" />
//               </div>
//               <h4 className="text-lg font-semibold text-blue-900">
//                 {service.label}
//               </h4>
//             </div>
//           ))}

//           {/* General Assistance (always full width) */}
//           <div
//             className="flex flex-col items-center col-span-1 gap-4 p-8 text-center transition-transform border border-gray-200 shadow-md cursor-pointer sm:col-span-2 bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
//             onClick={() => router.push("/user/request")}
//           >
//             <div className="p-6 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
//               <HelpCircle className="w-8 h-8" />
//             </div>
//             <h4 className="text-lg font-semibold text-blue-900">
//               General Assistance
//             </h4>
//           </div>
//         </div>
//       </main>

//       {/* Bottom Navigation */}
//       <BottomNav />
//     </div>
//   );
// }







// "use client";

// import { useRouter } from "next/navigation";
// import { Fuel, Car, Wrench, HelpCircle } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Header from "@/components/Header";
// import BottomNav from "@/components/BottomNav";

// export default function UserPage() {
//   const router = useRouter();

//   return (
//     <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
//       {/* Header */}
//       <Header />

//       {/* Main Content */}
//       <main className="flex-1 p-6 pb-28">
//         {/* Assistance card */}
//         <div className="max-w-3xl mx-auto text-center">
//           <div className="p-8 transition-all border border-gray-100 shadow-xl bg-white/95 rounded-3xl hover:shadow-2xl">
//             <h2 className="text-3xl font-extrabold text-blue-900">
//               Need Assistance?
//             </h2>
//             <p className="mt-3 text-gray-600">
//               Press the button below for immediate help.
//             </p>

//             <Button
//               onClick={() => router.push("/user/request")}
//               className="inline-flex items-center justify-center px-8 py-4 mt-6 text-lg font-semibold transition-all transform rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
//             >
//               🚨 Get Help Now
//             </Button>
//           </div>
//         </div>

//         {/* Services grid */}
//         <div className="max-w-4xl mx-auto mt-12">
//           <h3 className="mb-6 text-2xl font-bold text-blue-900">
//             Services Available
//           </h3>

//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
//             {[
//               { icon: Fuel, label: "Fuel Shortage" },
//               { icon: Car, label: "Flat Tire" },
//               { icon: Wrench, label: "Engine Issue" },
//               { icon: Car, label: "Accident Support" },
//             ].map((service, i) => (
//               <div
//                 key={i}
//                 className="flex flex-col items-center gap-4 p-8 text-center transition-transform border border-gray-200 shadow-md cursor-pointer bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
//                 onClick={() => router.push("/user/request")}
//                 role="button"
//                 tabIndex={0}
//                 onKeyDown={() => {}}
//               >
//                 <div className="p-6 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
//                   <service.icon className="w-8 h-8" />
//                 </div>
//                 <h4 className="text-base font-semibold text-blue-900">
//                   {service.label}
//                 </h4>
//               </div>
//             ))}

//             {/* General Assistance (full width always) */}
//             <div
//               className="flex flex-col items-center gap-4 p-8 text-center transition-transform border border-gray-200 shadow-md cursor-pointer sm:col-span-2 bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
//               onClick={() => router.push("/user/request")}
//             >
//               <div className="p-6 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
//                 <HelpCircle className="w-8 h-8" />
//               </div>
//               <h4 className="text-base font-semibold text-blue-900">
//                 General Assistance
//               </h4>
//             </div>
//           </div>
//         </div>
//       </main>

//       {/* Bottom Navigation */}
//       <BottomNav />
//     </div>
//   );
// }



// app/user/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Fuel, Car, Wrench, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import useAuth from "@/hooks/useAuth";

export default function UserPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/sign-up");
    }
  }, [loading, user, router]);

  if (loading) return <div>Loading...</div>;
  if (!user) return null; // avoid flashing UI before redirect

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-blue-200">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 p-6 pb-28">
        {/* Assistance card */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-8 transition-all border border-gray-100 shadow-xl bg-white/95 rounded-3xl hover:shadow-2xl">
            <h2 className="text-3xl font-extrabold text-blue-900">
              Need Assistance?
            </h2>
            <p className="mt-3 text-gray-600">
              Press the button below for immediate help.
            </p>

            <Button
              onClick={() => router.push("/user/request")}
              className="inline-flex items-center justify-center px-8 py-4 mt-6 text-lg font-semibold transition-all transform rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              🚨 Get Help Now
            </Button>
          </div>
        </div>

        {/* Services grid */}
        <div className="max-w-4xl mx-auto mt-12">
          <h3 className="mb-6 text-2xl font-bold text-blue-900">
            Services Available
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {[
              { icon: Fuel, label: "Fuel Shortage" },
              { icon: Car, label: "Flat Tire" },
              { icon: Wrench, label: "Engine Issue" },
              { icon: Car, label: "Accident Support" },
            ].map((service, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-4 p-8 text-center transition-transform border border-gray-200 shadow-md cursor-pointer bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
                onClick={() => router.push("/user/request")}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
              >
                <div className="p-6 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
                  <service.icon className="w-8 h-8" />
                </div>
                <h4 className="text-base font-semibold text-blue-900">
                  {service.label}
                </h4>
              </div>
            ))}

            {/* General Assistance */}
            <div
              className="flex flex-col items-center gap-4 p-8 text-center transition-transform border border-gray-200 shadow-md cursor-pointer sm:col-span-2 bg-white/90 backdrop-blur-sm rounded-2xl hover:shadow-xl hover:scale-105"
              onClick={() => router.push("/user/request")}
            >
              <div className="p-6 text-white rounded-full shadow-lg bg-gradient-to-br from-blue-500 to-blue-700">
                <HelpCircle className="w-8 h-8" />
              </div>
              <h4 className="text-base font-semibold text-blue-900">
                General Assistance
              </h4>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
