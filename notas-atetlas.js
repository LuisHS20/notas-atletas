class Atleta {
  constructor(atleta, notas) {
    this.atleta = atleta;
    this.notas = notas;
  }

  obterNome() {
    return this.atleta;
  }

  obterNotas() {
    return this.notas;
  }

  notasOrdenadas() {
    return this.notas.sort((a, b) => a - b);
  }

  notasParaMedia() {
    let notasParaMedia = this.notasOrdenadas().slice(1, 4);
    return `As notas avalidas são ${notasParaMedia.join(", ")}`
}

  somaDasNotas() {
    let soma = 0;
    this.notasParaMedia().forEach(nota => {
      soma += nota;
    });
    return `A Média do ${this.obterNome} é ${this.mediaPorAtleta}`;

  }

  mediaPorAtleta() {
    let media = this.somaDasNotas() / this.notasParaMedia().length;
    return `O Atleta: ${this.obterNome}, obteve as notas ${this.notasOrdenadas.join(",")}`);

  }

}
let atleta1 = new Atleta(
  "Cesar Abascal",
  [10, 10, 7.88, 8.42, 9.34]
);

let atleta2 = new Atleta(
  "Fernando Puntel",
  [10, 10, 7, 8, 9.33]
);

let atleta3 = new Atleta(
  "Daiane Jelinsky",
  [10, 7, 8, 9.5, 9.5]
);

let atleta4 = new Atleta(
  "Bruno Castro",
  [10, 10, 10, 9, 9.5]
);
