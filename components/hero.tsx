"use client"
import Image from "next/image"
import { LuCheck, LuClockArrowUp, LuLockKeyhole } from "react-icons/lu";




import { Button } from "./ui/button"

export default function Hero() {
  return (
    <section id="home" className="flex w-full bg-olive-200 p-13">
      <div className="w-1/2">
        <h6 className="pt-15 text-3xl font-light text-amber-950">
          HELLO, I&apos;M
        </h6>
        <h1 className="font-heading text-8xl font-extrabold text-emerald-900">
          Your Right Hand for Seamless
        </h1>
        <h1 className="font-heading text-8xl font-extrabold text-emerald-900">
          <span className="font-bold text-amber-950 italic">Business</span>{" "}
          Success.
        </h1>
        <p className="mt-4 text-xl">
          Helping enterpreneurs, executives, and brands stay organised, save
          time, and focus on what matters most-growing their business.
        </p>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex justify-between items-center gap-2 px-5">
             <div className="h-12 w-12 rounded-full bg-emerald-900 flex items-center justify-center">
              <LuCheck size={30} className="text-white"/>
             </div>
            <div className=" max-w-30">
              <h1 className="text-sm font-bold">Detail-Oriented</h1>
              <p className="text-xs">I get things done right the first time.</p>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2 border border-l-amber-900  px-5">
             <div className="h-12 w-12 rounded-full bg-amber-900 flex items-center justify-center">
              <LuClockArrowUp size={30} className='text-white' />
             </div>
            <div className=" max-w-35">
              <h1 className="text-sm font-bold">Reliable & Proactive</h1>
              <p className="text-xs">You can count on me to stay ahead.</p>
            </div>
          </div>
          <div className="flex justify-between items-center gap-2  px-5 border border-l-amber-900">
             <div className="h-12 w-12 rounded-full bg-emerald-900 flex items-center justify-center">
              <LuLockKeyhole size={30} className='text-white'/>
             </div>
            <div className=" max-w-30">
              <h1 className="text-sm font-bold">Confidential</h1>
              <p className="text-xs">Your information is always safe with me.</p>
            </div>
          </div>
        </div>

        <div className="mt-15 flex gap-3">
          <Button className="py-6 px-4 text-xl bg-amber-950">Let&apos;s Work Together</Button>
          <Button className="py-6 px-4 text-xl border border-amber-950 bg-accent text-amber-950">View My Work</Button>
          
        </div>
      </div>

      <div className="flex w-1/2 items-center justify-center">
        {/* 1. Parent Container */}
        <div className="relative h-200 w-130 overflow-hidden rounded-full bg-slate-100">
          {/* 2. The Next.js Image */}
          <Image
            src="/images/WhatsApp Image 2026-06-23 at 13.42.30.jpeg"
            alt="hero-image"
            fill
            className="object-cover"
            priority
          />

          {/* 3. The Overlay (Must be absolute, inset-0, and have a higher z-index if needed) */}
          <div className="pointer-events-none absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        </div>
      </div>
    </section>
  )
}
