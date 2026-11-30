/* =========================================================
   1) TEMA (claro / escuro) — persistência com localStorage
========================================================= */
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'escuro') {
    document.documentElement.classList.add('tema-escuro');
}

function toggleTema() {
    const html = document.documentElement;
    html.classList.toggle('tema-escuro');

    const escuro = html.classList.contains('tema-escuro');
    localStorage.setItem('tema', escuro ? 'escuro' : 'claro');

    atualizarBotaoTema();
}

function atualizarBotaoTema() {
    const botao = document.querySelector('.btn-tema');
    if (!botao) return;

    const escuro = document.documentElement.classList.contains('tema-escuro');
    botao.innerHTML = escuro
        ? '☀️ <span>Claro</span>'
        : '🌙 <span>Noturno</span>';
}

/* =========================================================
   2) MENU HAMBÚRGUER (mobile)
========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.menu-toggle');
    const links  = document.querySelector('.menu-links');

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('aberto');
            toggle.setAttribute(
                'aria-expanded',
                links.classList.contains('aberto')
            );
        });

        // Fecha o menu ao clicar em um link (útil no mobile)
        links.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                links.classList.remove('aberto');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Atualiza o botão de tema ao carregar a página
    atualizarBotaoTema();
});
