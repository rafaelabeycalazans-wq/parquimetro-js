
class Parquimetro {

    constructor(valor) {
        this.valor = Math.round(valor * 100);
    }

    calcular() {

        if (this.valor < 100) {
            return "Valor insuficiente";
        }

        let tempo;
        let tarifa;

        if (this.valor >= 300) {
            tempo = 120;
            tarifa = 300;
        } else if (this.valor >= 175) {
            tempo = 60;
            tarifa = 175;
        } else {
            tempo = 30;
            tarifa = 100;
        }

        const troco = (this.valor - tarifa) / 100;

        return `
            Tempo: ${tempo} minutos <br>
            Troco: R$ ${troco.toFixed(2).replace(".", ",")}
        `;
    }
}

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const valor = Number(
        document.getElementById("valor").value
    );

    const parquimetro = new Parquimetro(valor);

    document.getElementById("resultado").innerHTML =
        parquimetro.calcular();
});
