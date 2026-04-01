"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function IdeaPage() {

  const router = useRouter();
  const [ideaText, setIdeaText] = useState("");

  const findMentors = () => {

    if (!ideaText.trim()) {
      alert("Please enter your startup idea");
      return;
    }

    // save idea
    localStorage.setItem("startupIdea", ideaText);

    // go to mentors page
    router.push("/mentors");
  };

  return (

    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold mb-6">
        Enter Your Startup Idea
      </h1>

      <input
        type="text"
        placeholder="Describe your startup idea..."
        value={ideaText}
        onChange={(e) => setIdeaText(e.target.value)}
        className="w-full p-3 rounded bg-slate-800 border border-blue-900 mb-4"
      />

      <button
        onClick={findMentors}
        className="bg-blue-600 px-4 py-2 rounded"
      >
        Find Mentors
      </button>

    </div>

  );

}