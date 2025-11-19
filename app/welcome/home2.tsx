"use client";
import * as React from "react";
import { useQuery } from "@tanstack/react-query";

interface PokemonResult {
  name: string;
  url: string;
}

export default function App() {
  const [value, setValue] = React.useState("");

  const fetchPokemon = async (): Promise<PokemonResult[]> => {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    if (!res.ok) throw new Error("Failed to fetch");

    const data = await res.json();
    return data.results;
  };

  const { data, isLoading, isError } = useQuery<PokemonResult[]>({
    queryKey: ["pokemon"],
    queryFn: fetchPokemon,
  });

  if (isLoading) return <p>Loading Pokémon...</p>;
  if (isError) return <p>Error fetching data</p>;

  const filteredList =
    data?.filter((p) =>
      p.name.toLowerCase().includes(value.trim().toLowerCase())
    ) ?? [];

  return (
    <div className="grid place-items-center mt-5 mb-16">
      <div className="grid place-items-center mb-5">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search Pokemon..."
          className="px-4 py-2 rounded-lg border border-gray-300 w-[250px] text-sm outline-none"
        />
      </div>
      <ul className="list-none p-3 grid grid-cols-5 gap-3">
        {filteredList.map((p) => (
          <li
            key={p.name}
            className="p-2 bg-gray-200 rounded-md text-center capitalize"
          >
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
