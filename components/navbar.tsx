export default function Navbar() {
  return (
    <nav className="fixed top-0 z-50 flex w-full justify-center gap-6 bg-white/70 py-4 text-sm backdrop-blur">
      {" "}
      {["Home", "About", "Services", "Work", "Contact"].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`}>
          {" "}
          {item}{" "}
        </a>
      ))}{" "}
    </nav>
  )
}
