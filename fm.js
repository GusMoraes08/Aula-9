const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const target = normalize("Tech4FM é show!");
let vencedor = null;

console.log('Tech4FM: o primeiro que disser "Tech4FM é show!" ganha a camiseta.');
askNext();

function askNext() {
  if (vencedor) return rl.close();
  rl.question('Nome do ouvinte (enter para sair): ', (nome) => {
    if (!nome) { rl.close(); return; }
    rl.question(`${nome} — o que você diz ao atender? `, (frase) => {
      if (normalize(frase) === target) {
        vencedor = nome.trim() || 'Ouvinte sem nome';
        console.log(`\n🎉 Parabéns ${vencedor}! Você ganhou a camiseta! Frase: "${frase}"`);
        rl.close();
      } else {
        console.log(`Não vale — ${nome} disse: "${frase}". Próximo!\n`);
        askNext();
      }
    });
  });
}

rl.on('close', () => {
  if (!vencedor) console.log('\nJogo encerrado sem vencedor.');
  process.exit(0);
});

function normalize(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}