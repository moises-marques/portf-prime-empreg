                                //   EFEITO PRA SUMIR E APARECER O HEADER

// let ultimoScroll = window.scrollY;
//   const header = document.querySelector('.header');

//   window.addEventListener('scroll', () => {
//     const scrollAtual = window.scrollY;

//     if (scrollAtual > ultimoScroll && scrollAtual > 100) {
//       // descendo → some
//       header.style.transform = 'translateY(-100%)';
//     } else {
//       // subindo → aparece
//       header.style.transform = 'translateY(0)';
//     }

//     ultimoScroll = scrollAtual;
//   });

                //  Skill Bars Progress Bars Nível de Habilidade Animado

const skills = document.querySelectorAll('.skill-level');

  function animarSkills() {
    skills.forEach(skill => {
      const nivel = skill.getAttribute('data-level');
      skill.style.width = nivel;
    });
  }

  // Ativa ao carregar a página
  window.addEventListener('load', animarSkills);

                            
