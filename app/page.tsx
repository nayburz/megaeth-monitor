export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl font-bold mb-6">MegaETH TGE Chaos Monitor</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 border border-zinc-800 rounded-xl">
          Network Status
        </div>
        <div className="p-4 border border-zinc-800 rounded-xl">
          Token Status
        </div>
        <div className="p-4 border border-zinc-800 rounded-xl">
          Official Links
        </div>
      </div>
    </main>
  );
}
