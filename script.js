let numero = Number(prompt("Ingresa un número para calcular su factorial:"));

if (isNaN(numero) || numero < 0) {
    document.getElementById("resultado").innerText =
        "¡Hola! Ingresa un número mayor o igual a 0, por favor.";
} else {
    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    document.getElementById("resultado").innerText =
        `El factorial de ${numero} es ${factorial}`;
}
