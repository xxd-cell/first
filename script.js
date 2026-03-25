// ===== 页面加载完成 =====
document.addEventListener('DOMContentLoaded', function() {
  console.log('页面加载完成');

  // 初始化所有功能
  initNavbar();
  initScrollAnimations();
  initSkillBars();
  initMouseEffects();
  initTypewriterEffect();
});

// ===== 导航栏交互 =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // 滚动时更新导航栏样式
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      navbar.style.backgroundColor = 'rgba(10, 25, 47, 0.9)';
      navbar.style.backdropFilter = 'blur(10px)';
    } else {
      navbar.style.backgroundColor = 'transparent';
      navbar.style.backdropFilter = 'none';
    }

    // 高亮当前区域链接
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // 平滑滚动
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');

      // 如果是页面内锚点链接，进行平滑滚动
      if (targetId.startsWith('#')) {
        e.preventDefault();
        if (targetId === '#') return;

        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
      // 其他链接（如portfolio.html）允许正常跳转
    });
  });
}

// ===== 滚动动画 =====
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // 如果是技能条，触发宽度动画
        if (entry.target.classList.contains('skill-card')) {
          const levelBar = entry.target.querySelector('.level-bar');
          if (levelBar) {
            // 重置宽度以便重新动画
            const width = levelBar.style.width;
            levelBar.style.width = '0';
            setTimeout(() => {
              levelBar.style.width = width;
            }, 200);
          }
        }
      }
    });
  }, observerOptions);

  // 观察需要动画的元素
  const animateElements = document.querySelectorAll(
    '.skill-card, .project-card, .contact-item, .about-content, .hero-graphic'
  );

  animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });

  // 添加CSS动画类
  const style = document.createElement('style');
  style.textContent = `
    .fade-in {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .fade-in.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .level-bar {
      transition: width 1s ease 0.3s !important;
    }
  `;
  document.head.appendChild(style);
}

// ===== 技能条动画 =====
function initSkillBars() {
  // 技能条动画已经在滚动动画中处理
  console.log('技能条动画已初始化');
}

// ===== 鼠标效果 =====
function initMouseEffects() {
  const container = document.querySelector('.container');
  const cursorGlow = document.createElement('div');
  cursorGlow.className = 'cursor-glow';
  document.body.appendChild(cursorGlow);

  // 添加CSS样式
  const style = document.createElement('style');
  style.textContent = `
    .cursor-glow {
      position: fixed;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, rgba(0, 212, 255, 0) 70%);
      pointer-events: none;
      z-index: 9999;
      mix-blend-mode: screen;
      transition: transform 0.1s ease;
    }
  `;
  document.head.appendChild(style);

  // 鼠标移动跟踪
  document.addEventListener('mousemove', function(e) {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });

  // 鼠标进入交互元素时放大光晕
  const interactiveElements = document.querySelectorAll(
    'a, button, .skill-card, .project-card, .contact-item'
  );

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', function() {
      cursorGlow.style.transform = 'scale(1.5)';
      cursorGlow.style.background = 'radial-gradient(circle, rgba(100, 255, 218, 0.4) 0%, rgba(100, 255, 218, 0) 70%)';
    });

    el.addEventListener('mouseleave', function() {
      cursorGlow.style.transform = 'scale(1)';
      cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, rgba(0, 212, 255, 0) 70%)';
    });
  });
}

// ===== 打字机效果（可选） =====
function initTypewriterEffect() {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle) return;

  // 检查是否已经有动画文本
  const animatedText = heroTitle.querySelector('.animated-text');
  if (animatedText) return;

  // 创建打字机效果元素
  const titleName = heroTitle.querySelector('.title-name');
  if (!titleName) return;

  const originalText = titleName.textContent;
  titleName.textContent = '';

  const typewriterElement = document.createElement('span');
  typewriterElement.className = 'typewriter-text';
  titleName.appendChild(typewriterElement);

  let charIndex = 0;
  const typingSpeed = 100; // 毫秒

  function typeCharacter() {
    if (charIndex < originalText.length) {
      typewriterElement.textContent += originalText.charAt(charIndex);
      charIndex++;
      setTimeout(typeCharacter, typingSpeed);
    }
  }

  // 延迟开始打字效果
  setTimeout(typeCharacter, 1000);
}

// ===== 窗口大小调整处理 =====
window.addEventListener('resize', function() {
  // 重新计算技能条宽度（如果需要）
  const skillBars = document.querySelectorAll('.level-bar');
  skillBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    if (width) {
      bar.style.width = width;
    }
  });
});

// ===== 控制台欢迎信息 =====
console.log('%c👋 欢迎来到前端开发者个人主页', 'color: #00d4ff; font-size: 18px; font-weight: bold;');
console.log('%c🔧 这是一个纯HTML/CSS/JS构建的响应式网站', 'color: #64ffda; font-size: 14px;');
console.log('%c💡 探索代码: https://github.com/zhangming-dev', 'color: #8892b0; font-size: 12px;');