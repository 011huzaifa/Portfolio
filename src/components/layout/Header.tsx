import { Link } from "react-router-dom";
import NavLinks from "../../lib/data/NavLinks";
import '../layout/header.css'
// import Button from "../ui/Button";

export default function Header() {
  return (
    <header>
      <div className="header-inner">
        <div className="flex items-center justify-center h-full">
            {/* <div className="logo pt-2.5">
          <h2>{"</HUZAIFA>"}</h2>
          </div> */}
        <nav>
          <ul className="flex items-center">
            {NavLinks.map((link) => {
              return (
                <li className="px-3 ">
                  <Link className="nav-link" to={link.link}>{link.name}</Link>
                </li>
              );
            })}
          </ul>
        {/* <div className="call-to-action">
            <Button>Get a Quote</Button>
        </div> */}
        </nav>
        </div>
      </div>
    </header>
  );
}
