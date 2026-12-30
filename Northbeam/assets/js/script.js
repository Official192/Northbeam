(function(){
  // Flag JS so reveal animations only hide content when JS is running
  document.documentElement.classList.add('js');

  var nav = document.getElementById('nav');
  var onScroll = function(){ nav.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Mobile menu
  var burger = document.getElementById('hamburger');
  var menu = document.getElementById('mobileMenu');
  function setMenu(open){
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function(){
    setMenu(!menu.classList.contains('open'));
  });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ setMenu(false); });
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && menu.classList.contains('open')){ setMenu(false); burger.focus(); }
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth > 760 && menu.classList.contains('open')) setMenu(false);
  });

  // Pricing toggle
  var sw = document.getElementById('billingSwitch');
  function applyBilling(yearly){
    sw.setAttribute('aria-checked', yearly ? 'true' : 'false');
    document.querySelectorAll('.price .amount').forEach(function(el){
      el.textContent = '$' + (yearly ? el.dataset.yearly : el.dataset.monthly);
    });
    document.querySelectorAll('.price-note').forEach(function(el){
      el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
    });
  }
  sw.addEventListener('click', function(){
    applyBilling(sw.getAttribute('aria-checked') !== 'true');
  });
  sw.addEventListener('keydown', function(e){
    if(e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); sw.click(); }
  });

  // FAQ accordion
  var faqItems = document.querySelectorAll('.faq-item');
  function closeItem(item){
    item.classList.remove('open');
    item.querySelector('.faq-q').setAttribute('aria-expanded','false');
    item.querySelector('.faq-a').style.maxHeight = '';
  }
  faqItems.forEach(function(item){
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    btn.addEventListener('click', function(){
      var wasOpen = item.classList.contains('open');
      faqItems.forEach(closeItem);
      if(!wasOpen){
        item.classList.add('open');
        btn.setAttribute('aria-expanded','true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
  // Keep open panel sized correctly when the window resizes
  window.addEventListener('resize', function(){
    document.querySelectorAll('.faq-item.open .faq-a').forEach(function(panel){
      panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });

  // Scroll reveal
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('visible'); });
  }
})();