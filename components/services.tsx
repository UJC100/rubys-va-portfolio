const services = ["Web Design", "Frontend Development", "Backend APIs"]
export default function Services() {
  return (
    <section id="services" className="bg-gray-50 px-6 py-24">
      {" "}
      <div className="mx-auto max-w-5xl">
        {" "}
        <h2 className="text-3xl font-semibold">Services</h2>{" "}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {" "}
          {services.map((s) => (
            <div key={s} className="rounded-xl bg-white p-6 shadow">
              {" "}
              {s}{" "}
            </div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  )
}
