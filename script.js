document.addEventListener('DOMContentLoaded', () => {
  const skills = [
    {
      title: "Figma, Photoshop",
      description: "Имею опыт проектирования интерфейсов, макетов сайтов и веб-приложений."
    },
    {
      title: "HTML, CSS, JavaScript",
      description: "Владею базовыми и продвинутыми возможностями HTML5, CSS3 и JavaScript. Опыт адаптивной вёрстки и взаимодействия с DOM."
    },
    {
      title: "React",
      description: "Опыт создания компонентов, управления состоянием с useState/useEffect, маршрутизация с React Router. Работа с REST API."
    },
    {
      title: "Django",
      description: "Разработка серверной части, работа с моделями, формами, ORM. Создание API с использованием Django REST Framework."
    },
    {
      title: "UML-диаграммы",
      description: "Построение диаграмм классов, вариантов использования и последовательностей. Использование StarUML и draw.io для проектирования архитектуры ПО."
    },
    {
      title: "SQL",
      description: "Знание языка SQL, опыт работы с БД PostgreSQL в проектах."
    },
    {
      title: "Linux (Ubuntu)",
      description: "Опыт установки и настройки Linux, работы с терминалом, написания bash-скриптов, настройки серверов и прав доступа."
    },
    {
      title: "Английский язык на уровене B2",
      description: "Владею языком на хорошем уровне - читаю и понимаю техническую документацию."
    }
  ];

  const skillsList = document.getElementById('skillsList');
  let expandedSkill = null;

  // Функция отрисовки навыков
  function renderSkills() {
    skillsList.innerHTML = '';
    skills.forEach((skill, index) => {
      const skillItem = document.createElement('div');
      skillItem.className = 'skill-item';

      const btn = document.createElement('button');
      btn.className = 'skill-title';
      btn.textContent = skill.title;
      if (expandedSkill === index) btn.classList.add('active');

      btn.addEventListener('click', () => {
        if (expandedSkill === index) {
          expandedSkill = null;
        } else {
          expandedSkill = index;
        }
        renderSkills();
      });

      skillItem.appendChild(btn);

      if (expandedSkill === index) {
        const desc = document.createElement('div');
        desc.className = 'skill-description';
        desc.textContent = skill.description;
        skillItem.appendChild(desc);
      }

      skillsList.appendChild(skillItem);
    });
  }

  renderSkills();

  // --- Модальное окно ---

  const modal = document.getElementById('modal');
  const contactBtn = document.getElementById('contactBtn');
  const modalClose = document.getElementById('modalClose');

  // Показать модальное окно
  function showModal() {
    modal.classList.remove('hidden');
    document.addEventListener('keydown', handleEsc);
  }

  // Скрыть модальное окно
  function hideModal() {
    modal.classList.add('hidden');
    document.removeEventListener('keydown', handleEsc);
  }

  // Закрыть по Escape
  function handleEsc(event) {
    if (event.key === 'Escape') {
      hideModal();
    }
  }

  contactBtn.addEventListener('click', showModal);
  modalClose.addEventListener('click', hideModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      hideModal();
    }
  });

  // --- Скролл ---

  const btnUp = document.getElementById('btnUp');
  const aboutMeLink = document.getElementById('aboutMeLink');
  const skillsLink = document.getElementById('skillsLink');

  function scrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }

  aboutMeLink.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToTop();
  });

  skillsLink.addEventListener('click', (e) => {
    e.preventDefault();
    const height = Number(e.target.dataset.scrollTo) || 0;
    window.scrollTo({ top: height, left: 0, behavior: 'smooth' });
  });

  btnUp.addEventListener('click', scrollToTop);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 960) {
      btnUp.classList.remove('hidden');
    } else {
      btnUp.classList.add('hidden');
    }
  });
});
