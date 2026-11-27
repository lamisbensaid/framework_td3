import styles from './Header.module.css';
import { Link, NavLink } from "react-router-dom";

function Header() {
  return (
    <>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>✈</span>
        <span>Travel <strong>Agency</strong></span>
      </div>

      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? styles.active : ""
          }
        >
          Accueil
        </NavLink>

        <NavLink
          to="/destinations"
          className={({ isActive }) =>
            isActive ? styles.active : ""
          }
        >
          Destinations
        </NavLink>

        <NavLink
          to="/apropos"
          className={({ isActive }) =>
            isActive ? styles.active : ""
          }
        >
          À propos
        </NavLink>
      </nav>

      <Link to="/reservation" className={styles.reserve}>
        ✈ Réserver maintenant
      </Link>
    </>
  );
}

/*
function Header() {
    return (
        <header className={style.header}>
            <h1>Travel Agency</h1>
            <nav className ={style.nav}>
                <a href="#">Acceuil</a>
                <a href="#">Destination</a>
                <a href="#">contacts</a>
            </nav>
        </header>
    );
}
*/

export default Header;


