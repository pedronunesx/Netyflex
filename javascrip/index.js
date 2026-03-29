document.addEventListener('DOMContentLoaded', function () {
  const profileLinks = document.querySelectorAll('.profile');

  profileLinks.forEach(link => {
    link.addEventListener('click', function () {
      const img = this.querySelector('figure img');
      const caption = this.querySelector('figure figcaption');
      if (!img || !caption) {
        return;
      }

      const perfilAtivo = {
        nome: caption.textContent.trim(),
        imagem: img.src
      };

      localStorage.setItem('perfilAtivo', JSON.stringify(perfilAtivo));
    });
  });
});
