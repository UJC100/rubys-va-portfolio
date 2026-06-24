import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24 flex ">
      {" "}
     <div className="border border-red-500"> <h2 className="text-3xl font-semibold">About</h2>{" "}
      <p className="mt-4 leading-relaxed text-gray-600">
        {" "}
        A clean portfolio designed to showcase skills, projects and personality
        in a modern way.{" "}
      </p>{" "}</div>
     <div className="border border-green-500">
      {/* <Image src={'images/WhatsApp Image 2026-06-23 at 13.42.30.jpeg'}/> */}
     </div>
    </section>
  )
}
