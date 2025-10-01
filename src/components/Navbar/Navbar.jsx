import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Blog", path: "/blog" },
  { id: 5, name: "Contact", path: "/contact" },
];

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const links = navLinks.map((route) => (
          <Link key={route.id} route={route}></Link>
        ))
  return (
    <nav className="flex justify-between mx-10 mt-5">
      <span className="flex gap-4" onClick={()=> setOpen(!open)}>
        {
            open ? <X className="md:hidden"></X> : <Menu className="md:hidden"></Menu>
        }
        <ul className={`md:hidden text-black absolute duration-1000 
            ${open ? 'top-8' : 'top-40'}
            bg-amber-200`}>
            {links}
        </ul>
        
        <h3>My Navbar</h3>
      </span>
      <ul className="md:flex gap-8 hidden">
        {
            links
        }
      </ul>
      <button>Sign In</button>
      {/* <ul className='flex gap-8'>
                {
                    navLinks.map(route=><li>
                        <a href={route.path}>{route.name}</a>
                        </li>)
                }
            </ul> */}

      {/* <ul className='flex gap-8'>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/blog">Blog</a></li>
            </ul> */}
    </nav>
  );
};

export default Navbar;
