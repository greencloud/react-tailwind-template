import { logout } from "../../services/authService";

export default function Navbar() {
  return (
    <nav className="px-4 py-2 bg-gray-200 flex justify-between">
      <span>MyApp</span>

      <button onClick={logout}>Logout</button>
    </nav>
  );
}
