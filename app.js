const offerings = [
 ['sapatos','Conserto de sapatos'],['chuteiras','Reparo de chuteiras'],['bolas','Conserto de bolas'],['tenis','Reparos em tênis'],['sandalias','Conserto de sandálias'],['bolsas','Reparo de bolsas'],['cadarcos','Cadarços'],['fivelas','Fivelas'],['meias','Meias']
];
const grid = document.getElementById('grid');
for (const [image,title] of offerings) {
 const product = ['cadarcos','fivelas','meias'].includes(image);
 const card = document.createElement('article');
 card.className = 'card';
 card.dataset.category = product ? 'produtos' : 'consertos';
 const message = encodeURIComponent('Olá, Rápido Nika! Gostaria de saber sobre ' + title.toLowerCase() + '.');
 card.innerHTML = `<img loading="lazy" src="img/${image}.webp" alt="${title} na Rápido Nika"><small>${product ? 'Acessórios' : 'Oficina'}</small><h3>${title}</h3><a href="https://wa.me/5521964897555?text=${message}">${product ? 'Consultar disponibilidade' : 'Pedir orçamento'}</a>`;
 grid.append(card);
}
const filters = document.querySelectorAll('[data-filter]');
for (const button of filters) {
 button.addEventListener('click', () => {
  for (const item of filters) item.setAttribute('aria-pressed',String(item === button));
  for (const card of grid.children) card.hidden = button.dataset.filter !== 'todos' && card.dataset.category !== button.dataset.filter;
 });
}
