"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Investor = {
  name: string;
  focus: string;
};

export default function InvestorsPage() {

  const [investors, setInvestors] = useState<Investor[]>([]);
  const [assignedInvestors, setAssignedInvestors] = useState<Investor[]>([]);
  const router = useRouter();

  useEffect(() => {

    // LOAD MATCHED INVESTORS FROM LOCAL STORAGE
    const storedInvestors = localStorage.getItem("investors");

    if (storedInvestors) {
      try {
        setAssignedInvestors(JSON.parse(storedInvestors));
      } catch (err) {
        console.error("Error parsing investors from storage:", err);
      }
    }

    // FETCH ALL INVESTORS FOR CARDS
    async function fetchInvestors() {

      try {

        const res = await fetch("http://127.0.0.1:8000/investors");
        const data = await res.json();

        if (Array.isArray(data)) {
          setInvestors(data);
        }

      } catch (error) {
        console.error("Failed to fetch investors:", error);
      }

    }

    fetchInvestors();

  }, []);

  return (

    <div className="p-8 text-white">

     

      <div className="bg-slate-900 border border-blue-900/40 p-8 rounded-xl mb-10 text-center">

        <h2 className="text-2xl font-semibold text-blue-400 mb-4">
          Investor Ready to Fund Your Project
        </h2>

        {assignedInvestors.length > 0 ? (

          <>
            <p className="text-xl font-medium">
              {assignedInvestors[0].name}
            </p>

            <p className="text-gray-400 mt-2">
              {assignedInvestors[0].focus}
            </p>
          </>

        ) : (

          <p className="text-gray-400">
            No investor available right now.
          </p>

        )}

      </div>

      {/* Suggested Investors Title */}

      <h1 className="text-3xl font-bold mb-8">
        Suggested Investors
      </h1>

      {/* Investor Cards Grid (UNCHANGED) */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {investors.map((investor, index) => (

          <div
            key={index}
            className="bg-slate-900 border border-blue-900/40 p-6 rounded-xl shadow-md"
          >

            <h3 className="text-lg font-semibold text-blue-400">
              {investor.name}
            </h3>

            <p className="text-gray-400 mt-2">
              {investor.focus}
            </p>

          </div>

        ))}

      </div>

      {/* Return Button */}

      <div className="mt-12 text-center">

        <button
          onClick={() => router.push("/incubation")}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
        >
          Return to Incubation
        </button>

      </div>

    </div>

  );

}