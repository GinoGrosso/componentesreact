import { useState } from "react";
import CaninoInfo from "./CaninoInfo";

const Caninos = [
  { id: 1, nombre: "Firulais", edad: "3 Años Humanos", sexo: "Macho", raza: "Pastor Alemán", tamaño: "Grande" },
  { id: 2, nombre: "Maya", edad: "4 Años Humanos", sexo: "Hembra", raza: "Pug", tamaño: "Chico" },
  { id: 3, nombre: "Pipo", edad: "5 Años Humanos", sexo: "Macho", raza: "Pastor", tamaño: "Mediano" },
  { id: 4, nombre: "Pacha", edad: "4 Años Humanos", sexo: "Hembra", raza: "Pastor", tamaño: "Chico" },
  { id: 5, nombre: "Tara", edad: "8 Años Humanos", sexo: "Hembra", raza: "Pitbull", tamaño: "Grande" },
];

function Veterinaria() {
  const [clientes] = useState(Caninos);

  return (
    <div>
      <h1>Clientes caninos de Veterinaria</h1>
      <ul>
        {clientes.map((canino) => (
          <li key={canino.id}>
            <CaninoInfo canino={canino} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Veterinaria;
