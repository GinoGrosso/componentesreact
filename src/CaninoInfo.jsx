function CaninoInfo({ canino }) {
  return (
    <div>
      <p><strong>Nombre:</strong> {canino.nombre}</p>
      <p><strong>Edad:</strong> {canino.edad}</p>
      <p><strong>Sexo:</strong> {canino.sexo}</p>
      <p><strong>Raza:</strong> {canino.raza}</p>
      <p><strong>Tamaño:</strong> {canino.tamaño}</p>
    </div>
  );
}

export default CaninoInfo;

