import Image from "next/image"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="text-5xl font-bold text-violet-400">
        NovaChat
      </h1>

      <p className="mt-4 text-slate-400">
        Connect. Chat. Stay together.
      </p>

      <button className="mt-8 rounded-lg bg-violet-600 px-6 py-3 hover:bg-violet-700">
        Get Started
      </button>
    </main>
  );
}
