// Função para substituir ícones Lucide SVGs (necessário após a divisão)
lucide.createIcons();

// 1. Menu Mobile Toggle
document.getElementById('menu-button').addEventListener('click', function() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
});

// Fechar menu mobile ao clicar em um link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('mobile-menu').classList.add('hidden');
    });
});

// 2. Tabs do Calendário
document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', function() {
        // Remove estilos ativos de todos os botões e oculta conteúdos
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('border-primary', 'text-primary');
            btn.classList.add('text-gray-600');
        });
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
        });

        // Adiciona estilos ativos ao botão clicado e mostra o conteúdo
        this.classList.add('border-primary', 'text-primary');
        this.classList.remove('text-gray-600');
        
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).classList.remove('hidden');
    });
});

// 3. FAQ Toggle
document.querySelectorAll('.faq-toggle').forEach(button => {
    button.addEventListener('click', function() {
        const targetId = this.getAttribute('data-toggle');
        const content = document.getElementById(targetId);
        const icon = this.querySelector('i');

        content.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    });
});

// 4. Modal de Agendamento
const openModalBtn = document.getElementById('open-agendamento-modal');
const closeModalBtn = document.getElementById('close-agendamento-modal');
const modal = document.getElementById('agendamento-modal');

openModalBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
});

closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
});

// Fechar modal ao clicar fora
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
});