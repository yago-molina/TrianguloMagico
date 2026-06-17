const botaoMenu = document.getElementById('botaoMenu');
const menu = document.getElementById('menu');
const btnPesquisar = document.getElementById('btnPesquisar');
const pesquisa = document.getElementById('pesquisa');
const resultadoPesquisa = document.getElementById('resultadoPesquisa');
const formFeedback = document.getElementById('formFeedback');
const mensagemFeedback = document.getElementById("mensagemFeedback");

botaoMenu.addEventListener('click', () => {
  menu.classList.toggle('ativo');
});

btnPesquisar.addEventListener('click', () => {
  const termo = pesquisa.value.trim().toLowerCase();

  if (termo === '') {
    resultadoPesquisa.textContent = 'Digite algo para pesquisar';
    return;
  }

   if (termo.includes('lado') || termo.includes('equilátero') || termo.includes('isosceles') || termo.includes('isósceles') || termo.includes('escaleno')) {
    resultadoPesquisa.textContent = 'Resultado encontrado: veja a seção Classificação por Lados.';
    document.getElementById('lados').scrollIntoView();
  } else if (termo.includes('ângulo') || termo.includes('angulo') || termo.includes('reto') || termo.includes('acutângulo') || termo.includes('obtusângulo')) {
    resultadoPesquisa.textContent = 'Resultado encontrado: veja a seção Classificação por Ângulos.';
    document.getElementById('angulos').scrollIntoView();
  } else if (termo.includes('área') || termo.includes('area') || termo.includes('perímetro') || termo.includes('perimetro') || termo.includes('fórmula') || termo.includes('formula')) {
    resultadoPesquisa.textContent = 'Resultado encontrado: veja a seção Fórmulas Básicas.';
    document.getElementById('formulas').scrollIntoView();
  } else {
    resultadoPesquisa.textContent = 'Nenhum resultado exato encontrado. Tente pesquisar por: lados, ângulos, área ou perímetro.';
  }
});

formFeedback.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();

  mensagemFeedback.textContent = `Obrigado pelo seu feedback ${nome}!`;
  formFeedback.reset();
});