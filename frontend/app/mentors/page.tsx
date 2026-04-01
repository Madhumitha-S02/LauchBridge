"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function MentorsPage() {
   const router = useRouter(); 

  const [mentorGroups, setMentorGroups] = useState<any[]>([]);
  const [assignedMentor, setAssignedMentor] = useState<any>(null);

  useEffect(() => {

    const idea = localStorage.getItem("startupIdea");
    

    const loadData = async () => {

      // ⭐ get all mentors
      const mentorRes = await fetch("http://localhost:8000/mentors");
      const mentorData = await mentorRes.json();
      setMentorGroups(mentorData);

      if (!idea) return;

      // ⭐ get matched mentors
      const matchRes = await fetch("http://localhost:8000/ideas/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          idea: idea
        })
      });

      const matchData = await matchRes.json();

      if (matchData.mentors && matchData.mentors.length > 0) {

        const best = [...matchData.mentors].sort(
          (a, b) => b.score - a.score
        )[0];

        setAssignedMentor(best);

        if (matchData.investors) {
          localStorage.setItem(
            "investors",
            JSON.stringify(matchData.investors)
          );
        }

      }

    };

    loadData();

  }, []);

  return (

    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-6">
        Mentors Available
      </h1>

      {/* ⭐ ASSIGNED MENTOR CARD */}

      <div className="flex justify-center mb-10">

        <div className="bg-slate-900 p-6 rounded-xl border border-blue-900 w-[600px] text-center">

          <h2 className="text-xl font-semibold mb-3 text-blue-400">
            Mentor Assigned to Your Project
          </h2>

          {assignedMentor ? (

            <>
              <p className="text-lg font-medium">
                {assignedMentor.name}
              </p>

              <p className="text-gray-400">
                {assignedMentor.expertise}
              </p>

              <button
              onClick={() => router.push("/investors")}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg"
            >
              Find Investors
        </button>
    

            </>

          ) : (

            <p className="text-gray-400">
              No mentor assigned yet.
            </p>

          )}

        </div>

      </div>


      {/* ⭐ GRID FROM BACKEND */}

      <div className="grid grid-cols-3 gap-6">

        {mentorGroups.map((group, index) => (

          <div
            key={index}
            className="bg-slate-900 p-6 rounded-xl border border-blue-900"
          >

            <h3 className="text-lg font-semibold mb-3 text-blue-400">
              {group.domain}
            </h3>

            {group.mentors.map((mentor: any, i: number) => (

              <p
                key={i}
                className="bg-slate-800 p-2 rounded mb-2"
              >
                {mentor.name} - {mentor.expertise}
              </p>

            ))}

          </div>

        ))}

      </div>

    </div>

  );

}