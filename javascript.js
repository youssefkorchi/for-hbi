(function(){
  // إنشاء الحاوية إذا لم تكن موجودة
  let stage = document.getElementById('stage');
  if(!stage){
    stage = document.createElement('div');
    stage.id = 'stage';
    stage.style.position = 'fixed';
    stage.style.left = 0;
    stage.style.top = 0;
    stage.style.width = '100%';
    stage.style.height = '100%';
    stage.style.pointerEvents = 'none';
    stage.style.overflow = 'hidden';
    document.body.appendChild(stage);
  }

  const colors = ['#ff4d6d','#ff7aa2','#ff9f7a','#ffb86b','#ff6fd3','#ffd36b'];
  const maxHearts = 60;

  function rand(min,max){
    return Math.floor(Math.random()*(max-min+1)) + min;
  }

  function createHeart(x=null,y=null){
    const heart = document.createElement('div');

    // إعداد حجم عشوائي
    const size = rand(24, 64);
    heart.style.position = 'absolute';
    heart.style.width = size + 'px';
    heart.style.height = size + 'px';
    heart.style.left = (x !== null ? x : rand(20, window.innerWidth - 20)) + 'px';
    heart.style.top = (y !== null ? y : window.innerHeight + 30) + 'px';
    heart.style.zIndex = 9999;
    heart.style.pointerEvents = 'none';
    heart.style.background = 'transparent';

    // إنشاء القلب باستخدام pseudo-elements عبر JavaScript
    const shape = document.createElement('div');
    shape.style.width = '100%';
    shape.style.height = '100%';
    shape.style.position = 'relative';
    shape.style.transform = 'rotate(45deg)';
    shape.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    shape.style.borderRadius = '10px 10px 0 0';
    
    const before = document.createElement('div');
    const after = document.createElement('div');
    [before, after].forEach((el)=>{
      el.style.content = '""';
      el.style.position = 'absolute';
      el.style.width = '100%';
      el.style.height = '100%';
      el.style.backgroundColor = shape.style.backgroundColor;
      el.style.borderRadius = '50%';
    });
    before.style.top = '-50%';
    before.style.left = '0';
    after.style.top = '0';
    after.style.left = '-50%';

    shape.appendChild(before);
    shape.appendChild(after);
    heart.appendChild(shape);
    stage.appendChild(heart);

    // حركة القلب للأعلى
    const drift = (Math.random() - 0.1) * 10;
    const duration = rand(3500,6000);

    let start = null;
    function animate(timestamp){
      if(!start) start = timestamp;
      const progress = timestamp - start;
      heart.style.top = parseFloat(heart.style.top) - (progress / duration) * (window.innerHeight + 100) + 'px';
      heart.style.left = parseFloat(heart.style.left) + (drift * (progress / duration)) + 'px';
      heart.style.opacity = 1 - (progress / duration);
      if(progress < duration){
        requestAnimationFrame(animate);
      } else {
        heart.remove();
      }
    }
    requestAnimationFrame(animate);

    // الحد الأقصى للقلوب على الشاشة
    const hearts = stage.querySelectorAll('div');
    if(hearts.length > maxHearts){
      hearts[0].remove();
    }
  }

  // قلوب تلقائية كل نصف ثانية
  setInterval(() => createHeart(), 500);

  // قلوب عند النقر
  window.addEventListener('click', (e) => {
    createHeart(e.clientX, e.clientY);
  });

})();
