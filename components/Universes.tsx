import React, { useEffect, useState } from "react";
import { Universe } from "../types";

const Universes: React.FC = () => {
  const [universes, setUniverses] = useState<Universe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/universes")
      .then((res) => res.json())
      .then((data) => {
        setUniverses(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="bg-boo-dark rounded-xl p-4 card-shadow h-full max-h-[calc(100vh-80px)] overflow-y-auto scrollbar-hidden">
        <h2 className="text-xl font-bold text-boo-text mb-4">Universes</h2>
        <div className="animate-pulse space-y-3">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex justify-between items-center">
              <div className="h-6 bg-boo-gray rounded w-24" />
              <div className="h-4 bg-boo-gray rounded w-16" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-boo-dark rounded-xl p-4 card-shadow h-full max-h-[calc(100vh-80px)] overflow-y-auto scrollbar-hidden">
      <h2 className="text-xl font-bold text-boo-text mb-4">Universes</h2>
      <ul className="space-y-1">
        {universes.map((universe) => (
          <li key={universe.id}>
            <a
              href={`/universe/${universe.slug}`}
              className="flex justify-between items-center py-2 px-2 rounded-lg hover:bg-boo-gray/30 transition-colors group"
            >
              <span className="bg-boo-gray px-3 py-1 rounded-full text-sm text-boo-text group-hover:text-boo-cyan transition-colors">
                #{universe.name}
              </span>
              <span className="text-sm text-boo-text-secondary">
                {universe.soulsCount}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Universes;
