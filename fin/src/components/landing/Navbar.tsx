import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-gradient-to-b from-teal-600 to-teal-800 text-white p-4 sticky top-0 z-10 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">finvice</Link>
        <div className="flex gap-4 items-center">
          <Link to="/#about" className="hover:text-blue-200">About</Link>
          <Link to="/#contact" className="hover:text-blue-200">Contact</Link>
           <SignedOut>
          <Link to="/signin" className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">Get Started</Link>
          </SignedOut>
          <SignedIn>
          <Link to="/dashboard" className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">Dashboard</Link>
          <UserButton/>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;