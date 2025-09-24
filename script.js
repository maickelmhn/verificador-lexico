// Verificar correo institucional
function verificarCorreo() {
  const valor = document.getElementById("correo").value;

  // Ahora: 
  // - curnvirtual.edu.co → letras + 1 o 2 dígitos 
  // - curn.edu.co → vocal + letras + (punto o guion_bajo, pero NO ambos)
  const regex = /^(?:[a-z]+[0-9]{1,2}@curnvirtual\.edu\.co|[aeiou][a-z]*(?:\.[a-z]+)+@curn\.edu\.co|[aeiou][a-z]*(?:_[a-z]+)+@curn\.edu\.co)$/;

  const resultado = document.getElementById("resultadoCorreo");

  if (regex.test(valor)) {
    resultado.textContent = "✅ VÁLIDO";
    resultado.className = "resultado valido";
  } else {
    resultado.textContent = "❌ INVÁLIDO";
    resultado.className = "resultado invalido";
  }
}

// Verificar número hexadecimal (#FFF o #FFFFFF)
function verificarHex() {
  const valor = document.getElementById("hex").value;
  const regex = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
  const resultado = document.getElementById("resultadoHex");

  if (regex.test(valor)) {
    resultado.textContent = "✅ VÁLIDO";
    resultado.className = "resultado valido";
  } else {
    resultado.textContent = "❌ INVÁLIDO";
    resultado.className = "resultado invalido";
  }
}

// Verificar número decimal (0,0 a 5,0)
function verificarDecimal() {
  const valor = document.getElementById("decimal").value;
  const regex = /^(?:[0-4],[0-9]|5,0)$/;
  const resultado = document.getElementById("resultadoDecimal");

  if (regex.test(valor)) {
    resultado.textContent = "✅ VÁLIDO";
    resultado.className = "resultado valido";
  } else {
    resultado.textContent = "❌ INVÁLIDO";
    resultado.className = "resultado invalido";
  }
}
