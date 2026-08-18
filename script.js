/**
 * WEB SAFIRA - Core Engine
 * ARQUIVO: script.js
 * 
 * Funções: Busca, scroll, interações
 */

// ============================================
// 1. SISTEMA DE BUSCA
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    
    function buscar() {
        const termo = searchInput.value.trim();
        
        if (termo.length < 2) {
            alert('Digite pelo menos 2 caracteres para buscar.');
            return;
        }
        
        const termoLower = termo.toLowerCase();
        
        // Redirecionar para a seção correta
        if (termoLower.includes('vaga') || termoLower.includes('emprego')) {
            document.getElementById('vagas').scrollIntoView({ behavior: 'smooth' });
        } else if (termoLower.includes('fofoca') || termoLower.includes('curiosidade')) {
            document.getElementById('fofocas').scrollIntoView({ behavior: 'smooth' });
        } else if (termoLower.includes('noticia') || termoLower.includes('notícia')) {
            document.querySelector('.noticias-section').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('🔍 Buscando por: "' + termo + '"\n(Em breve, mais resultados!)');
        }
    }
    
    // Eventos
    searchButton.addEventListener('click', buscar);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') buscar();
    });
});

// ============================================
// 2. ANIMAÇÃO DE ENTRADA (Efeito Visual)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});

// ============================================
// 3. CONSOLE (Para você saber que carregou)
// ============================================
console.log('💎 Web Safira carregado com sucesso!');
console.log('📱 Versão 1.0 - Design System aplicado');