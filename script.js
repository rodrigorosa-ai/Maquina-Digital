// JavaScript responsável por interações do site
document.addEventListener('DOMContentLoaded', () => {
  // Menu responsivo
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  // Rotação de mensagens no hero
  const heroMessage = document.getElementById('hero-message');
  if (heroMessage) {
    const messages = [
      'Atenda seus clientes 24 horas por dia, 7 dias por semana',
      'Seja presente nas redes sociais com posts frequentes',
      'Divulgue sua marca de forma inteligente e eficiente',
      'Tenha um estúdio à sua disposição para gravação de vídeos, fotografias e podcasts'
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % messages.length;
      // fade out
      heroMessage.classList.add('fade-out');
      setTimeout(() => {
        heroMessage.textContent = messages[idx];
        heroMessage.classList.remove('fade-out');
      }, 500);
    }, 6000);
  }

  // Validação simples do formulário de contato (contato.html)
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('input[name="nome"]');
      const email = contactForm.querySelector('input[name="email"]');
      const mensagem = contactForm.querySelector('textarea[name="mensagem"]');
      const errorArea = document.getElementById('form-error');
      if (!name.value.trim() || !email.value.trim() || !mensagem.value.trim()) {
        errorArea.textContent = 'Por favor, preencha todos os campos.';
        return;
      }
      // Expressão regular simples para validar email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value)) {
        errorArea.textContent = 'Por favor, informe um email válido.';
        return;
      }
      errorArea.textContent = '';
      // Exibe mensagem de sucesso (simulação de envio)
      alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      contactForm.reset();
    });
  }
});