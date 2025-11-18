import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <h1>Your navigation starts here — choose any page you want!</h1>
      <ul>
        <li>
          <Link to="/">App</Link> {/* হোম পেজ */}
        </li>

        <li>
          <Link to="/meals">Meals</Link> {/* মিল লিস্ট পেজ */}
        </li>

        <li>
          <Link to="/weather">Weather</Link> {/* Weather পেজ */}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
