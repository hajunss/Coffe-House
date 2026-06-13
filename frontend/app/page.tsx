
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f7f1ea] p-10">
      <h1 className="text-5xl font-bold text-[#6f4e37]">
        Coffee House
      </h1>

      <p className="mt-4 text-zinc-700">
        반대신문식 토론 플랫폼
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-3">
            진행 중 토론
          </h2>

          <p>
            AI 규제는 강화되어야 한다.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-lg">
          <h2 className="text-2xl font-bold mb-3">
            인기 토론
          </h2>

          <p>
            사형제는 유지되어야 한다.
          </p>
        </div>
      </div>
    </main>
  )
}
