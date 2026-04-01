"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Ideas", path: "/ideas" },
  { name: "Mentors", path: "/mentors" },
  { name: "Investors", path: "/investors" },
  { name: "Incubation", path: "/incubation" },
  { name: "Analytics", path: "/analytics" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-60 bg-slate-950 border-r border-blue-900/30 p-6">

      <h1 className="text-xl font-bold mb-8 text-white">
        Idea Startup
      </h1>

      <ul className="space-y-2">
        {menu.map((item) => (
          <Link key={item.path} href={item.path}>
            <li
              className={`p-3 rounded-lg cursor-pointer transition
                ${
                  pathname === item.path
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                    : "text-gray-400 hover:bg-blue-900/20 hover:text-blue-400"
                }`}
            >
              {item.name}
            </li>
          </Link>
        ))}
      </ul>

    </div>
  );
}