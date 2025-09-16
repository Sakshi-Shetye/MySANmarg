"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle } from "lucide-react";

export default function PaymentPage() {
  const params = useSearchParams();
  const status = params.get("status");
  const service = params.get("service");
  const amount = params.get("amount");

  const isSuccess = status === "success";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {isSuccess ? (
        <>
          <CheckCircle className="w-16 h-16 text-green-600" />
          <h1 className="mt-4 text-2xl font-bold">Payment Successful</h1>
          <p className="text-gray-600 mt-2">
            Your payment for {service || "service"} {amount ? `of ₹${amount}` : ""} has been completed.
          </p>
        </>
      ) : (
        <>
          <XCircle className="w-16 h-16 text-red-600" />
          <h1 className="mt-4 text-2xl font-bold">Payment Failed</h1>
          <p className="text-gray-600 mt-2">
            Something went wrong while paying for {service || "service"}.
          </p>
        </>
      )}
      <Link
        href="/user/history"
        className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Go Back to History
      </Link>
    </div>
  );
}