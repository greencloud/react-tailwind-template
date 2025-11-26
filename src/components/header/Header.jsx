import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="flex items-center w-100">
      <div className="w-1/2 brand">
        <Link to="/"><img src="logo.svg" alt="" width={180} height={40} /></Link>
      </div>
      <div className="w-1/2 navigation">
        <nav>
          <ul className="flex items-center justify-end space-x-6">
            <ul><Link to="/" className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Home</Link></ul>
            <ul><Link to="/about" className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">About</Link></ul>
            <ul><Link to="/products" className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Products</Link></ul>
            <ul><Link to="/contact" className="relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all hover:after:w-full">Contact</Link></ul>
          </ul>
        </nav>
      </div>
    </header>
  );
}