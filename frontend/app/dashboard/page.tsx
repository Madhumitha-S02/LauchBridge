import Link from "next/link";
import StateCard from "@/components/dashboard/StateCard";

export default function DashboardPage() {
  return (
    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-6">
        Startup Incubator Dashboard
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-4 gap-6">
        <StateCard title="Ideas Submitted" value="1200" />
        <StateCard title="Startups Incubated" value="85" />
        <StateCard title="Active Mentors" value="40" />
        <StateCard title="Funding Raised" value="$2.4M" />
      </div>


      {/* CTA SECTION BELOW CARDS */}
      <div className="mt-10 bg-slate-900 border border-blue-900/40 rounded-xl p-8 text-center shadow-lg shadow-blue-500/10">

        <h2 className="text-xl font-semibold mb-2">
          Have a startup idea? 🚀
        </h2>

        <p className="text-gray-400 mb-4">
          Share your idea and get matched with the right mentors and investors.
        </p>

        <Link
          href="/ideas"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
        >
          Validate Your Idea
        </Link>

      </div>

    </div>
  );
}