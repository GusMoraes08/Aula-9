(function() {
  const alvo = normalize("Tech4FM é show!");
  var vencedor = null;
  var nome = null;
  var frase = null;

  alert('Tech4FM: o primeiro que disser "Tech4FM é show!" ganha a camiseta. (Não vale dizer "alô")');

  do {
    nome = prompt("Nome do ouvinte (Cancel ou vazio para encerrar):");
    if (nome === null || String(nome).trim() === "") {
      break;
    }

    frase = prompt(`${nome} — o que você diz ao atender?`);
    if (frase === null) {
      break;
    }

    if (normalize(frase) === alvo) {
      vencedor = nome.trim() || "Ouvinte sem nome";
      alert(`🎉 Parabéns ${vencedor}! Você disse: "${frase}" — ganhou a camiseta!`);
      console.log("Vencedor:", vencedor, "| frase:", frase);
      break;
    } else {
      alert(`Não vale — ${nome} disse: "${frase}". Próximo!`);
    }

  } while (!vencedor);

  if (!vencedor) {
    console.log("Jogo encerrado sem vencedor.");
    alert("Jogo encerrado sem vencedor.");
  }

  function normalize(s) {
    return String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')    
      .replace(/[^a-z0-9\s]/g, '')        
      .replace(/\s+/g, ' ')
      .trim();
  }
})();