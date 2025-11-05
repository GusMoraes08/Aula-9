const SorteioTech4 = (() => {
  var vencedor = null;

  function normaliza(s) {
    return String(s).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ').trim();
  }

  const fraseAlvo = normaliza('Tech4FM é show');

  return {
    tentarAtender: function(nome, resposta) {
      if (vencedor) {
        return { ok: false, mensagem: `Já temos vencedor: ${vencedor}.` };
      }
      const ans = normaliza(resposta);
      if (ans.includes('alo') || ans === 'alo') {
        return { ok: false, mensagem: 'Resposta inválida: "alô" não conta.' };
      }
      if (ans === fraseAlvo) {
        vencedor = nome;
        return { ok: true, mensagem: `Parabéns ${nome}! Você foi o primeiro a dizer: "Tech4FM é show" — ganhou a camiseta!` };
      } else {
        return { ok: false, mensagem: `Resposta registrada de ${nome}: "${resposta}". Não é a frase correta.` };
      }
    },
    quemVenceu: function() { return vencedor; }
  };
})();