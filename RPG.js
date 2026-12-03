// 1. CLASSE BASE (Pai)
class Heroi {
  #senha;

  constructor(nome, classe, vida, ataque, ouro, senha, abates) {
    this.nome = nome;
    this.classe = classe;
    this.vida = vida;
    this.ataque = ataque;
    this.ouro = ouro;
    this.#senha = senha;
    this.abates = abates;
  }

  confereSenha(senha) {
    return this.#senha === senha;
  }

  farmar(valor) {
    this.ouro = this.ouro + valor;
  }

  comprarItem(valor) {
    if (valor <= this.ouro) {
      this.ouro = this.ouro - valor;
      console.log(this.nome + " (" + this.classe + ") comprou um item. Ouro: " + this.ouro);
    } else {
      console.log(this.nome + " (" + this.classe + ") sem ouro suficiente.");
    }
  }

  mediaAbates() {
    let soma = 0;
    for (const abate of this.abates) {
      soma = soma + abate;
    }
    return soma / this.abates.length;
  }

  atacar(inimigo) {
    inimigo.vida = inimigo.vida - this.ataque;
    if (inimigo.vida < 0) {
      inimigo.vida = 0;
    }
    console.log(this.nome + " atacou " + inimigo.nome + " | Vida de " + inimigo.nome + ": " + inimigo.vida);
  }
}

// 2. CLASSES FILHAS (Herança com extends e super)
class Mago extends Heroi {
  constructor(nome, vida, ataque, ouro, senha, abates, mana) {
    super(nome, "Mago", vida, ataque, ouro, senha, abates);
    this.mana = mana;
  }

  magia(inimigo) {
    if (this.mana >= 30) {
      this.mana = this.mana - 30;
      inimigo.vida = inimigo.vida - (this.ataque + 40);
      if (inimigo.vida < 0) {
        inimigo.vida = 0;
      }
      console.log(this.nome + " (Mago) usou magia! Vida de " + inimigo.nome + ": " + inimigo.vida);
    } else {
      console.log(this.nome + " está sem mana, então deu ataque básico.");
      this.atacar(inimigo);
    }
  }
}

class Assassino extends Heroi {
  constructor(nome, vida, ataque, ouro, senha, abates) {
    super(nome, "Assassino", vida, ataque, ouro, senha, abates);
  }
}

class Atirador extends Heroi {
  constructor(nome, vida, ataque, ouro, senha, abates) {
    super(nome, "Atirador", vida, ataque, ouro, senha, abates);
  }
}

class Soldado extends Heroi {
  constructor(nome, vida, ataque, ouro, senha, abates) {
    super(nome, "Soldado", vida, ataque, ouro, senha, abates);
  }
}

class Tank extends Heroi {
  constructor(nome, vida, ataque, ouro, senha, abates, escudo) {
    super(nome, "Tank", vida, ataque, ouro, senha, abates);
    this.escudo = escudo;
  }
}

// 3. OBJETOS DO TIME (Mago, Assassino, Atirador, Soldado e Tank)
const time = [
  new Mago("Eudora", 200, 50, 500, "1234", [4, 6, 5], 90),
  new Assassino("Lancelot", 220, 65, 700, "1234", [7, 8, 6]),
  new Atirador("Layla", 190, 60, 600, "1234", [5, 7, 8]),
  new Soldado("Alucard", 260, 55, 550, "1234", [4, 5, 6]),
  new Tank("Tigreal", 380, 35, 450, "1234", [1, 2, 3], 150)
];

const lord = new Heroi("Lord", "Chefe", 1000, 40, 0, "0000", [0]);

console.log("Senha válida?", time[0].confereSenha("1234"));

// 4. LOOP FOR: farmar, comprar item e mostrar média de abates
for (const heroi of time) {
  heroi.farmar(300);
  heroi.comprarItem(700);
  console.log(heroi.nome + " (" + heroi.classe + ") - Média de abates: " + heroi.mediaAbates());
}

// 5. LOOP WHILE: cada herói luta até cair, passando para o próximo do time
let i = 0;
let rodada = 1;

while (lord.vida > 0 && i < time.length) {
  const atual = time[i];
  console.log("--- Rodada " + rodada + " (" + atual.nome + " - " + atual.classe + ") ---");

  if (atual.classe === "Mago") {
    atual.magia(lord);
  } else {
    atual.atacar(lord);
  }

  if (lord.vida > 0) {
    lord.atacar(atual);
    if (atual.vida <= 0) {
      console.log(atual.nome + " foi eliminado! Próximo herói entra.");
      i++;
    }
  }

  rodada++;
}

if (lord.vida === 0) {
  console.log("Vitória do time!");
} else {
  console.log("O Lord venceu a batalha.");
}