// "use client";

// import { useState } from "react";
// import { db } from "@/lib/firebaseConfig";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import LocationPicker from "@/components/LocationPicker";
// import { Check } from "lucide-react"; // For Step 4 icon

// export default function RequestPage() {
//   const [issueType, setIssueType] = useState("Fuel Shortage");
//   const [location, setLocation] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("+91");
//   const [vehicleNumber, setVehicleNumber] = useState("");
//   const [vehicleType, setVehicleType] = useState("Bike");
//   const [notes, setNotes] = useState("");
//   const [step, setStep] = useState(1);
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const router = useRouter();

//   const validateStep1 = () => {
//     const newErrors: Record<string, string> = {};
//     if (!location) newErrors.location = "Please select location from map";
//     if (!phoneNumber || phoneNumber.length < 10)
//       newErrors.phoneNumber = "Enter valid phone number";
//     if (!vehicleNumber) newErrors.vehicleNumber = "Enter vehicle number";
//     return newErrors;
//   };

//   const handleNext = () => {
//     if (step === 1) {
//       const validationErrors = validateStep1();
//       if (Object.keys(validationErrors).length > 0) {
//         setErrors(validationErrors);
//         return;
//       }
//     }
//     setStep(step + 1);
//     setErrors({});
//   };

//   const handleSubmit = async () => {
//     try {
//       await addDoc(collection(db, "requests"), {
//         issueType,
//         location,
//         phoneNumber,
//         vehicleNumber,
//         vehicleType,
//         notes,
//         status: "Pending",
//         createdAt: serverTimestamp(),
//       });
//       setStep(3); // Move to Step 3 after submission
//     } catch (error) {
//       console.error("Error adding document: ", error);
//     }
//   };

//   const handleBackDashboard = () => {
//     router.push("/user/dashboard");
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="w-full max-w-lg p-8 bg-white shadow-lg rounded-xl">
//         {/* Progress bar */}
//         <div className="flex items-center justify-between mb-8">
//           {[1, 2, 3, 4].map((num) => (
//             <div key={num} className="flex items-center flex-1">
//               <div
//                 className={`rounded-full w-8 h-8 flex items-center justify-center ${
//                   step >= num ? "bg-blue-500 text-white" : "bg-gray-200"
//                 }`}
//               >
//                 {num}
//               </div>
//               {num < 4 && (
//                 <div
//                   className={`flex-1 h-1 ${
//                     step > num ? "bg-blue-500" : "bg-gray-200"
//                   }`}
//                 />
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Step 1 */}
//         {step === 1 && (
//           <div>
//             <h2 className="mb-6 text-2xl font-bold">Report an Issue</h2>

//             {/* Issue Type */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium">Issue Type</label>
//               <select
//                 value={issueType}
//                 onChange={(e) => setIssueType(e.target.value)}
//                 className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//               >
//                 <option>Fuel Shortage</option>
//                 <option>Flat Tyre</option>
//                 <option>Engine Breakdown</option>
//               </select>
//             </div>

//             {/* Location with map */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium">Location</label>
//               <LocationPicker
//                 value={location}
//                 onChange={(coords) => setLocation(coords)}
//               />
//              <p className="mt-2 text-sm text-gray-600">
//   Selected:{" "}
//   {location
//     ? location
//         .split(",")
//         .map((coord) => parseFloat(coord).toFixed(6))
//         .join(", ")
//     : "Click on map or use button to select"}
// </p>

//               {errors.location && (
//                 <p className="mt-1 text-sm text-red-500">{errors.location}</p>
//               )}
//             </div>

//             {/* Phone Number */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium">Phone Number</label>
//               <input
//                 type="tel"
//                 value={phoneNumber}
//                 onChange={(e) => setPhoneNumber(e.target.value)}
//                 className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//               />
//               {errors.phoneNumber && (
//                 <p className="mt-1 text-sm text-red-500">{errors.phoneNumber}</p>
//               )}
//             </div>

//             {/* Vehicle Number */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium">Vehicle Number</label>
//               <input
//                 type="text"
//                 value={vehicleNumber}
//                 onChange={(e) => setVehicleNumber(e.target.value)}
//                 className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//               />
//               {errors.vehicleNumber && (
//                 <p className="mt-1 text-sm text-red-500">{errors.vehicleNumber}</p>
//               )}
//             </div>

//             {/* Vehicle Type */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium">Vehicle Type</label>
//               <select
//                 value={vehicleType}
//                 onChange={(e) => setVehicleType(e.target.value)}
//                 className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//               >
//                 <option>Bike</option>
//                 <option>Car</option>
//                 <option>Truck</option>
//               </select>
//             </div>

//             {/* Notes */}
//             <div className="mb-4">
//               <label className="block mb-2 text-sm font-medium">
//                 Additional Notes (optional)
//               </label>
//               <textarea
//                 value={notes}
//                 onChange={(e) => setNotes(e.target.value)}
//                 className="w-full px-4 py-2 bg-gray-100 rounded-lg"
//                 placeholder="Anything else the provider should know..."
//               />
//             </div>

//             <button
//               onClick={handleNext}
//               className="w-full py-3 mt-4 text-white bg-blue-500 rounded-lg"
//             >
//               Next
//             </button>
//           </div>
//         )}

//         {/* Step 2 */}
//         {step === 2 && (
//           <div>
//             <h2 className="mb-6 text-2xl font-bold">Confirm Details</h2>
//             <ul className="mb-6">
//               <li>Issue: {issueType}</li>
//               <li>Location: {location}</li>
//               <li>Phone: {phoneNumber}</li>
//               <li>
//                 Vehicle: {vehicleNumber} ({vehicleType})
//               </li>
//               <li>Notes: {notes}</li>
//             </ul>
//             <div className="flex justify-between">
//               <button
//                 onClick={() => setStep(step - 1)}
//                 className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg"
//               >
//                 Back
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 className="px-6 py-3 text-white bg-green-500 rounded-lg"
//               >
//                 Submit
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Step 3: Connecting */}
//         {step === 3 && (
//           <div className="text-center">
//             <h2 className="mb-2 text-lg font-semibold">Finding Nearby Provider...</h2>
//             <p className="mb-6 text-gray-600">
//               Please wait while we connect you with the nearest available provider.
//             </p>
//             <div className="w-12 h-12 mx-auto mb-6 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
//             <button
//               onClick={() => setStep(4)}
//               className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//             >
//               Continue
//             </button>
//           </div>
//         )}

//         {/* Step 4: Request Accepted */}
//         {step === 4 && (
//           <div className="flex flex-col items-center text-center">
//             <Check className="w-16 h-16 mb-4 text-green-500" />
//             <h1 className="mb-2 text-2xl font-bold">Help is on the way!</h1>
//             <p className="mb-6 text-gray-600">
//               A nearby provider will contact you shortly.
//             </p>
//             <button
//               onClick={handleBackDashboard}
//               className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//             >
//               Back to Dashboard
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



// "use client";

// import { useState } from "react";
// import { db } from "@/lib/firebaseConfig";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import LocationPicker from "@/components/LocationPicker";
// import { Check } from "lucide-react";
// import Header from "@/components/Header";
// import BottomNav from "@/components/BottomNav";

// export default function RequestPage() {
//   const [issueType, setIssueType] = useState("Fuel Shortage");
//   const [customIssue, setCustomIssue] = useState("");
//   const [location, setLocation] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("+91");
//   const [vehicleNumber, setVehicleNumber] = useState("");
//   const [vehicleType, setVehicleType] = useState("Bike");
//   const [customVehicleType, setCustomVehicleType] = useState("");
//   const [vehicleModel, setVehicleModel] = useState("");
//   const [notes, setNotes] = useState("");
//   const [step, setStep] = useState(1);
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const router = useRouter();

//   // --- Validations ---
//   const validateStep1 = () => {
//     const newErrors: Record<string, string> = {};

//     if (!location) newErrors.location = "Please select location from map";

//     const phoneRegex = /^\+91\d{10}$/;
//     if (!phoneRegex.test(phoneNumber)) {
//       newErrors.phoneNumber = "Enter valid 10-digit phone number with +91";
//     }

//     const vehicleRegex = /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/;
//     if (!vehicleNumber || !vehicleRegex.test(vehicleNumber)) {
//       newErrors.vehicleNumber =
//         "Enter valid vehicle number (e.g., MH12AB1234)";
//     }

//     if (!vehicleModel) {
//       newErrors.vehicleModel = "Enter vehicle model";
//     }

//     return newErrors;
//   };

//   const handleNext = () => {
//     if (step === 1) {
//       const validationErrors = validateStep1();
//       if (Object.keys(validationErrors).length > 0) {
//         setErrors(validationErrors);
//         return;
//       }
//     }
//     setStep(step + 1);
//     setErrors({});
//   };

//   const handleSubmit = async () => {
//     try {
//       await addDoc(collection(db, "requests"), {
//         issueType: issueType === "Others" ? customIssue : issueType,
//         location,
//         phoneNumber,
//         vehicleNumber,
//         vehicleType: vehicleType === "Others" ? customVehicleType : vehicleType,
//         vehicleModel,
//         notes,
//         status: "Pending",
//         createdAt: serverTimestamp(),
//       });
//       setStep(3);
//     } catch (error) {
//       console.error("Error adding document: ", error);
//     }
//   };

//   const handleBackDashboard = () => {
//     router.push("/user/dashboard");
//   };

//   // --- Handle phone input ---
//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     let value = e.target.value.replace(/\D/g, ""); // remove non-numeric
//     if (value.startsWith("91")) value = value.slice(2); // strip duplicate 91 if user types
//     if (value.length > 10) value = value.slice(0, 10); // max 10 digits
//     setPhoneNumber("+91" + value);
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">
//       <Header />
//       <main className="flex items-center justify-center flex-1 p-4 sm:p-6">
//         <div className="w-full max-w-lg p-6 bg-white shadow-lg sm:p-8 rounded-xl">
//           {/* Progress bar */}
//           <div className="flex items-center justify-between mb-8">
//             {[1, 2, 3, 4].map((num) => (
//               <div key={num} className="flex items-center flex-1">
//                 <div
//                   className={`rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ${
//                     step >= num ? "bg-blue-500 text-white" : "bg-gray-200"
//                   }`}
//                 >
//                   {num}
//                 </div>
//                 {num < 4 && (
//                   <div
//                     className={`flex-1 h-1 ${
//                       step > num ? "bg-blue-500" : "bg-gray-200"
//                     }`}
//                   />
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Step 1 */}
//           {step === 1 && (
//             <div>
//               <h2 className="mb-6 text-2xl font-bold">Report an Issue</h2>

//               {/* Issue Type */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Issue Type
//                 </label>
//                 <select
//                   value={issueType}
//                   onChange={(e) => setIssueType(e.target.value)}
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 >
//                   <option>Fuel Shortage</option>
//                   <option>Flat Tyre</option>
//                   <option>Engine Breakdown</option>
//                   <option>Others</option>
//                 </select>
//                 {issueType === "Others" && (
//                   <input
//                     type="text"
//                     value={customIssue}
//                     onChange={(e) => setCustomIssue(e.target.value)}
//                     placeholder="Specify your issue"
//                     className="w-full h-12 px-4 mt-2 bg-gray-100 rounded-lg"
//                   />
//                 )}
//               </div>

//               {/* Location */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">Location</label>
//                 <LocationPicker
//                   value={location}
//                   onChange={(coords) => setLocation(coords)}
//                 />
//                 <p className="mt-2 text-sm text-gray-600">
//                   Selected:{" "}
//                   {location
//                     ? location
//                         .split(",")
//                         .map((coord) => parseFloat(coord).toFixed(6))
//                         .join(", ")
//                     : "Click on map or use button to select"}
//                 </p>
//                 {errors.location && (
//                   <p className="mt-1 text-sm text-red-500">{errors.location}</p>
//                 )}
//               </div>

//               {/* Phone Number */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Phone Number
//                 </label>
//                 <input
//                   type="tel"
//                   value={phoneNumber}
//                   onChange={handlePhoneChange}
//                   placeholder="+91XXXXXXXXXX"
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 />
//                 {errors.phoneNumber && (
//                   <p className="mt-1 text-sm text-red-500">
//                     {errors.phoneNumber}
//                   </p>
//                 )}
//               </div>

//               {/* Vehicle Number */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Vehicle Number
//                 </label>
//                 <input
//                   type="text"
//                   value={vehicleNumber}
//                   onChange={(e) =>
//                     setVehicleNumber(e.target.value.toUpperCase())
//                   }
//                   placeholder="e.g., MH12AB1234"
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 />
//                 {errors.vehicleNumber && (
//                   <p className="mt-1 text-sm text-red-500">
//                     {errors.vehicleNumber}
//                   </p>
//                 )}
//               </div>

//               {/* Vehicle Type */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Vehicle Type
//                 </label>
//                 <select
//                   value={vehicleType}
//                   onChange={(e) => setVehicleType(e.target.value)}
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 >
//                   <option>Bike</option>
//                   <option>Car</option>
//                   <option>Truck</option>
//                   <option>Others</option>
//                 </select>
//                 {vehicleType === "Others" && (
//                   <input
//                     type="text"
//                     value={customVehicleType}
//                     onChange={(e) => setCustomVehicleType(e.target.value)}
//                     placeholder="Specify vehicle type"
//                     className="w-full h-12 px-4 mt-2 bg-gray-100 rounded-lg"
//                   />
//                 )}
//               </div>

//               {/* Vehicle Model */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Vehicle Model
//                 </label>
//                 <input
//                   type="text"
//                   value={vehicleModel}
//                   onChange={(e) => setVehicleModel(e.target.value)}
//                   placeholder="e.g., Honda Activa, Maruti Swift"
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 />
//                 {errors.vehicleModel && (
//                   <p className="mt-1 text-sm text-red-500">
//                     {errors.vehicleModel}
//                   </p>
//                 )}
//               </div>

//               {/* Notes */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Additional Notes (optional)
//                 </label>
//                 <textarea
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   className="w-full px-4 py-2 bg-gray-100 rounded-lg"
//                   placeholder="Anything else the provider should know..."
//                 />
//               </div>

//               <button
//                 onClick={handleNext}
//                 className="w-full py-3 mt-4 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
//               >
//                 Next
//               </button>
//             </div>
//           )}

//           {/* Step 2 */}
//           {step === 2 && (
//             <div>
//               <h2 className="mb-6 text-2xl font-bold">Confirm Details</h2>
//               <ul className="mb-6 space-y-1 text-sm sm:text-base">
//                 <li>
//                   Issue: {issueType === "Others" ? customIssue : issueType}
//                 </li>
//                 <li>Location: {location}</li>
//                 <li>Phone: {phoneNumber}</li>
//                 <li>
//                   Vehicle: {vehicleNumber} (
//                   {vehicleType === "Others" ? customVehicleType : vehicleType})
//                 </li>
//                 <li>Model: {vehicleModel}</li>
//                 <li>Notes: {notes || "None"}</li>
//               </ul>
//               <div className="flex justify-between">
//                 <button
//                   onClick={() => setStep(step - 1)}
//                   className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg"
//                 >
//                   Back
//                 </button>
//                 <button
//                   onClick={handleSubmit}
//                   className="px-6 py-3 text-white bg-green-500 rounded-lg hover:bg-green-600"
//                 >
//                   Submit
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Step 3 */}
//           {step === 3 && (
//             <div className="text-center">
//               <h2 className="mb-2 text-lg font-semibold">
//                 Finding Nearby Provider...
//               </h2>
//               <p className="mb-6 text-gray-600">
//                 Please wait while we connect you with the nearest available
//                 provider.
//               </p>
//               <div className="w-12 h-12 mx-auto mb-6 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
//               <button
//                 onClick={() => setStep(4)}
//                 className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//               >
//                 Continue
//               </button>
//             </div>
//           )}

//           {/* Step 4 */}
//           {step === 4 && (
//             <div className="flex flex-col items-center text-center">
//               <Check className="w-16 h-16 mb-4 text-green-500" />
//               <h1 className="mb-2 text-2xl font-bold">Help is on the way!</h1>
//               <p className="mb-6 text-gray-600">
//                 A nearby provider will contact you shortly.
//               </p>
//               <button
//                 onClick={handleBackDashboard}
//                 className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//               >
//                 Back to Dashboard
//               </button>
//             </div>
//           )}
//         </div>
//       </main>
//       <BottomNav />
//     </div>
//   );
// }




// "use client";

// import { useState } from "react";
// import { db } from "@/lib/firebaseConfig";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import LocationPicker from "@/components/LocationPicker";
// import { Check } from "lucide-react";
// import Header from "@/components/Header";
// import BottomNav from "@/components/BottomNav";

// export default function RequestPage() {
//   const [issueType, setIssueType] = useState("Fuel Shortage");
//   const [customIssue, setCustomIssue] = useState("");
//   const [location, setLocation] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("+91");
//   const [vehicleNumber, setVehicleNumber] = useState("");
//   const [vehicleType, setVehicleType] = useState("Bike");
//   const [customVehicleType, setCustomVehicleType] = useState("");
//   const [vehicleModel, setVehicleModel] = useState("");
//   const [notes, setNotes] = useState("");
//   const [step, setStep] = useState(1);
//   const [errors, setErrors] = useState<Record<string, string>>({});
//   const router = useRouter();

//   // --- Validations ---
//   const validateStep1 = () => {
//     const newErrors: Record<string, string> = {};

//     if (!location) newErrors.location = "Please select location from map";

//     const phoneRegex = /^\+91\d{10}$/;
//     if (!phoneRegex.test(phoneNumber)) {
//       newErrors.phoneNumber = "Enter valid 10-digit phone number with +91";
//     }

//     const vehicleRegex = /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/;
//     if (!vehicleNumber || !vehicleRegex.test(vehicleNumber)) {
//       newErrors.vehicleNumber =
//         "Enter valid vehicle number (e.g., MH12AB1234)";
//     }

//     if (!vehicleModel) {
//       newErrors.vehicleModel = "Enter vehicle model";
//     }

//     return newErrors;
//   };

//   const handleNext = () => {
//     if (step === 1) {
//       const validationErrors = validateStep1();
//       if (Object.keys(validationErrors).length > 0) {
//         setErrors(validationErrors);
//         return;
//       }
//     }
//     setStep(step + 1);
//     setErrors({});
//   };

//   const handleSubmit = async () => {
//     try {
//       await addDoc(collection(db, "requests"), {
//         issueType: issueType === "Others" ? customIssue : issueType,
//         location,
//         phoneNumber,
//         vehicleNumber,
//         vehicleType: vehicleType === "Others" ? customVehicleType : vehicleType,
//         vehicleModel,
//         notes,
//         status: "Pending",
//         createdAt: serverTimestamp(),
//       });
//       setStep(3);
//     } catch (error) {
//       console.error("Error adding document: ", error);
//     }
//   };

//   const handleBackDashboard = () => {
//     router.push("/user/dashboard");
//   };

//   // --- Handle phone input ---
//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     let value = e.target.value.replace(/\D/g, ""); // remove non-numeric
//     if (value.startsWith("91")) value = value.slice(2); // strip duplicate 91
//     if (value.length > 10) value = value.slice(0, 10); // max 10 digits
//     setPhoneNumber("+91" + value);
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">
//       {/* Fixed Header */}
//       <div className="fixed top-0 left-0 right-0 z-50">
//         <Header />
//       </div>

//       {/* Main Content */}
//       <main className="flex-1 px-4 pt-20 pb-20 overflow-y-auto sm:px-6">
//         <div className="w-full max-w-lg p-6 mx-auto bg-white shadow-lg sm:p-8 rounded-xl">
//           {/* Progress bar */}
//           <div className="flex items-center justify-between mb-8">
//             {[1, 2, 3, 4].map((num) => (
//               <div key={num} className="flex items-center flex-1">
//                 <div
//                   className={`rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ${
//                     step >= num ? "bg-blue-500 text-white" : "bg-gray-200"
//                   }`}
//                 >
//                   {num}
//                 </div>
//                 {num < 4 && (
//                   <div
//                     className={`flex-1 h-1 ${
//                       step > num ? "bg-blue-500" : "bg-gray-200"
//                     }`}
//                   />
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Step 1 */}
//           {step === 1 && (
//             <div>
//               <h2 className="mb-6 text-2xl font-bold">Report an Issue</h2>

//               {/* Issue Type */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Issue Type
//                 </label>
//                 <select
//                   value={issueType}
//                   onChange={(e) => setIssueType(e.target.value)}
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 >
//                   <option>Fuel Shortage</option>
//                   <option>Flat Tyre</option>
//                   <option>Engine Breakdown</option>
//                   <option>Others</option>
//                 </select>
//                 {issueType === "Others" && (
//                   <input
//                     type="text"
//                     value={customIssue}
//                     onChange={(e) => setCustomIssue(e.target.value)}
//                     placeholder="Specify your issue"
//                     className="w-full h-12 px-4 mt-2 bg-gray-100 rounded-lg"
//                   />
//                 )}
//               </div>

//               {/* Location */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">Location</label>
//                 <LocationPicker
//                   value={location}
//                   onChange={(coords) => setLocation(coords)}
//                 />
//                 <p className="mt-2 text-sm text-gray-600">
//                   Selected:{" "}
//                   {location
//                     ? location
//                         .split(",")
//                         .map((coord) => parseFloat(coord).toFixed(6))
//                         .join(", ")
//                     : "Click on map or use button to select"}
//                 </p>
//                 {errors.location && (
//                   <p className="mt-1 text-sm text-red-500">{errors.location}</p>
//                 )}
//               </div>

//               {/* Phone Number */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Phone Number
//                 </label>
//                 <input
//                   type="tel"
//                   value={phoneNumber}
//                   onChange={handlePhoneChange}
//                   placeholder="+91XXXXXXXXXX"
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 />
//                 {errors.phoneNumber && (
//                   <p className="mt-1 text-sm text-red-500">
//                     {errors.phoneNumber}
//                   </p>
//                 )}
//               </div>

//               {/* Vehicle Number */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Vehicle Number
//                 </label>
//                 <input
//                   type="text"
//                   value={vehicleNumber}
//                   onChange={(e) =>
//                     setVehicleNumber(e.target.value.toUpperCase())
//                   }
//                   placeholder="e.g., MH12AB1234"
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 />
//                 {errors.vehicleNumber && (
//                   <p className="mt-1 text-sm text-red-500">
//                     {errors.vehicleNumber}
//                   </p>
//                 )}
//               </div>

//               {/* Vehicle Type */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Vehicle Type
//                 </label>
//                 <select
//                   value={vehicleType}
//                   onChange={(e) => setVehicleType(e.target.value)}
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 >
//                   <option>Bike</option>
//                   <option>Car</option>
//                   <option>Truck</option>
//                   <option>Others</option>
//                 </select>
//                 {vehicleType === "Others" && (
//                   <input
//                     type="text"
//                     value={customVehicleType}
//                     onChange={(e) => setCustomVehicleType(e.target.value)}
//                     placeholder="Specify vehicle type"
//                     className="w-full h-12 px-4 mt-2 bg-gray-100 rounded-lg"
//                   />
//                 )}
//               </div>

//               {/* Vehicle Model */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Vehicle Model
//                 </label>
//                 <input
//                   type="text"
//                   value={vehicleModel}
//                   onChange={(e) => setVehicleModel(e.target.value)}
//                   placeholder="e.g., Honda Activa, Maruti Swift"
//                   className="w-full h-12 px-4 bg-gray-100 rounded-lg"
//                 />
//                 {errors.vehicleModel && (
//                   <p className="mt-1 text-sm text-red-500">
//                     {errors.vehicleModel}
//                   </p>
//                 )}
//               </div>

//               {/* Notes */}
//               <div className="mb-4">
//                 <label className="block mb-2 text-sm font-medium">
//                   Additional Notes (optional)
//                 </label>
//                 <textarea
//                   value={notes}
//                   onChange={(e) => setNotes(e.target.value)}
//                   className="w-full px-4 py-2 bg-gray-100 rounded-lg"
//                   placeholder="Anything else the provider should know..."
//                 />
//               </div>

//               <button
//                 onClick={handleNext}
//                 className="w-full py-3 mt-4 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
//               >
//                 Next
//               </button>
//             </div>
//           )}

//           {/* Step 2 */}
//           {step === 2 && (
//             <div>
//               <h2 className="mb-6 text-2xl font-bold">Confirm Details</h2>
//               <ul className="mb-6 space-y-1 text-sm sm:text-base">
//                 <li>
//                   Issue: {issueType === "Others" ? customIssue : issueType}
//                 </li>
//                 <li>Location: {location}</li>
//                 <li>Phone: {phoneNumber}</li>
//                 <li>
//                   Vehicle: {vehicleNumber} (
//                   {vehicleType === "Others" ? customVehicleType : vehicleType})
//                 </li>
//                 <li>Model: {vehicleModel}</li>
//                 <li>Notes: {notes || "None"}</li>
//               </ul>
//               <div className="flex justify-between">
//                 <button
//                   onClick={() => setStep(step - 1)}
//                   className="px-6 py-3 text-gray-700 bg-gray-200 rounded-lg"
//                 >
//                   Back
//                 </button>
//                 <button
//                   onClick={handleSubmit}
//                   className="px-6 py-3 text-white bg-green-500 rounded-lg hover:bg-green-600"
//                 >
//                   Submit
//                 </button>
//               </div>
//             </div>
//           )}

//           {/* Step 3 */}
//           {step === 3 && (
//             <div className="text-center">
//               <h2 className="mb-2 text-lg font-semibold">
//                 Finding Nearby Provider...
//               </h2>
//               <p className="mb-6 text-gray-600">
//                 Please wait while we connect you with the nearest available
//                 provider.
//               </p>
//               <div className="w-12 h-12 mx-auto mb-6 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"></div>
//               <button
//                 onClick={() => setStep(4)}
//                 className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//               >
//                 Continue
//               </button>
//             </div>
//           )}

//           {/* Step 4 */}
//           {step === 4 && (
//             <div className="flex flex-col items-center text-center">
//               <Check className="w-16 h-16 mb-4 text-green-500" />
//               <h1 className="mb-2 text-2xl font-bold">Help is on the way!</h1>
//               <p className="mb-6 text-gray-600">
//                 A nearby provider will contact you shortly.
//               </p>
//               <button
//                 onClick={handleBackDashboard}
//                 className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
//               >
//                 Back to Dashboard
//               </button>
//             </div>
//           )}
//         </div>
//       </main>

//       {/* Fixed BottomNav */}
//       <div className="fixed bottom-0 left-0 right-0 z-50">
//         <BottomNav />
//       </div>
//     </div>
//   );
// }







"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  CSSProperties,
} from "react";
import { db } from "@/lib/firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import LocationPicker from "@/components/LocationPicker";
import { Check } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { auth } from "@/lib/firebaseConfig"; // add auth import


export default function RequestPage() {

  const [issueType, setIssueType] = useState("Fuel Shortage");
  const [customIssue, setCustomIssue] = useState("");
  const [location, setLocation] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+91");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleType, setVehicleType] = useState("Bike");
  const [customVehicleType, setCustomVehicleType] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const router = useRouter();

  // Refs to measure header and bottom nav heights
  const headerWrapRef = useRef<HTMLDivElement | null>(null);
  const bottomWrapRef = useRef<HTMLDivElement | null>(null);

  const [headerHeight, setHeaderHeight] = useState<number>(120); // sensible fallback
 const [bottomHeight, setBottomHeight] = useState<number>(72); // sensible fallback

  // Measure header & bottom nav heights on mount and resize
  useLayoutEffect(() => {
  <div ref={headerWrapRef} className="fixed top-0 left-0 right-0 z-50" role="banner" aria-hidden={false}>
  <Header />
</div>
    function measure() {
      const h = headerWrapRef.current?.offsetHeight ?? headerHeight;
      const b = bottomWrapRef.current?.offsetHeight ?? bottomHeight;
      setHeaderHeight(h);
      setBottomHeight(b);
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Normalize phone and vehicle input handling
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Keep only digits, limit to 10, always prefix +91
    let digits = e.target.value.replace(/\D/g, "");
    // If user types leading 91, strip it so we only keep the 10 local digits
    if (digits.startsWith("91")) digits = digits.slice(2);
    digits = digits.slice(0, 10);
    setPhoneNumber("+91" + digits);
  };

  const handleVehicleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Uppercase and remove spaces/hyphens for validation and storage
    const raw = e.target.value.toUpperCase();
    const normalized = raw.replace(/[\s-]+/g, "");
    setVehicleNumber(normalized);
  };

  // Validation (accepts normalized plate like MH12AB1234)
  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!location) newErrors.location = "Please select location from map";

    const phoneRegex = /^\+91\d{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      newErrors.phoneNumber = "Enter valid 10-digit phone number with +91";
    }

    // Vehicle plate: 2 letters, 2 digits, 1-2 letters, 4 digits (no spaces)
    const vehicleRegex = /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/;
    if (!vehicleNumber || !vehicleRegex.test(vehicleNumber)) {
      newErrors.vehicleNumber = "Enter valid vehicle number (e.g., MH12AB1234)";
    }

    if (!vehicleModel) {
      newErrors.vehicleModel = "Enter vehicle model";
    }

    return newErrors;
  };

  const handleNext = () => {
    if (step === 1) {
      const validationErrors = validateStep1();
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
    }
    setStep((s) => s + 1);
    setErrors({});
  };

  const handleSubmit = async () => {
  console.log("Submitting new request…");
  try {
    const user = auth.currentUser;
    console.log("Current user:", user);

    const [lat, lng] = location ? location.split(",").map((c) => parseFloat(c.trim())) : [null, null];
    if (!lat || !lng) {
      alert("Please select a valid location");
      return;
    }

    await addDoc(collection(db, "requests"), {
      issueType: issueType === "Others" ? customIssue : issueType,
      location: { lat, lng },
      phoneNumber,
      vehicleNumber,
      vehicleType: vehicleType === "Others" ? customVehicleType : vehicleType,
      vehicleModel,
      notes,
      status: "Pending",
      createdAt: serverTimestamp(),
      userName: user?.displayName || "Not provided",
      email: user?.email || "Not provided",
      uid: user?.uid || null,
    });

    console.log("✅ Request saved successfully");
    setStep(3);
  } catch (error: any) {
    console.error("❌ Error adding document:", error.code, error.message);
    alert(`Failed to save request: ${error.message}`);
  }
};


 const handleBackDashboard = () => {
  router.push("/user"); // points to user/page.tsx
};


  // Styles: apply dynamic padding from measured header & bottom heights
  const mainStyle: CSSProperties = {
    paddingTop: headerHeight + 16, // header + small gap
    paddingBottom: bottomHeight + 16, // bottom + small gap
  };

  // Card maxHeight so content doesn't grow under header/bottom — it will scroll internally
  const cardMaxHeight = `calc(100vh - ${headerHeight + bottomHeight + 48}px)`;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Fixed header wrapper (measured) */}
      <div
        ref={headerWrapRef}
        className="fixed top-0 left-0 right-0 z-50"
        role="banner"
        aria-hidden={false}
      >
        <Header />
      </div>

      {/* Main content area: uses dynamic padding to avoid being overlapped */}
      <main
        className="flex-1 w-full px-4 overflow-y-auto sm:px-6"
        style={mainStyle}
      >
        <div
          className="w-full max-w-lg p-6 mx-auto bg-white shadow-lg rounded-xl sm:p-8"
          // make the card scroll internally if it becomes taller than available space
          style={{ maxHeight: cardMaxHeight, overflowY: "auto" }}
        >
          {/* Progress bar */}
          <div className="flex items-center justify-between mb-6">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center flex-1">
                <div
                  className={`rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ${
                    step >= num ? "bg-blue-500 text-white" : "bg-gray-200"
                  }`}
                >
                  {num}
                </div>
                {num < 4 && (
                  <div
                    className={`flex-1 h-1 ${
                      step > num ? "bg-blue-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Steps */}
          {step === 1 && (
            <>
              <h2 className="mb-6 text-2xl font-bold">Report an Issue</h2>

              {/* Issue Type */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Issue Type
                </label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full h-12 px-4 bg-gray-100 rounded-lg"
                >
                  <option>Fuel Shortage</option>
                  <option>Flat Tyre</option>
                  <option>Engine Breakdown</option>
                  <option>Others</option>
                </select>
                {issueType === "Others" && (
                  <input
                    type="text"
                    value={customIssue}
                    onChange={(e) => setCustomIssue(e.target.value)}
                    placeholder="Specify your issue"
                    className="w-full h-12 px-4 mt-2 bg-gray-100 rounded-lg"
                    aria-label="Specify other issue"
                  />
                )}
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">Location</label>
                <div className="overflow-hidden border border-gray-100 rounded-lg">
                  {/* Map container: responsive height */}
                  <div className="h-64 sm:h-72 md:h-80">
                    <LocationPicker
                      value={location}
                      onChange={(coords) => setLocation(coords)}
                    />
                  </div>
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  Selected:{" "}
                  {location
                    ? location
                        .split(",")
                        .map((coord) => parseFloat(coord).toFixed(6))
                        .join(", ")
                    : "Click on map or use button to select"}
                </p>
                {errors.location && (
                  <p className="mt-1 text-sm text-red-500">{errors.location}</p>
                )}
              </div>

              {/* Phone Number */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Phone Number
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  placeholder="+91XXXXXXXXXX"
                  className="w-full h-12 px-4 bg-gray-100 rounded-lg"
                  aria-label="Phone number"
                />
                {errors.phoneNumber && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>

              {/* Vehicle Number */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Vehicle Number
                </label>
                <input
                  type="text"
                  value={vehicleNumber}
                  onChange={handleVehicleChange}
                  placeholder="e.g., MH12AB1234"
                  className="w-full h-12 px-4 bg-gray-100 rounded-lg"
                  aria-label="Vehicle number"
                />
                <p className="mt-1 text-xs text-gray-400">
                  You can type with spaces (MH 12 AB 1234) or with dash — we normalize it.
                </p>
                {errors.vehicleNumber && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.vehicleNumber}
                  </p>
                )}
              </div>

              {/* Vehicle Type */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Vehicle Type
                </label>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full h-12 px-4 bg-gray-100 rounded-lg"
                >
                  <option>Bike</option>
                  <option>Car</option>
                  <option>Truck</option>
                  <option>Others</option>
                </select>
                {vehicleType === "Others" && (
                  <input
                    type="text"
                    value={customVehicleType}
                    onChange={(e) => setCustomVehicleType(e.target.value)}
                    placeholder="Specify vehicle type"
                    className="w-full h-12 px-4 mt-2 bg-gray-100 rounded-lg"
                  />
                )}
              </div>

              {/* Vehicle Model */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Vehicle Model
                </label>
                <input
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder="e.g., Honda Activa, Maruti Swift"
                  className="w-full h-12 px-4 bg-gray-100 rounded-lg"
                />
                {errors.vehicleModel && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.vehicleModel}
                  </p>
                )}
              </div>

              {/* Notes */}
              <div className="mb-4">
                <label className="block mb-2 text-sm font-medium">
                  Additional Notes (optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-100 rounded-lg"
                  placeholder="Anything else the provider should know..."
                />
              </div>

              <button
                onClick={handleNext}
                className="w-full py-3 mt-2 text-white bg-blue-500 rounded-lg hover:bg-blue-600"
              >
                Next
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="mb-6 text-2xl font-bold">Confirm Details</h2>
              <ul className="mb-6 space-y-1 text-sm list-none sm:text-base">
                <li>
                  <span className="font-semibold">Issue:</span>{" "}
                  {issueType === "Others" ? customIssue : issueType}
                </li>
                <li>
                  <span className="font-semibold">Location:</span> {location}
                </li>
                <li>
                  <span className="font-semibold">Phone:</span> {phoneNumber}
                </li>
                <li>
                  <span className="font-semibold">Vehicle:</span> {vehicleNumber} (
                  {vehicleType === "Others" ? customVehicleType : vehicleType})
                </li>
                <li>
                  <span className="font-semibold">Model:</span> {vehicleModel}
                </li>
                <li>
                  <span className="font-semibold">Notes:</span> {notes || "None"}
                </li>
              </ul>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="flex-1 px-6 py-3 text-gray-700 bg-gray-200 rounded-lg"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 px-6 py-3 text-white bg-green-500 rounded-lg hover:bg-green-600"
                >
                  Submit
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="text-center">
              <h2 className="mb-2 text-lg font-semibold">
                Finding Nearby Provider...
              </h2>
              <p className="mb-6 text-gray-600">
                Please wait while we connect you with the nearest available
                provider.
              </p>
              <div className="w-12 h-12 mx-auto mb-6 border-4 border-blue-600 rounded-full animate-spin border-t-transparent" />
              <button
                onClick={() => setStep(4)}
                className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
              >
                Continue
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center text-center">
              <Check className="w-16 h-16 mb-4 text-green-500" />
              <h1 className="mb-2 text-2xl font-bold">Help is on the way!</h1>
              <p className="mb-6 text-gray-600">
                A nearby provider will contact you shortly.
              </p>
              <button
                onClick={handleBackDashboard}
                className="w-full py-3 font-bold text-white bg-blue-600 rounded-full hover:bg-blue-700"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Fixed bottom nav wrapper (measured) */}
      <div
        ref={bottomWrapRef}
        className="fixed bottom-0 left-0 right-0 z-50"
        role="navigation"
      >
        <BottomNav />
      </div>
    </div>
  );
}
