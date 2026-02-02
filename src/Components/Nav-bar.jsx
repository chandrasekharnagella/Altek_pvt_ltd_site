import { Link} from "react-router-dom"; 

import Contact from "./Contact";

function Navbar() {
  return (
    <nav>
{/*      
      <NavLink to="/">Home</NavLink> */}
      
      {/* Example of Link (used for basic navigation) */}
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navbar;