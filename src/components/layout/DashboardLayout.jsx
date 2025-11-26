import Navbar from "./Navbar";

export default function DashboardLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="content">{children}</div>
    </>
  );
}
