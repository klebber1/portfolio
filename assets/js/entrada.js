/* =====================================================================
   Portfólio Kleber Franzotti das Neves · decide se mostra a abertura

   Este é o ÚNICO script que roda antes de a página aparecer (sem "defer"),
   por isso é minúsculo. Ele só decide uma coisa: se a abertura (tela
   escura com ENTRAR e o portão) vai aparecer. Se sim, põe a classe
   "entrada" na tag <html>; o CSS mostra a abertura só com essa classe.

   Por que decidir aqui, e não no ihm.js: o ihm.js roda depois que a
   página já pode ter sido desenhada. Se a decisão ficasse lá, quem volta
   ao site veria o portão "piscar" por um instante.

   A abertura NÃO aparece quando:
     - o visitante já entrou nesta sessão (aba aberta; sessionStorage),
       a não ser que o endereço tenha ?abertura;
     - o sistema pede para reduzir movimento (acessibilidade);
     - não há JavaScript (aí nem este arquivo roda, e a IHM mostra o aviso).
   O conteúdo do site continua todo no mesmo HTML, embaixo da abertura,
   então os buscadores leem tudo normalmente.
   ===================================================================== */
(function () {
  'use strict';
  /* ?abertura no endereço (ex.: kleberfranzotti.com/?abertura) força a
     abertura de novo, para testar ou mostrar a alguém. */
  var forcar = /[?&]abertura\b/.test(location.search);
  if (!forcar) {
    try { if (sessionStorage.getItem('kf-entrou')) return; } catch (e) { /* sem armazenamento: mostra a abertura */ }
  }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('entrada');
})();
