const menuIcone = document.getElementById("menu-icone");
const navMenu = document.getElementById("nav-menu");
menuIcone.addEventListener('click',()=>{
    navMenu.classList.toggle("active");
    menuIcone.classList.toggle("open");
})

// Botões "Comprar" dos cards de produtos
const botoesComprar = document.querySelectorAll(".btn-comprar");
botoesComprar.forEach((botao) => {
    botao.addEventListener("click", () => {
        const produto = botao.dataset.produto || "Produto";
        alert(`✅ ${produto} adicionado ao carrinho!`);
    });
});
