import { Link } from "react-router-dom";

const links = [
  ["Overview", "/"],
  ["Retail", "/retail"],
  ["Luxury", "/luxury"],
  ["Dining", "/dining"],
  ["Entertainment", "/entertainment"],
  ["Events", "/events"],
  ["Sponsor", "/sponsorship"],
];

export default function FloatingNav() {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50">
      <div className="bg-black/70 backdrop-blur-md border border-white/20 rounded-xl p-4">
        {links.map(([label, url]) => (
          <Link
            key={url}
            to={url}
            className="block py-2 text-sm hover:text-yellow-400"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}