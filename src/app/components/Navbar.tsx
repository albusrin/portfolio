export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      
      <div className="font-bold text-gray-900">
        MyPortfolio
      </div>

     <div className="flex gap-6 text-sm text-gray-600">
    <a href="#home" className="hover:text-black transition">
        Home
    </a>
    <a href="#projects" className="hover:text-black transition">
        Projects
    </a>
    <a href="#about" className="hover:text-black transition">
        About
    </a>
    </div>

    </nav>
  );
}