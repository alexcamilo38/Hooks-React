//import React from 'react'

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    localStorage.setItem("usuario", JSON.stringify(data));

    reset();
    navigate("/home");
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          type="email"
          placeholder="Correo"
          {...register("correo", {
            required: "Correo obligatorio",
            pattern: {
              value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
              message: "Correo inválido",
            },
          })}
        />
        {errors.correo && <p>{errors.correo.message}</p>}

        <input
          type="password"
          placeholder="Contraseña"
          {...register("password", {
            required: "Contraseña obligatoria",
            minLength: {
              value: 6,
              message: "Mínimo 6 caracteres",
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}

        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}

export default Login;