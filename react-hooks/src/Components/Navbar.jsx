import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <div>
      <button onClick={() => navigate("/home")}>Home</button>
      <button onClick={cerrarSesion}>Cerrar sesión</button>
    </div>
  );
}

export default Navbar;