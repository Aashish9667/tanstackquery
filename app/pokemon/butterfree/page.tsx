"use client";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";

interface PokemonData {
  name: string;
  sprites: { front_default: string };
  stats: { base_stat: number; stat: { name: string } }[];
}

const imageBlock = (data: PokemonData) => (
  <div className="shrink-0">
    <Image
      src={data.sprites.front_default}
      alt={data.name}
      width={150}
      height={150}
      unoptimized
      className="border rounded-xl bg-white"
    />
  </div>
);

const textBlock = (data: PokemonData) => (
  <div className="flex-1 text-gray-750">
    <h3 className="text-2xl font-bold mb-2 text-left">
      {data.name.toUpperCase()}
    </h3>

    <p className="mb-4 text-left">
      <strong>Butterfree </strong>is a small, turquoise amphibian Pokémon with red eyes and a green bulb on its back. It is known as the first Pokémon in the National Pokédex and is a dual-type Grass/Poison Pokémon. Bulbasaur evolves into Ivysaur and then into Venusaur, and it uses the nutrients from the seed on its back to grow. Bulbasaur is notable for its ability to power up Grass-type moves when its HP is low. 
    </p>

    <ul className="flex gap-3 flex-wrap justify-start text-gray-800">
      {data.stats.map((s) => (
        <li
          key={s.stat.name}
          className="bg-[#792f5f] px-3 py-1 rounded-xl border border-[#792f5f]"
        >
          {s.stat.name}: {s.base_stat}
        </li>
      ))}
    </ul>
  </div>
);

export default function IvysaurCard() {
  const { data} = useQuery<PokemonData>({
    queryKey: ["ivysaur"],
    queryFn: async () => {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon/butterfree");
      return res.json();
    },
  });

  if (!data ) return <p>Loading...</p>;

  return (
    <div className="p-6 rounded-xl bg-linear-to-r from-[#792f5f] to-[#554162] shadow-xl max-w-2xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        {imageBlock(data)}  
        {textBlock(data)}
      </div>
    </div>
  );
}
