function Home() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  return (
    <div>
      <h1>Bienvenido</h1>
      {usuario && <p>Correo: {usuario.correo}</p>}
    </div>
  );
}

export default Home;