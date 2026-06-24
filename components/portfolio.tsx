const projects = ["Project One", "Project Two", "Project Three"]
export default function Portfolio() {
  return (
    <section id="work" className="mx-auto max-w-5xl px-6 py-24">
      {" "}
      <h2 className="text-3xl font-semibold">Portfolio</h2>{" "}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {" "}
        {projects.map((p) => (
          <div
            key={p}
            className="flex h-40 items-center justify-center rounded-xl bg-gray-200"
          >
            {" "}
            {p}{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </section>
  )
}
