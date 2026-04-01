import Sidebar from "@/components/dashboard/sidebar";
import Topbar from "@/components/dashboard/Topbar";
import StateCard from "@/components/dashboard/StateCard";

export default function Home() {
  return (
    <div className="flex h-screen bg-gray-100 text-black">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Topbar */}
        <Topbar />

        <main className="p-6 space-y-8">

          {/* Dashboard Stats */}
          <div className="p-8">
          
            <h1 className="text-3xl font-bold mb-8">
              Startup Incubator Dashboard
            </h1>

            <div className="grid grid-cols-4 gap-6">

              <StateCard title="Ideas Submitted" value="1200" />
              <StateCard title="Startups Incubated" value="85" />
              <StateCard title="Active Mentors" value="40" />
              <StateCard title="Funding Raised" value="$2.4M" />

          </div>

        </div>

          

        </main>

      </div>

    </div>
  );
}