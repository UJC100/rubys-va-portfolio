const testimonials = [
  "Amazing work!",
  "Very professional and clean design.",
  "Highly recommended!",
]
export default function Testimonials() {
  return (
    <section className="bg-gray-50 px-6 py-24">
      {" "}
      <div className="mx-auto max-w-4xl">
        {" "}
        <h2 className="text-3xl font-semibold">Testimonials</h2>{" "}
        <div className="mt-8 space-y-4">
          {" "}
          {testimonials.map((t) => (
            <p key={t} className="rounded-xl bg-white p-4 shadow">
              {" "}
              {t}{" "}
            </p>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  )
}
