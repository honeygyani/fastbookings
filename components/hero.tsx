export function Hero() {
  return (
    <div className="relative h-96 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url('/airplane-flying-over-beautiful-landscape-with-clou.png')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />

      <div className="relative container mx-auto px-4 h-full flex items-center justify-center text-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-[family-name:var(--font-work-sans)]">
            Your Journey Begins Here
          </h1>
          <p className="text-xl text-slate-200 mb-8 font-[family-name:var(--font-open-sans)]">
            Discover amazing destinations and book your perfect flight with our premium booking experience
          </p>
        </div>
      </div>
    </div>
  )
}
