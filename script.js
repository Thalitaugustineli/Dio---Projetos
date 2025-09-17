// Construindo Heroi
class Heroi {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = this.sortearTipo();
  }

  // Sortear de forma aleatório Heroi
  sortearTipo() {
    const tipos = ['guerreiro', 'mago', 'monge', 'ninja'];
    const indice = Math.floor(Math.random() * tipos.length);
    return tipos[indice];
  }

  // TIpos de Ataque 
  atacar() {
    let ataque;

    switch (this.tipo) {
      case 'mago':
        ataque = 'magia';
        break;
      case 'guerreiro':
        ataque = 'espada';
        break;
      case 'monge':
        ataque = 'artes marciais';
        break;
      case 'ninja':
        ataque = 'shuriken';
        break;
      default:
        ataque = 'um ataque misterioso';
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Criando heróis aleatórios
const heroi1 = new Heroi('Thalita', 25);
heroi1.atacar();

const heroi2 = new Heroi('Kael', 40);

heroi2.atacar();
