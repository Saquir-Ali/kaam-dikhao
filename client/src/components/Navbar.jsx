import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-blue-100 shadow">
      <h1 className="text-xl font-bold text-blue-600">Kaam Dikhao</h1>
      <div className="space-x-4">
        <Link to="/" className="text-blue-500 hover:underline">
          Home
        </Link>
        <Link to="/about" className="text-blue-500 hover:underline">
          About
        </Link>
      </div>
    </nav>
  );
}
