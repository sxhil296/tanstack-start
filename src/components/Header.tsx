import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="w-full z-40 sticky border-b top-0 bg-white shadow-sm">
      <div className="w-full p-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-xl font-semibold text-gray-800 hover:text-gray-600"
        >
          TanStack Start
        </Link>
        <div className="flex justify-end items-center gap-3">
          <Link to="/about">About</Link>
        </div>
      </div>
    </header>
  );
}
