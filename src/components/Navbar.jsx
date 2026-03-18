import logo from "../assets/LOGO.png";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center mb-6">
      
      {/* Left side: Logo + Title */}
      <div className="flex items-center gap-3 min-w-0">
        
        {/* Logo */}
        <div className="shrink-0 rounded-xl bg-white/5 ring-1 ring-white/10 p-1">
          <img
            src={logo}
            alt="ARGO Logo"
            className="w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-lg"
          />
        </div>

        {/* Title */}
        <h1
          className="text-2xl md:text-3xl tracking-wide text-blue-400 drop-shadow-lg leading-none truncate"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          ARGO OCEAN
        </h1>
      </div>

      {/* Right side */}
      <p className="text-gray-400 text-sm">
        Real-time Intelligence Dashboard
      </p>

    </div>
  );
}