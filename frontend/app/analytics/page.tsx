"use client";
import { useRouter } from "next/navigation";

import IdeasChart from "../../components/chart/IdeasChart";
import FundingChart from "../../components/chart/FudingChart";

export default function AnalyticsPage() {
    const router = useRouter();

  return (
    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-6">
        Startup Analytics
      </h1>

      <div className="grid grid-cols-2 gap-6">
        <IdeasChart />
        <FundingChart />
      </div>
      <button
            onClick={() => router.push("/dashboard")}
            className="mt-8 bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg"
            >
            Return to Dashboard
        </button>

    </div>
  );
}