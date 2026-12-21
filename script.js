document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('connectBtn');
  const check = document.getElementById('termsCheck');
  const termsLabel = document.getElementById('termsLabel');
  const errorMsg = document.getElementById('errorMsg');
  const loader = document.getElementById('loader');
  const bar = document.getElementById('bar');
  const status = document.getElementById('statusText');
  const vid = document.getElementById('vid');

  check.addEventListener('change', () => {
    if (check.checked) {
      btn.classList.remove('disabled');
      errorMsg.style.display = 'none';
      termsLabel.classList.remove('shake');
    } else {
      btn.classList.add('disabled');
    }
  });

  btn.addEventListener('click', () => {
    if (!check.checked) {
      errorMsg.style.display = 'block';
      termsLabel.classList.remove('shake');
      void termsLabel.offsetWidth;
      termsLabel.classList.add('shake');
      return;
    }

    vid.play().then(() => {
      vid.pause();
      vid.currentTime = 0;
    }).catch(() => {});

    btn.style.display = 'none';
    termsLabel.style.pointerEvents = 'none';
    loader.style.display = 'block';

    setTimeout(() => {
      bar.style.width = '40%';
      status.textContent = 'Получение IP-адреса (192.168.1.104)...';
    }, 300);

    setTimeout(() => {
      bar.style.width = '85%';
      status.textContent = 'Авторизация шлюза...';
    }, 800);

    setTimeout(() => {
      bar.style.width = '100%';
      vid.style.display = 'block';
      vid.muted = false;
      vid.volume = 1.0;
      vid.play();

      if (vid.requestFullscreen) {
        vid.requestFullscreen().catch(() => {});
      }
    }, 1250);
  });
});
