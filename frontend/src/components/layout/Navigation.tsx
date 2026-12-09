import { startTransition } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const publicMenu = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/events", label: "Etkinlikler" },
];

const guestMenu = [
  { to: "/login", label: "Giriş" },
  { to: "/register", label: "Kayıt" },
];

const memberMenu = [{ to: "/admin", label: "Yönetim" }];

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const menu = [...publicMenu, ...(user ? memberMenu : guestMenu)];

  function handleLogout() {
    startTransition(() => {
      navigate("/");
      logout();
    });
  }

  return (
    <nav>
      {menu.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === "/"}>
          {item.label}
        </NavLink>
      ))}
      {user && (
        <span className="kullanici">
          <span className="kullanici-adi">{user.name}</span>
          <button type="button" className="cikis" onClick={handleLogout}>
            Çıkış
          </button>
        </span>
      )}
    </nav>
  );
}

export default Navigation;
