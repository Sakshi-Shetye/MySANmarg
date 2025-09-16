"use client";

import { useState } from "react";
import { CheckCircle, Loader2, User } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import Header from "@/components/Header";
export default function RequestsPage() {
  const [status] = useState([
    { step: "Request Received", done: true },
    { step: "Provider Assigned", done: true },
    { step: "On The Way", done: false },
    { step: "Work Completed", done: false },
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
          <Header />
      <header className="p-4 text-lg font-semibold text-center text-black shadow bg-white-600">
        My Requests
      </header>

      {/* Request Status */}
      <main className="flex-1 p-4">
        <div className="p-6 space-y-6 bg-white shadow rounded-2xl">
          <h2 className="text-xl font-semibold text-center text-gray-800">
            Current Request Status
          </h2>

          <div className="space-y-6">
            {status.map((s, idx) => (
              <div
                key={idx}
                className="flex items-center pb-3 space-x-4 border-b last:border-0"
              >
                {s.done ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
                )}
                <span
                  className={`text-base ${
                    s.done ? "text-green-600 font-medium" : "text-gray-500"
                  }`}
                >
                  {s.step}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Provider Card */}
        <div className="flex items-center p-5 mt-6 space-x-4 bg-white shadow rounded-2xl">
          <User className="w-10 h-10 text-blue-500" />
          <div>
            <p className="font-semibold text-gray-800">Provider Assigned</p>
            <p className="text-sm text-gray-500">Rahul Sharma • Mechanic</p>
            <p className="text-sm text-gray-400">ETA: 15 minutes</p>
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="flex justify-around p-2 bg-white border-t shadow-inner">
        <a href="/user" className="flex flex-col items-center text-sm text-gray-600">
          Home
        </a>
        <a href="/user/requests" className="flex flex-col items-center text-sm font-semibold text-blue-600">
          Requests
        </a>
        <a href="/user/track" className="flex flex-col items-center text-sm text-gray-600">
          Track
        </a>
        <a href="/user/history" className="flex flex-col items-center text-sm text-gray-600">
          History
        </a>
        <a href="/user/feedback" className="flex flex-col items-center text-sm text-gray-600">
          Feedback
        </a>
      </nav>
       <BottomNav />
    </div>
  );
}
