const readline = require("readline");

function validarEmail(email) {
  if (!email || email.trim() === "") {
    return "O e-mail é obrigatório";
  }

  const regex = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

  if (!regex.test(email)) {
    return "E-mail inválido";
  }

  return "OK";
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdo
});

function perguntarEmail() {
  rl.question("Digite seu e-mail: ", (email) => {
    const resultado = validarEmail(email);

    if (resultado === "OK") {
      console.log("E-mail válido!");
      rl.close();
    } else {
      console.log(resultado);
      perguntarEmail(); // repete até ser válido
    }
  });
}

perguntarEmail();