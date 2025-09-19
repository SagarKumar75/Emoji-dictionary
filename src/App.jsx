import emoji from "./Data/emoji.json";
import { Card } from "./components/Card.jsx";
import { useState, useEffect } from "react";
export const App = () => {
  const [search, setSearch] = useState("");

  useEffect(() => {});

  return (
    <div>
      <h1 className="flex justify-center items-center text-3xl font-bold text-gray-800">
        Emoji Dictionary
      </h1>
      <div className="flex justify-center items-center text-xl p-6">
        <input
          type="search"
          placeholder="Search Emoji"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 p-6">
        {emoji
          .filter((emoji) =>
            emoji.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <li className="list-none">
              <Card item={item} />
            </li>
          ))}
      </div>
    </div>
  );
};
