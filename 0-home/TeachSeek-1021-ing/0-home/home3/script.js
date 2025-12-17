// TeachSeek平台全局JavaScript

// 移动端导航菜单切换
document.addEventListener('DOMContentLoaded', function() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }
  
  // 点击导航链接后关闭移动菜单
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        navLinks.classList.remove('active');
      }
    });
  });
  
  // 滚动时导航栏样式变化
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
  
  // 初始化统计数字动画
  initCountAnimation();
  
  // 初始化模块卡片悬停效果
  initModuleCards();
});

// 统计数字动画
function initCountAnimation() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  if (statNumbers.length === 0) return;
  
  const options = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.getAttribute('data-count'));
        
        if (isNaN(countTo)) return;
        
        let count = 0;
        const duration = 2000; // 2秒内完成动画
        const interval = Math.floor(duration / countTo);
        
        const timer = setInterval(() => {
          count++;
          target.textContent = count;
          
          if (count >= countTo) {
            clearInterval(timer);
          }
        }, interval);
        
        observer.unobserve(target);
      }
    });
  }, options);
  
  statNumbers.forEach(number => {
    observer.observe(number);
  });
}

// 模块卡片悬停效果
function initModuleCards() {
  const moduleCards = document.querySelectorAll('.module-card');
  
  moduleCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.classList.add('hovered');
    });
    
    card.addEventListener('mouseleave', function() {
      this.classList.remove('hovered');
    });
  });
}

// 表单验证
function validateForm(formId) {
  const form = document.getElementById(formId);
  
  if (!form) return false;
  
  const inputs = form.querySelectorAll('input, textarea');
  let isValid = true;
  
  inputs.forEach(input => {
    if (input.hasAttribute('required') && !input.value.trim()) {
      input.classList.add('error');
      isValid = false;
    } else {
      input.classList.remove('error');
    }
    
    if (input.type === 'email' && input.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(input.value)) {
        input.classList.add('error');
        isValid = false;
      }
    }
  });
  
  return isValid;
}

// 模拟登录功能
function login(event) {
  event.preventDefault();
  
  if (!validateForm('loginForm')) {
    alert('请填写正确的登录信息');
    return;
  }
  
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  // 这里应该是实际的登录API调用
  // 模拟登录成功
  console.log('登录成功', { username, password });
  
  // 模拟重定向到用户中心
  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1000);
}

// 模拟注册功能
function register(event) {
  event.preventDefault();
  
  if (!validateForm('registerForm')) {
    alert('请填写正确的注册信息');
    return;
  }
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;
  
  // 这里应该是实际的注册API调用
  // 模拟注册成功
  console.log('注册成功', { name, email, password, role });
  
  // 模拟重定向到登录页
  setTimeout(() => {
    window.location.href = 'login.html';
  }, 1000);
}

// 页面切换动画
function pageTransition() {
  const links = document.querySelectorAll('a:not([target="_blank"])');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // 排除锚点链接和外部链接
      if (href.startsWith('#') || href.startsWith('http')) return;
      
      e.preventDefault();
      
      document.body.classList.add('page-transition');
      
      setTimeout(() => {
        window.location.href = href;
      }, 300);
    });
  });
}

// 初始化页面切换动画
document.addEventListener('DOMContentLoaded', pageTransition);

// 页面加载完成后移除过渡动画类
window.addEventListener('load', function() {
  document.body.classList.remove('page-transition');
});