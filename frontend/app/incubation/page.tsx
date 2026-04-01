"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function IncubationPage() {

  const [idea, setIdea] = useState("");
  const [investors, setInvestors] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {

    const storedIdea = localStorage.getItem("startupIdea");
    const storedInvestors = localStorage.getItem("investors");

    if (storedIdea) setIdea(storedIdea);

    if (storedInvestors) {
      setInvestors(JSON.parse(storedInvestors));
    }

  }, []);

  return (

    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-6">
        Startup Incubation
      </h1>

      {/* IDEA SUMMARY */}

      <div className="bg-slate-900 p-6 rounded-xl border border-blue-900 mb-6">

        <h2 className="text-xl font-semibold mb-2 text-blue-400">
          Startup Idea
        </h2>

        <p className="text-gray-300">
          {idea}
        </p>

      </div>


      {/* INVESTORS */}

      <div className="bg-slate-900 p-6 rounded-xl border border-blue-900 mb-6">

        <h2 className="text-xl font-semibold mb-3 text-blue-400">
          Interested Investors
        </h2>

        {investors.length > 0 ? (

          investors.map((inv, index) => (

            <p key={index} className="bg-slate-800 p-2 rounded mb-2">
              {inv.name} – {inv.focus}
            </p>

          ))

        ) : (

          <p className="text-gray-400">
            No investors yet.
          </p>

        )}

      </div>


      {/* STARTUP STAGE */}

      <div className="bg-slate-900 p-6 rounded-xl border border-blue-900">

        <h2 className="text-xl font-semibold mb-2 text-blue-400">
          Startup Stage
        </h2>

        <p className="text-gray-300">
          Prototype Development
        </p>
         <button
          onClick={() => router.push("/dashboard")}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
        >
          Return to dashboard
        </button>

      </div>

    </div>

  );

}