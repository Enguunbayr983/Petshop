import Link from "next/link";
import { FILTERS, PETS } from "./pets";

export default async function Home({ searchParams }) {
  const { type } = await searchParams;

  const pets = type ? PETS.filter((pet) => pet.type === type) : PETS;

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 text-black">
      <h1 className="text-4xl font-bold">Pet Shop</h1>
      <div className="mt-6 flex gap-2">
        {FILTERS.map((filter) => (
          <Link
            key={filter.label}
            href={filter.type ? `/?type=${filter.type}` : "/"}
            className={`rounded-full px-4 py-2 font-semibold ${(filter.type || "") === (type || "") ? "bg-black text-white" : "bg-white text-black"}`}
          >
            {filter.label}
          </Link>
        ))}
      </div>
      <p className="mt-6 text-slate-500">{pets.length} animal</p>
      <div className="mt-2 grid grid-cols-3 gap-4">
        {pets.map((pet) => (
          <div
            key={pet.name}
            className="rounded-2xl bg-white p-6 text-center shadow"
          >
            <p className="text-5xl">{pet.emoji}</p>
            <p className="mt-2 font-semibold">{pet.name}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
