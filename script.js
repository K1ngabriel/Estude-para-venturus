let modoEscuro = false;

function alterarTema() {
  if (!modoEscuro) {
    document.body.style.backgroundColor = "#1e1e1e";
    document.body.style.color = "#ffffff";
    modoEscuro = true;
  } else {
    document.body.style.backgroundColor = "#f4f4f4";
    document.body.style.color = "#333333";
    modoEscuro = false;
  }
}
