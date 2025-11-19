"use client";
import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

interface PokemonData {
  name: string;
  sprites: { front_default: string };
  stats: { base_stat: number; stat: { name: string } }[];
}

async function fetchPokemon() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=12");
  const list: { results: { name: string; url: string }[] } = await res.json();

  const detailed = await Promise.all(
    list.results.map(async (p) => {
      const res2 = await fetch(p.url);
      return res2.json();
    })
  );

  return detailed as PokemonData[];
}

export default function App() {
  const [value, setValue] = React.useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["pokemonList"],
    queryFn: fetchPokemon,
  });

  if (isLoading) return <p>Loading…</p>;

  const filtered = data?.filter((p) =>
    p.name.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search Pokémon..."        
        className="
          w-auto p-3 mb-5 text-lg 
          border border-gray-400 rounded-md 
          outline-none focus:border-black
        "
      />

      <div
        className="
          grid gap-5
          grid-cols-1 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2
        "
      >
        {filtered?.map((p) => (
          <Link key={p.name} href={`/pokemon/${p.name}`}>
            <div
              className="
                p-4 rounded-xl text-center 
                
                bg-linear-to-r from-[#ef4444] to-[#22c55e] 
                shadow-xl transition-transform duration-200
                hover:scale-105 cursor-pointer
              "
            >
              <h3 className="text-white font-bold text-xl">
                {p.name.toUpperCase()}
              </h3>

              <Image
                src={p.sprites.front_default}
                alt={p.name}
                width={100}
                height={100}
                unoptimized
                className="
                  mx-auto drop-shadow-md 
                  transition-transform duration-300
                  hover:scale-125
                "
              />
              <ul className="list-none p-0 text-white mt-3">
                {p.stats.map((s) => (
                  <li key={s.stat.name}>
                    {s.stat.name}: {s.base_stat}
                  </li>
                ))}
              </ul>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
