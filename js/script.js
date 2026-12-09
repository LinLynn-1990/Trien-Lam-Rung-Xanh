// Tọa độ chuẩn 6 vị trí: 4 cụm gắn vào khu rừng, 2 cụm gắn thẳng vào group lady
const fireflyContainer = document.getElementById('fireflyContainer');
const charContainerForFirefly = document.getElementById('charContainer');

if (fireflyContainer && charContainerForFirefly) {
  // 4 cụm nằm trên nền khu rừng
  // Tọa độ quy đổi chuẩn theo tỷ lệ ảnh gốc 3000x2081 (tỷ lệ 1.4416) để khớp tuyệt đối khi responsive dek & mob
  const forestZones = [
    { cx: 12, cy: 33.78, spreadW: 4, spreadH: 8 }, // Số 1: Thân cây bên trái (Cây brochure)
    { cx: 3,  cy: 88.92, spreadW: 8, spreadH: 4 }  // Số 4: Cụm hoa nấm góc dưới trái
  ];
  const rightZones = [
    { cx: 70.5, cy: 55,    spreadW: 3.5, spreadH: 8 }, // Số 5: Giữa thân cây bên phải (Cay_2)
    { cx: 91,   cy: 24.86, spreadW: 4,   spreadH: 5 }  // Số 6: Kệ sách góc trên phải
  ];

  // Đồng bộ khung chứa đom đóm rừng khớp chính xác vùng ảnh object-fit: cover ở mọi tỷ lệ dek
  function syncForestOverlay() {
    const sceneEl = document.querySelector('.parallax-scene');
    if (!sceneEl) return;
    const W = sceneEl.clientWidth;
    const H = sceneEl.clientHeight;
    const imgRatio = 3000 / 2081;
    let renderW, renderH, offX, offY;
    if (W / H > imgRatio) {
      renderW = W;
      renderH = W / imgRatio;
      offX = 0;
      offY = (H - renderH) / 2;
    } else {
      renderH = H;
      renderW = H * imgRatio;
      offX = (W - renderW) / 2;
      offY = 0;
    }
    fireflyContainer.style.width = renderW + 'px';
    fireflyContainer.style.height = renderH + 'px';
    fireflyContainer.style.left = offX + 'px';
    fireflyContainer.style.top = offY + 'px';
    syncRightOverlay();
  }
  function syncRightOverlay() {
    const rightBox = document.getElementById('rightFireflyContainer');
    const cay2El = document.getElementById('Cay_2');
    if (!rightBox || !cay2El) return;
    const r = cay2El.getBoundingClientRect();
    if (r.height <= 0) return;
    const imgW = r.height * (1440 / 998);
    rightBox.style.left = (r.right - imgW) + 'px';
    rightBox.style.top = r.top + 'px';
    rightBox.style.width = imgW + 'px';
    rightBox.style.height = r.height + 'px';
  }
  syncForestOverlay();
  window.addEventListener('resize', syncForestOverlay);
  window.addEventListener('load', syncForestOverlay);

  // 2 cụm bám dính trực tiếp bên trong khung cô gái (#charContainer)
  const ladyZones = [
    { cx: 71.4,  cy: 65.3, spreadW: 10, spreadH: 8 }, // Số 2: Vạt áo cô gái
    { cx: 91.25, cy: 17.4, spreadW: 4,  spreadH: 4 }  // Số 3: Tâm quả cầu trên tay cô gái
  ];

  fireflyContainer.innerHTML = '';

  function createFireflyCluster(zone, parentEl, zIdx) {
    const clusterDiv = document.createElement('div');
    clusterDiv.classList.add('firefly-cluster');
    clusterDiv.style.position = 'absolute';
    clusterDiv.style.top = '0';
    clusterDiv.style.left = '0';
    clusterDiv.style.width = '100%';
    clusterDiv.style.height = '100%';
    clusterDiv.style.pointerEvents = 'none';
    clusterDiv.style.zIndex = zIdx;
    clusterDiv.style.opacity = '0';
    clusterDiv.style.transition = 'opacity 1.5s ease-in-out';

    const fireflyPerCluster = (window.innerWidth <= 900 || window.innerHeight > window.innerWidth) ? 5 : 10;
    for (let i = 0; i < fireflyPerCluster; i++) {
      const firefly = document.createElement('div');
      firefly.classList.add('firefly');

      const posX = zone.cx + (Math.random() - 0.5) * zone.spreadW;
      const posY = zone.cy + (Math.random() - 0.5) * zone.spreadH;
      firefly.style.left = posX + '%';
      firefly.style.top = posY + '%';

      firefly.style.setProperty('--duration', (Math.random() * 1.5 + 2) + 's');
      firefly.style.setProperty('--delay', (Math.random() * 2) + 's');
      firefly.style.setProperty('--dx1', (Math.random() * 30 - 15) + 'px');
      firefly.style.setProperty('--dy1', (Math.random() * -30 - 5) + 'px');
      firefly.style.setProperty('--dx2', (Math.random() * 45 - 22) + 'px');
      firefly.style.setProperty('--dy2', (Math.random() * -50 - 15) + 'px');
      firefly.style.setProperty('--dx3', (Math.random() * 60 - 30) + 'px');
      firefly.style.setProperty('--dy3', (Math.random() * -70 - 20) + 'px');

      clusterDiv.appendChild(firefly);
    }

    parentEl.appendChild(clusterDiv);
  }

  // Tạo 2 cụm cho rừng trái, 2 cụm bám chặt cây/kệ bên phải và 2 cụm gắn chặt vào cô gái
  const rightFireflyContainer = document.getElementById('rightFireflyContainer');
  if (rightFireflyContainer) rightFireflyContainer.innerHTML = '';
  forestZones.forEach(zone => createFireflyCluster(zone, fireflyContainer, 25));
  if (rightFireflyContainer) rightZones.forEach(zone => createFireflyCluster(zone, rightFireflyContainer, 25));
  ladyZones.forEach(zone => createFireflyCluster(zone, charContainerForFirefly, 18));

  // Hàm chọn ngẫu nhiên 2 đến 3 cụm sáng lên (gồm cả cụm trên rừng và trên cô gái)
  const clusters = document.querySelectorAll('.firefly-cluster');

  function randomizeClusters() {
    clusters.forEach(c => c.style.opacity = '0');
    let activeCount = Math.floor(Math.random() * 2) + 2;
    let shuffled = Array.from(clusters).sort(() => 0.5 - Math.random());

    for (let i = 0; i < activeCount; i++) {
      shuffled[i].style.opacity = '1';
    }
  }

  randomizeClusters();
  setInterval(randomizeClusters, 3500);
}

// Parallax chuyển động theo chuột cho cả nhân vật Chỉ di chuyển qua về theo trục ngang (X), cố định trục dọc (Y = 0)
const container = document.getElementById('charContainer');
const scene = document.querySelector('.parallax-scene');
const back2 = document.getElementById('Back_2');
const back1 = document.getElementById('Back_1');
const front1 = document.getElementById('Front-1');
const cay2 = document.getElementById('Cay_2');

const isMobileWalk = () => window.innerWidth <= 900 || window.innerHeight > window.innerWidth;
const canPanHorizontal = () => viewport && viewport.scrollWidth > viewport.clientWidth + 2;

function refreshPanCursor() {
  if (!viewport) return;
  viewport.classList.toggle('can-pan', canPanHorizontal());
}

// 1. Bản DEK: giữ cố định vị trí cô gái, không di chuyển theo chuột

// 2. Bản MOB: Parallax chiều sâu + Lady đi theo khi kéo sang phải (nằm sau Front-1 & Cay_2)
const viewport = document.getElementById('sceneViewport');

let walkRafId = 0;
let cachedLadyBaseLeft = 0;
let cachedLadyWidth = 0;

function cacheMobileLadyMetrics() {
  if (!container) return;
  cachedLadyBaseLeft = container.offsetLeft;
  cachedLadyWidth = container.offsetWidth;
}

function updateMobileWalk() {
  walkRafId = 0;
  if (!isMobileWalk() || !viewport) return;
  if (!cachedLadyWidth) cacheMobileLadyMetrics();

  const scrollX = viewport.scrollLeft;
  const maxScroll = viewport.scrollWidth - viewport.clientWidth;
  if (maxScroll <= 0) return;

  const ratio = scrollX / maxScroll;
  const progress = ratio - 0.5;

  if (back2) back2.style.transform = `translate3d(${progress * 40}px, 0, 0)`;
  if (back1) back1.style.transform = `translate3d(${progress * 20}px, 0, 0)`;
  if (front1) front1.style.transform = `translate3d(${progress * -35}px, 0, 0)`;
  if (cay2) cay2.style.transform = `translate3d(${progress * -35}px, 0, 0)`;

  // Bản MOB: Khi kéo hết sang phải, đặt mặt và tay cầm quả cầu của cô gái vào đúng khoảng trống giữa 2 cây
  const targetViewportRight = window.innerWidth * 0.65;
  const maxLadyFollowX = Math.max(0, maxScroll + targetViewportRight - (cachedLadyBaseLeft + cachedLadyWidth));
  const ladyFollowX = ratio * maxLadyFollowX;
  container.style.transform = `translate3d(${ladyFollowX}px, 0, 0)`;
}

if (viewport) {
  viewport.addEventListener('scroll', () => {
    if (!walkRafId) {
      walkRafId = requestAnimationFrame(updateMobileWalk);
    }
  }, { passive: true });

  // Hỗ trợ nhấn-giữ-kéo bằng chuột khi test chế độ mob trên brow máy tính
  let isDragging = false, startX = 0, scrollLeftStart = 0;
  viewport.addEventListener('mousedown', (e) => {
    if (!canPanHorizontal()) return;
    isDragging = true;
    viewport.classList.add('is-dragging');
    startX = e.clientX;
    scrollLeftStart = viewport.scrollLeft;
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    viewport.scrollLeft = scrollLeftStart - (e.clientX - startX);
  });
  window.addEventListener('mouseup', () => {
    isDragging = false;
    viewport.classList.remove('is-dragging');
  });

  // Hỗ trợ cuộn con lăn chuột thành kéo ngang khi test trên brow máy tính
  viewport.addEventListener('wheel', (e) => {
    if (!canPanHorizontal()) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      viewport.scrollLeft += e.deltaY;
    }
  }, { passive: false });
}

window.addEventListener('resize', () => {
  refreshPanCursor();
  if (!isMobileWalk()) {
    if (back2) back2.style.transform = '';
    if (back1) back1.style.transform = '';
    if (front1) front1.style.transform = '';
    if (cay2) cay2.style.transform = '';
    container.style.transform = '';
  } else {
    cacheMobileLadyMetrics();
    updateMobileWalk();
  }
});

// Khi mới mở bản mob, bắt đầu từ mép trái để thấy trọn mặt cô gái + khoảng trống phía trước
window.addEventListener('load', () => {
  refreshPanCursor();
  if (isMobileWalk() && viewport) {
    cacheMobileLadyMetrics();
    viewport.scrollLeft = 0;
    updateMobileWalk();
  } else if (container) {
    container.style.transform = '';
  }
});

// Canvas hiệu ứng đá quý lấp lánh trên tay nhân vật
const canvas = document.getElementById('gemSparkleCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 931;
canvas.height = 1066;

const stars = [];
const starCount = isMobileWalk() ? 24 : 65;

function createStar() {
    return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 8 + 4,
        maxAlpha: Math.random() * 0.7 + 0.3,
        alpha: 0,
        speed: Math.random() * 0.03 + 0.01,
        growing: true,
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        color: Math.random() > 0.4 ? '#ffffff' : '#a6f0ff'
    };
}

for (let i = 0; i < starCount; i++) {
    const star = createStar();
    star.alpha = Math.random() * star.maxAlpha;
    stars.push(star);
}

function drawGemSparkle(cx, cy, spikes, outerRadius, innerRadius, alpha, color, rotation) {
    ctx.save();
    ctx.beginPath();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, outerRadius * 1.5);
    grad.addColorStop(0, color);
    grad.addColorStop(1, color === '#ffffff' ? 'rgba(255, 255, 255, 0)' : 'rgba(166, 240, 255, 0)');
    ctx.fillStyle = grad;
    ctx.globalAlpha = alpha * 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, outerRadius * 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    let step = Math.PI / spikes;
    let rot = Math.PI / 2 * 3;
    ctx.moveTo(0, -outerRadius);

    for (let i = 0; i < spikes; i++) {
        ctx.lineTo(Math.cos(rot) * outerRadius, Math.sin(rot) * outerRadius);
        rot += step;
        ctx.lineTo(Math.cos(rot) * innerRadius, Math.sin(rot) * innerRadius);
        rot += step;
    }
    ctx.lineTo(0, -outerRadius);
    ctx.closePath();
    
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = alpha;
    ctx.fill();
    ctx.restore();
}

function animateGemSparkles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        if (star.growing) {
            star.alpha += star.speed;
            if (star.alpha >= star.maxAlpha) star.growing = false;
        } else {
            star.alpha -= star.speed;
            if (star.alpha <= 0) {
                Object.assign(star, createStar());
            }
        }
        star.rotation += star.rotSpeed;
        drawGemSparkle(star.x, star.y, 4, star.size, star.size * 0.15, star.alpha, star.color, star.rotation);
    });
    requestAnimationFrame(animateGemSparkles);
}
animateGemSparkles();

// Xử lý sự kiện hover cho các vùng (1, 2, 3, 4 và quả cầu)
   const hotspots = document.querySelectorAll('.hotspot');
hotspots.forEach(zone => {
  const targetId = zone.getAttribute('data-target');
  const isHidden = zone.getAttribute('data-is-hidden') === 'true';
  const targetLayer = document.getElementById(targetId);

  zone.addEventListener('mouseenter', () => {
    if (!targetLayer) return;
    if (isHidden) targetLayer.classList.add('active');
    targetLayer.classList.add('dodge-glow');
    if (targetId === 'global') {
      targetLayer.classList.add('active-glow');
    }
  });

  zone.addEventListener('mouseleave', () => {
    if (!targetLayer) return;
    if (isHidden) targetLayer.classList.remove('active');
    targetLayer.classList.remove('dodge-glow');
    if (targetId === 'global') {
      targetLayer.classList.remove('active-glow');
    }
  });
});
// --- HIỆU ỨNG CHỮ THƠ + ĐOM ĐÓM SAU CHỮ "MẬT." ---
(function initForestQuote() {
  const quoteEl = document.getElementById('forestQuote');
  const quoteFirefly = document.getElementById('quoteFirefly');
  if (!quoteEl) return;

  const spans = quoteEl.querySelectorAll('[data-text]');
  const allChars = [];

  spans.forEach(span => {
    const text = span.getAttribute('data-text');
    span.textContent = '';
    for (const ch of text) {
      const cSpan = document.createElement('span');
      cSpan.className = 'q-char';
      cSpan.innerHTML = ch === ' ' ? '&nbsp;' : ch;
      span.appendChild(cSpan);
      allChars.push(cSpan);
    }
  });

  // Tạo 4 hạt đom đóm nhỏ lấp lánh ngay sau chữ "mật."
  if (quoteFirefly) {
    for (let i = 0; i < 6; i++) {
      const ff = document.createElement('div');
      ff.className = 'firefly';
      ff.style.left = (25 + Math.random() * 50) + '%';
      ff.style.top = (20 + Math.random() * 60) + '%';
      ff.style.setProperty('--duration', (1.8 + Math.random() * 1.4) + 's');
      ff.style.setProperty('--delay', (Math.random() * 1.5) + 's');
      ff.style.setProperty('--dx1', (Math.random() * 0.85 - 0.42) + 'vw');
      ff.style.setProperty('--dy1', (Math.random() * -0.75 - 0.2) + 'vw');
      ff.style.setProperty('--dx2', (Math.random() * 24 - 12) + 'px');
      ff.style.setProperty('--dy2', (Math.random() * -22 - 8) + 'px');
      ff.style.setProperty('--dx3', (Math.random() * 30 - 15) + 'px');
      ff.style.setProperty('--dy3', (Math.random() * -30 - 10) + 'px');
      quoteFirefly.appendChild(ff);
    }
  }

  function runCycle() {
    // Reset trạng thái ẩn ban đầu
    allChars.forEach(c => {
      c.classList.remove('show', 'fade-out');
    });
    if (quoteFirefly) quoteFirefly.classList.remove('show');

    // 1. Hiện từng chữ mượt mà
    const appearStep = 95; // ms giữa mỗi chữ khi hiện (chậm lại 40%)
    allChars.forEach((c, idx) => {
      setTimeout(() => {
        c.classList.add('show');
      }, idx * appearStep);
    });

    const totalAppearTime = allChars.length * appearStep + 900;

    // Hiện đom đóm ngay khi chữ "đom đóm" xuất hiện
    setTimeout(() => {
      if (quoteFirefly) quoteFirefly.classList.add('show');
    }, 14 * appearStep);

    // 2. Giữ đủ 2 câu trong 10 giây (10.000 ms), rồi mới bắt đầu biến mất từng chữ chậm
    const startFadeOutAt = totalAppearTime + 10000;
    const fadeStep = 220; // ms giữa mỗi chữ khi biến mất (chậm lại 40%)

    allChars.forEach((c, idx) => {
      setTimeout(() => {
        c.classList.remove('show');
        c.classList.add('fade-out');
      }, startFadeOutAt + idx * fadeStep);
    });

    const totalDisappearDoneAt = startFadeOutAt + allChars.length * fadeStep + 1700;

    // Tắt nhẹ đom đóm sau chữ "mật." khi câu biến mất hết
    setTimeout(() => {
      if (quoteFirefly) quoteFirefly.classList.remove('show');
    }, totalDisappearDoneAt - 800);

    // 3. Đợi 15 giây sau khi biến mất hoàn toàn rồi loop lại
    setTimeout(runCycle, totalDisappearDoneAt + 2000);
  }

  runCycle();
})();


// --- HỆ THỐNG POP-UP TRIỂN LÃM & SÂN KHẤU NHẠC (6 VÙNG) ---
(function initForestGallery() {
  const PROFILE_URL = 'https://linlynn-1990.github.io/LinLynn-portfolio/';
  const BLOG_BASE = 'https://linlynn-1990-gallery.blogspot.com';

  const CATEGORIES = {
    digital: {
      title: 'Digital Painting',
      subtitle: 'Tranh minh họa kỹ thuật số',
      label: '[Digital painting]',
      url: BLOG_BASE + '/search/label/%5BDigital%20painting%5D',
      items: [
        {
          title: '[Digital painting] 16',
          img: 'images/gallery-digital-16.jpg',
          link: BLOG_BASE + '/2024/10/digital-painting-16.html'
        },
        {
          title: '[Digital painting] 05 (1)',
          img: 'images/IMG_0593.jpg',
          link: BLOG_BASE + '/search/label/%5BDigital%20painting%5D',
          isLocal: true,
          afterTitle: '05'
        },
        {
          title: '[Digital painting] 05 (2)',
          img: 'images/IMG_0127.jpg',
          link: BLOG_BASE + '/search/label/%5BDigital%20painting%5D',
          isLocal: true,
          afterTitle: '05'
        }
      ]
    },
    watercolor: {
      title: 'Watercolor Painting',
      subtitle: 'Tranh màu nước',
      label: '[Watercolor painting]',
      url: BLOG_BASE + '/search/label/%5BWatercolor%20painting%5D',
      items: []
    },
    vector: {
      title: 'Vector Painting',
      subtitle: 'Nghệ thuật Vector',
      label: '[Vector painting]',
      url: BLOG_BASE + '/search/label/%5BVector%20painting%5D',
      items: [
        {
          title: 'Ngâm',
          img: 'images/Ngam_V2.png',
          link: BLOG_BASE + '/search/label/%5BVector%20painting%5D',
          isLocal: true
        },
        {
          title: '[Vector painting] 14',
          img: 'images/gallery-vector-14.png',
          link: BLOG_BASE + '/2025/12/vector-painting-14.html'
        },
        {
          title: '[Vector painting] 13',
          img: 'images/gallery-vector-13.png',
          link: BLOG_BASE + '/2025/11/vector-painting-13.html'
        },
        {
          title: '[Vector painting] 03',
          img: 'images/gallery-vector-03.png',
          link: BLOG_BASE + '/2024/10/digital-painting-19.html'
        }
      ]
    },
    sketch: {
      title: 'Sketch',
      subtitle: 'Phác thảo & ký họa',
      label: '[Sketch]',
      url: BLOG_BASE + '/search/label/%5BSketch%5D',
      items: []
    }
  };

  // Danh sách Video nhạc YouTube
  const MUSIC_TRACKS = [
    { title: 'Bé Cún Ngoan', desc: 'Tuổi Thơ Diệu Kỳ • Remix', youtubeId: 'h3iwMaD6hbY' },
    { title: 'Sắc Thu Dịu Dàng', desc: 'Khám Phá Tuổi Teen Vui Tươi • Lofi/Chillout', youtubeId: 'imppBH6oxV0' },
    { title: 'Mùa Hạ Xanh Tươi', desc: 'Tuổi Thơ Diệu Kỳ • EDM', youtubeId: '1LC2iddbDkc' },
    { title: 'Thỏ Con Đáng Yêu', desc: 'Tuổi Thơ Diệu Kỳ • Remake', youtubeId: 'LTHf8uIsg5M' }
  ];

  const tooltip = document.getElementById('zoneTooltip');
  const tooltipTitle = document.getElementById('zoneTooltipTitle');
  const tooltipSub = document.getElementById('zoneTooltipSub');
  const backdrop = document.getElementById('forestModalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const dockHint = document.getElementById('dockHint');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const navBtn = document.getElementById('forestNavBtn');
  const navMenu = document.getElementById('forestNavMenu');

  const spotlightBackdrop = document.getElementById('spotlightBackdrop');
  const spotlightImg = document.getElementById('spotlightImg');
  const spotlightTitle = document.getElementById('spotlightTitle');
  
  const spotlightPrev = document.getElementById('spotlightPrev');
  const spotlightNext = document.getElementById('spotlightNext');
  const spotlightClose = document.getElementById('spotlightClose');

  let currentItems = [];
  let currentIndex = 0;
  let activeTrackIdx = 0;
  let activeVisionTab = 'vision';
  let isVisionCollapsed = false;
  let hasVisitedMusic = false;
  let hasStartedMusic = false;
  let isMusicPlaying = false;
  let loadedVideoId = '';
  let ytPlayer = null;
  let ytApiReady = false;
  let ytApiLoading = false;
  let pendingPlayTrackIdx = null;
  let isMusicStageActive = false;

  const MUSIC_DESCRIPTIONS = {
    vision: {
      title: 'My Vision – A New World of Music for Kids &amp; Teens',
      switchLabel: '⚙ Quy trình sáng tạo',
      switchTarget: 'process',
      bodyHtml: `
        <p>Tôi mong muốn xây dựng một thư viện âm nhạc mới dành cho trẻ em và thanh thiếu niên, đặc biệt là lứa tuổi từ 8–16.</p>
        <p>Tôi nhận thấy các bạn trẻ ngày nay ngày càng yêu thích những giai điệu hiện đại như EDM, với tiết tấu sôi động và bắt tai. Tuy nhiên, không phải lúc nào nội dung âm nhạc các bạn tiếp cận cũng phù hợp với độ tuổi. Nhiều bạn đang nghe những ca khúc vốn được viết cho người trưởng thành, xoay quanh tình yêu, chia tay, những mối quan hệ phức tạp, thậm chí cả bạo lực.</p>
        <p>Tôi tin rằng trẻ em và thanh thiếu niên xứng đáng có một thế giới âm nhạc riêng – nơi các bạn vẫn được thưởng thức những giai điệu hiện đại, cuốn hút, nhưng đồng thời được truyền cảm hứng từ những điều tích cực và tốt đẹp.</p>
        <p>Thông qua âm nhạc và lời ca, tôi muốn đưa các bạn đến gần hơn với thế giới rộng lớn ngoài kia: vẻ đẹp của thiên nhiên, cây cỏ, muôn loài, những điều kỳ diệu trong cuộc sống và tình yêu thương dành cho mọi sự sống.</p>
        <p>Tôi hy vọng mỗi bài hát không chỉ là một giai điệu vui tai, mà còn là một hạt mầm nhỏ gieo vào tâm hồn các bạn sự tò mò, lòng trắc ẩn, sự tử tế và tình yêu thương vạn vật.</p>
        <p class="music-vision-highlight">Bởi tôi tin rằng, âm nhạc không chỉ để lắng nghe, mà còn có thể giúp chúng ta học cách yêu thương thế giới nhiều hơn.</p>
      `
    },
    process: {
      title: 'Music Production – Creative Process',
      switchLabel: '✦ My Vision',
      switchTarget: 'vision',
      bodyHtml: `
        <p>Quy trình sáng tạo âm nhạc của tôi kết hợp giữa ý tưởng cá nhân và các công cụ AI hỗ trợ.</p>
        <div class="music-vision-step-title">1. Lyrics &amp; Storytelling – Sáng tạo lời bài hát</div>
        <p>Tôi sử dụng AI để phát triển khung sườn và bản nháp lời bài hát ban đầu. Sau đó, tôi trực tiếp biên tập, điều chỉnh và viết lại để nội dung phù hợp với thông điệp, ý tưởng cũng như cảm xúc mà tôi muốn truyền tải. Tôi mong muốn mỗi bài hát không chỉ có giai điệu hấp dẫn mà còn mang một câu chuyện và giá trị riêng.</p>
        <div class="music-vision-step-title">2. AI Music Generation – Phát triển giai điệu</div>
        <p>Tôi sử dụng Suno AI để phát triển ý tưởng âm nhạc và tạo các bản demo ban đầu, thử nghiệm nhiều phong cách, tiết tấu và màu sắc âm thanh khác nhau.</p>
        <div class="music-vision-step-title">3. Audio Editing &amp; Arrangement – Xử lý và hoàn thiện bản phối</div>
        <p>Tôi sử dụng BandLab để tách các lớp âm thanh (Stem Separation), phối ghép, chỉnh sửa và sắp xếp lại các thành phần âm nhạc. Qua đó, tôi xây dựng thêm nhiều tầng giai điệu, nhịp điệu và kết cấu âm thanh, giúp bản nhạc trở nên phong phú và sống động hơn.</p>
        <p class="music-vision-highlight">Tôi xem AI là một công cụ hỗ trợ mở rộng khả năng sáng tạo, chứ không thay thế vai trò của người sáng tạo. Ý tưởng, thông điệp, cảm xúc và những lựa chọn cuối cùng trong mỗi sản phẩm vẫn xuất phát từ định hướng cá nhân của tôi.</p>
      `
    }
  };

  function renderVisionBoxHtml() {
    const data = MUSIC_DESCRIPTIONS[activeVisionTab] || MUSIC_DESCRIPTIONS.vision;
    return `
      <div class="music-vision-header">
        <h3 class="music-vision-title">${data.title}</h3>
        <div class="music-vision-actions">
          <button type="button" class="music-vision-switch-btn" data-vision-tab="${data.switchTarget}">
            ${data.switchTarget === 'process' ? '⚙ Creative Process' : '✦ My Vision'}
          </button>
          <button type="button" class="music-vision-toggle-btn" id="visionToggleBtn" aria-expanded="${!isVisionCollapsed}">
            ${isVisionCollapsed ? 'Mở rộng ▼' : 'Thu gọn ▲'}
          </button>
        </div>
      </div>
      <div class="music-vision-body">${data.bodyHtml}</div>
    `;
  }

  function bindVisionControls() {
    const box = document.getElementById('musicVisionBox');
    const toggleBtn = document.getElementById('visionToggleBtn');
    if (!box) return;
    box.querySelectorAll('[data-vision-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeVisionTab = btn.getAttribute('data-vision-tab');
        isVisionCollapsed = false;
        box.classList.remove('collapsed');
        box.innerHTML = renderVisionBoxHtml();
        bindVisionControls();
        requestAnimationFrame(syncYtHostPosition);
      });
    });
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isVisionCollapsed = !isVisionCollapsed;
        box.classList.toggle('collapsed', isVisionCollapsed);
        toggleBtn.setAttribute('aria-expanded', String(!isVisionCollapsed));
        toggleBtn.textContent = isVisionCollapsed ? 'Mở rộng ▼' : 'Thu gọn ▲';
        requestAnimationFrame(syncYtHostPosition);
      });
    }
  }
  const loadedFeeds = {};
  const unlockedTabs = new Set();

  function unlockTab(tabKey) {
    unlockedTabs.add(tabKey);
    refreshDockTabs();
  }

  function refreshDockTabs() {
    document.querySelectorAll('.forest-tab-btn').forEach(btn => {
      const key = btn.getAttribute('data-tab');
      const name = btn.getAttribute('data-name');
      const isUnlocked = unlockedTabs.has(key);
      btn.classList.toggle('locked', !isUnlocked);
      btn.textContent = isUnlocked ? name : '🔒 ' + name;
    });
    const count = unlockedTabs.size;
    const navWrap = document.querySelector('.forest-nav-wrap');
    if (navWrap) {
      navWrap.classList.toggle('visible', count >= 5);
    }
    if (dockHint) {
      dockHint.textContent = count < 5
        ? `Đã mở khóa ${count}/5 khu vực — đóng lại để khám phá thêm nhé`
        : 'Bạn đã mở khóa toàn bộ 5 khu vực trong khu rừng!';
    }
  }
  refreshDockTabs();

  // Tooltip theo chuột trên Desktop
  function bindInteractiveZone(el) {
    if (!el) return;
    el.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 900) return;
      tooltipTitle.textContent = el.getAttribute('data-label') || '';
      tooltipSub.textContent = el.getAttribute('data-sub') || '';
      tooltip.classList.add('visible');
    });
    el.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 900) return;
      const x = Math.min(e.clientX, window.innerWidth - 230);
      const y = Math.min(e.clientY, window.innerHeight - 70);
      tooltip.style.left = x + 'px';
      tooltip.style.top = y + 'px';
    });
    el.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      // Trên mobile, ưu tiên bắt chạm vào quả cầu (#global) ngay cả khi đang nằm gần vùng cây #zone-3
      const globalEl = document.getElementById('global');
      if (isMobileWalk() && globalEl && el !== globalEl) {
        const gr = globalEl.getBoundingClientRect();
        const pad = 14;
        if (
          e.clientX >= gr.left - pad &&
          e.clientX <= gr.right + pad &&
          e.clientY >= gr.top - pad &&
          e.clientY <= gr.bottom + pad
        ) {
          openAmberConfirm();
          return;
        }
      }
      const action = el.getAttribute('data-action');
      if (action === 'gallery') {
        openGallery(el.getAttribute('data-category'));
      } else if (action === 'music') {
        openMusic();
      } else if (action === 'profile') {
        if (isMobileWalk()) {
          openAmberConfirm();
        } else {
          window.open(PROFILE_URL, '_blank', 'noopener');
        }
      }
    });
  }

  let amberConfirmEl = null;
  function openAmberConfirm() {
    if (!amberConfirmEl) {
      amberConfirmEl = document.createElement('div');
      amberConfirmEl.className = 'amber-confirm-backdrop';
      amberConfirmEl.innerHTML = `
        <div class="amber-confirm-box" role="dialog" aria-modal="true" aria-label="Xác nhận về Amber">
          <div class="amber-confirm-title">Bạn muốn về Amber?</div>
          <div class="amber-confirm-actions">
            <button type="button" class="amber-confirm-btn yes" id="amberConfirmYes">Uh!</button>
            <button type="button" class="amber-confirm-btn no" id="amberConfirmNo">Chưa</button>
          </div>
        </div>
      `;
      document.body.appendChild(amberConfirmEl);
      amberConfirmEl.querySelector('#amberConfirmYes').addEventListener('click', () => {
        amberConfirmEl.classList.remove('open');
        window.open(PROFILE_URL, '_blank', 'noopener');
      });
      amberConfirmEl.querySelector('#amberConfirmNo').addEventListener('click', () => {
        amberConfirmEl.classList.remove('open');
      });
      amberConfirmEl.addEventListener('click', (e) => {
        if (e.target === amberConfirmEl) amberConfirmEl.classList.remove('open');
      });
    }
    amberConfirmEl.classList.add('open');
  }

  document.querySelectorAll('.hotspot[data-action]').forEach(bindInteractiveZone);
  bindInteractiveZone(document.getElementById('global'));

  // Nút Khám phá nhanh
  if (navBtn && navMenu) {
    navBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
    });
    document.addEventListener('click', () => navMenu.classList.remove('open'));
    navMenu.querySelectorAll('[data-nav-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const act = btn.getAttribute('data-nav-action');
        if (act === 'gallery') openGallery(btn.getAttribute('data-nav-cat'));
        else if (act === 'music') openMusic();
      });
    });
  }

  // Tải thêm tranh từ Blogger JSONP feed khi có mạng
  function fetchBloggerFeed(catKey, onDone) {
    if (loadedFeeds[catKey]) { onDone(); return; }
    const cat = CATEGORIES[catKey];
    const cbName = 'bloggerCb_' + catKey + '_' + Date.now();
    const timer = setTimeout(() => {
      delete window[cbName];
      onDone();
    }, 3500);

    window[cbName] = function(data) {
      clearTimeout(timer);
      delete window[cbName];
      try {
        const entries = (data && data.feed && data.feed.entry) || [];
        const parsed = [];
        entries.forEach(entry => {
          const title = entry.title ? entry.title.$t : cat.title;
          const linkObj = (entry.link || []).find(l => l.rel === 'alternate');
          const link = linkObj ? linkObj.href : cat.url;
          let img = '';
          if (entry.content && entry.content.$t) {
            const m = entry.content.$t.match(/<img[^>]+src=["']([^"']+)["']/i);
            if (m) img = m[1];
          }
          if (!img && entry.media$thumbnail && entry.media$thumbnail.url) {
            img = entry.media$thumbnail.url;
          }
          if (img) {
            img = img
              .replace(/\/s\d+(-[a-z0-9-]+)*\//i, '/s1600/')
              .replace(/\/w\d+-h\d+[^/]*\//i, '/s1600/')
              .replace(/=[sw]\d+[^&"']*/i, '=s1600');
          }
          if (img) parsed.push({ title, img, link });
        });
        if (parsed.length > 0) {
          const localItems = (cat.items || []).filter(item => item.isLocal);
          const topPinned = localItems.filter(item => !item.afterTitle);
          const afterGroups = localItems.filter(item => item.afterTitle);
          const merged = [...topPinned, ...parsed];
          if (afterGroups.length > 0) {
            const targetKey = afterGroups[0].afterTitle;
            const matchIdx = merged.findIndex(item => item.title && item.title.includes(targetKey));
            if (matchIdx !== -1) {
              merged.splice(matchIdx + 1, 0, ...afterGroups);
            } else {
              merged.push(...afterGroups);
            }
          }
          cat.items = merged;
          loadedFeeds[catKey] = true;
        }
      } catch (err) {}
      onDone();
    };

    const script = document.createElement('script');
    script.src = BLOG_BASE + '/feeds/posts/default/-/' + encodeURIComponent(cat.label) + '?alt=json-in-script&max-results=30&callback=' + cbName;
    script.onerror = () => { clearTimeout(timer); delete window[cbName]; onDone(); };
    document.body.appendChild(script);
  }

  function setActiveTab(tabKey) {
    document.querySelectorAll('.forest-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabKey);
    });
  }

  function renderGalleryItems(catKey) {
    const cat = CATEGORIES[catKey];
    currentItems = cat.items;
    if (!currentItems || currentItems.length === 0) {
      modalBody.innerHTML = `
        <div class="gallery-empty-note">
          <p>Phòng tranh <strong>${cat.title}</strong> đang được đồng bộ ảnh độ nét cao. Khi mở trang bằng trình duyệt có kết nối mạng, các tác phẩm sẽ tự động hiển thị tại đây.</p>
        </div>`;
      return;
    }
    const grid = document.createElement('div');
    grid.className = 'masonry-grid';
    currentItems.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'art-card';
      card.innerHTML = `<img src="${item.img}" alt="${item.title}" loading="lazy"><div class="art-card-caption"><div class="art-card-title">${item.title}</div></div>`;
      card.addEventListener('click', () => openSpotlight(idx));
      grid.appendChild(card);
    });
    modalBody.innerHTML = '';
    modalBody.appendChild(grid);
  }

  function openGallery(catKey) {
    isMusicStageActive = false;
    syncYtHostPosition();
    const cat = CATEGORIES[catKey] || CATEGORIES.digital;
    setActiveTab(catKey);
    modalTitle.textContent = cat.title;
    modalSubtitle.textContent = cat.subtitle;
    unlockTab(catKey);
    renderGalleryItems(catKey);
    backdrop.classList.add('open');
    updateMiniMediaBar();
    fetchBloggerFeed(catKey, () => {
      if (backdrop.classList.contains('open') && modalTitle.textContent === cat.title) {
        renderGalleryItems(catKey);
      }
    });
  }

  // Tạo khung phát YouTube cố định và thanh điều khiển nhạc mini trên màn hình chính
  const ytHost = document.createElement('div');
  ytHost.id = 'ytGlobalPlayerHost';
  ytHost.className = 'yt-global-host';
  const ytInner = document.createElement('div');
  ytInner.id = 'ytGlobalPlayerInner';
  ytHost.appendChild(ytInner);
  document.body.appendChild(ytHost);

  const miniBar = document.createElement('div');
  miniBar.id = 'miniMediaBar';
  miniBar.className = 'mini-media-bar';
  miniBar.innerHTML = `
    <div class="mini-media-info">
      <span class="mini-media-icon">♪</span>
      <span class="mini-media-title" id="miniMediaTitle"></span>
    </div>
    <div class="mini-media-controls">
      <button type="button" class="mini-media-btn" id="miniPrevBtn" title="Bài trước" aria-label="Bài trước">⏮</button>
      <button type="button" class="mini-media-btn play-btn" id="miniPlayPauseBtn" title="Phát / Tạm dừng" aria-label="Phát / Tạm dừng">▶</button>
      <button type="button" class="mini-media-btn" id="miniNextBtn" title="Bài tiếp theo" aria-label="Bài tiếp theo">⏭</button>
      <button type="button" class="mini-media-btn" id="miniExpandBtn" title="Mở rộng trình phát" aria-label="Mở rộng">⤢</button>
      <button type="button" class="mini-media-btn close-btn" id="miniCloseBtn" title="Tắt nhạc" aria-label="Tắt nhạc">✕</button>
    </div>
  `;
  document.body.appendChild(miniBar);

  const miniTitleEl = document.getElementById('miniMediaTitle');
  const miniPlayPauseBtn = document.getElementById('miniPlayPauseBtn');

  function updateMiniMediaBar() {
    const track = MUSIC_TRACKS[activeTrackIdx] || MUSIC_TRACKS[0];
    if (miniTitleEl) miniTitleEl.textContent = track ? track.title : '';
    if (miniPlayPauseBtn) miniPlayPauseBtn.textContent = isMusicPlaying ? '⏸' : '▶';
    const shouldShow = hasStartedMusic && !backdrop.classList.contains('open');
    miniBar.classList.toggle('visible', shouldShow);
  }

  function sendYtCommand(func) {
    const iframe = ytHost.querySelector('iframe');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: '' }), '*');
    }
  }

  function ensureYtPlayer(videoId, autoPlay) {
    if (!videoId) return;
    if (ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
      if (loadedVideoId !== videoId) {
        loadedVideoId = videoId;
        if (autoPlay) {
          ytPlayer.loadVideoById(videoId);
        } else {
          ytPlayer.cueVideoById(videoId);
        }
      } else if (autoPlay && !isMusicPlaying && typeof ytPlayer.playVideo === 'function') {
        ytPlayer.playVideo();
      }
      return;
    }

    pendingPlayTrackIdx = autoPlay ? activeTrackIdx : null;
    if (window.YT && window.YT.Player) {
      ytApiReady = true;
      createYtPlayerInstance(videoId, autoPlay);
      return;
    }
    if (!ytApiLoading) {
      ytApiLoading = true;
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function() {
        ytApiReady = true;
        if (typeof prevReady === 'function') prevReady();
        const t = MUSIC_TRACKS[activeTrackIdx] || MUSIC_TRACKS[0];
        createYtPlayerInstance(t.youtubeId, pendingPlayTrackIdx !== null);
      };
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
  }

  function createYtPlayerInstance(videoId, autoPlay) {
    if (ytPlayer || !window.YT || !window.YT.Player) return;
    loadedVideoId = videoId;
    ytPlayer = new window.YT.Player('ytGlobalPlayerInner', {
      videoId: videoId,
      playerVars: {
        rel: 0,
        playsinline: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        onReady: () => {
          if (autoPlay && ytPlayer && typeof ytPlayer.playVideo === 'function') {
            ytPlayer.playVideo();
          }
        },
        onStateChange: (e) => {
          if (!window.YT || !window.YT.PlayerState) return;
          if (e.data === window.YT.PlayerState.PLAYING) {
            hasStartedMusic = true;
            isMusicPlaying = true;
            updateMiniMediaBar();
          } else if (e.data === window.YT.PlayerState.PAUSED) {
            isMusicPlaying = false;
            updateMiniMediaBar();
          } else if (e.data === window.YT.PlayerState.ENDED) {
            isMusicPlaying = false;
            switchMusicTrack(1);
          }
        }
      }
    });
  }

  function syncYtHostPosition() {
    if (!isMusicStageActive || !backdrop.classList.contains('open')) {
      ytHost.classList.remove('docked');
      ytHost.style.left = '-9999px';
      ytHost.style.top = '0px';
      ytHost.style.width = '200px';
      ytHost.style.height = '200px';
      ytHost.style.clipPath = '';
      return;
    }
    const box = document.getElementById('stagePlayerBox');
    if (!box) return;
    const r = box.getBoundingClientRect();
    const bodyRect = modalBody.getBoundingClientRect();
    ytHost.classList.add('docked');
    ytHost.style.left = r.left + 'px';
    ytHost.style.top = r.top + 'px';
    ytHost.style.width = r.width + 'px';
    ytHost.style.height = r.height + 'px';
    const clipTop = Math.max(0, bodyRect.top - r.top);
    const clipBottom = Math.max(0, r.bottom - bodyRect.bottom);
    ytHost.style.clipPath = (clipTop > 0 || clipBottom > 0)
      ? `inset(${clipTop}px 0 ${clipBottom}px 0 round 14px)`
      : '';
  }

  function switchMusicTrack(step) {
    activeTrackIdx = (activeTrackIdx + step + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    hasStartedMusic = true;
    const track = MUSIC_TRACKS[activeTrackIdx] || MUSIC_TRACKS[0];
    ensureYtPlayer(track.youtubeId, true);
    updateTracklistHighlight();
    updateMiniMediaBar();
  }

  function updateTracklistHighlight() {
    modalBody.querySelectorAll('.track-item').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeTrackIdx);
    });
  }

  document.getElementById('miniPrevBtn').addEventListener('click', () => switchMusicTrack(-1));
  document.getElementById('miniNextBtn').addEventListener('click', () => switchMusicTrack(1));
  document.getElementById('miniPlayPauseBtn').addEventListener('click', () => {
    if (ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
      if (isMusicPlaying) {
        ytPlayer.pauseVideo();
        isMusicPlaying = false;
      } else {
        ytPlayer.playVideo();
        isMusicPlaying = true;
      }
    } else {
      sendYtCommand(isMusicPlaying ? 'pauseVideo' : 'playVideo');
      isMusicPlaying = !isMusicPlaying;
    }
    updateMiniMediaBar();
  });
  document.getElementById('miniExpandBtn').addEventListener('click', () => {
    openMusic();
  });
  document.getElementById('miniCloseBtn').addEventListener('click', () => {
    if (ytPlayer && typeof ytPlayer.stopVideo === 'function') {
      ytPlayer.stopVideo();
    } else {
      sendYtCommand('stopVideo');
    }
    hasStartedMusic = false;
    isMusicPlaying = false;
    updateMiniMediaBar();
  });

  modalBody.addEventListener('scroll', syncYtHostPosition, { passive: true });
  window.addEventListener('resize', syncYtHostPosition);

  function renderMusicStage() {
    isMusicStageActive = true;
    const track = MUSIC_TRACKS[activeTrackIdx] || MUSIC_TRACKS[0];

    modalBody.innerHTML = `
      <div class="music-vision ${isVisionCollapsed ? 'collapsed' : ''}" id="musicVisionBox">
        ${renderVisionBoxHtml()}
      </div>
      <div class="cinema-stage">
        <div class="stage-player-box" id="stagePlayerBox"></div>
        <div class="tracklist">
          ${MUSIC_TRACKS.map((t, i) => `
            <button type="button" class="track-item ${i === activeTrackIdx ? 'active' : ''}" data-track-idx="${i}">
              <div class="track-thumb-mini">${t.youtubeId ? `<img src="https://img.youtube.com/vi/${t.youtubeId}/mqdefault.jpg" alt="${t.title}">` : '♪'}</div>
              <div class="track-row-info">
                <div class="track-num">0${i + 1}</div>
                <div>
                  <div class="track-meta-title">${t.title}</div>
                  <div class="track-meta-sub">${t.desc}</div>
                </div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>`;

    bindVisionControls();
    ensureYtPlayer(track.youtubeId, false);
    requestAnimationFrame(syncYtHostPosition);

    modalBody.querySelectorAll('.track-item').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTrackIdx = Number(btn.getAttribute('data-track-idx'));
        hasStartedMusic = true;
        const chosen = MUSIC_TRACKS[activeTrackIdx] || MUSIC_TRACKS[0];
        ensureYtPlayer(chosen.youtubeId, true);
        updateTracklistHighlight();
        updateMiniMediaBar();
      });
    });
  }

  function openMusic() {
    if (!hasVisitedMusic) {
      isVisionCollapsed = false;
      hasVisitedMusic = true;
    } else {
      isVisionCollapsed = true;
    }
    setActiveTab('music');
    modalTitle.textContent = 'YouTube Music Videos';
    modalSubtitle.textContent = 'Sân khấu âm nhạc trong rừng';
    unlockTab('music');
    backdrop.classList.add('open');
    renderMusicStage();
    updateMiniMediaBar();
  }

  // Chuyển tab ngay trong pop-up
  document.querySelectorAll('.forest-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      if (!unlockedTabs.has(tab)) {
        if (dockHint) {
          dockHint.textContent = `Hãy đóng pop-up và bấm vào điểm tương ứng trong rừng để mở khóa "${btn.getAttribute('data-name')}"!`;
        }
        return;
      }
      if (tab === 'music') openMusic();
      else openGallery(tab);
    });
  });

  function closeModal() {
    backdrop.classList.remove('open');
    syncYtHostPosition();
    updateMiniMediaBar();
  }
  modalCloseBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Spotlight Lightbox
  function openSpotlight(idx) {
    if (!currentItems.length) return;
    currentIndex = (idx + currentItems.length) % currentItems.length;
    const item = currentItems[currentIndex];
    spotlightImg.src = item.img;
    spotlightImg.alt = item.title;
    spotlightImg.title = 'Bấm vào ảnh để xem kích thước gốc';
    spotlightTitle.textContent = item.title;
            spotlightBackdrop.classList.add('open');
  }
  function closeSpotlight() {
    spotlightBackdrop.classList.remove('open');
  }
  spotlightPrev.addEventListener('click', () => openSpotlight(currentIndex - 1));
  spotlightNext.addEventListener('click', () => openSpotlight(currentIndex + 1));
  spotlightClose.addEventListener('click', closeSpotlight);
  spotlightBackdrop.addEventListener('click', (e) => {
    if (e.target === spotlightBackdrop) closeSpotlight();
  });

  // Pop-up xem ảnh gốc với thao tác phóng to / thu nhỏ linh hoạt bằng tay (pinch, kéo, double-tap)
  let originalViewerEl = null;
  function openOriginalViewer(src, alt) {
    if (!src) return;
    if (!originalViewerEl) {
      originalViewerEl = document.createElement('div');
      originalViewerEl.className = 'original-viewer-backdrop';
      originalViewerEl.innerHTML = `
        <button type="button" class="original-viewer-close" id="originalViewerClose" aria-label="Đóng ảnh gốc">&times;</button>
        <div class="original-viewer-stage" id="originalViewerStage">
          <img class="original-viewer-img" id="originalViewerImg" src="" alt="">
        </div>
      `;
      document.body.appendChild(originalViewerEl);

      const closeBtn = originalViewerEl.querySelector('#originalViewerClose');
      const stageEl = originalViewerEl.querySelector('#originalViewerStage');
      const imgEl = originalViewerEl.querySelector('#originalViewerImg');

      let vScale = 1;
      let vTx = 0;
      let vTy = 0;
      let pinchStartDist = 0;
      let pinchStartScale = 1;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragBaseTx = 0;
      let dragBaseTy = 0;
      let isTouchPanning = false;
      let isMousePanning = false;
      let lastTapTime = 0;

      function applyViewerTransform(withTransition) {
        imgEl.style.transition = withTransition ? 'transform 0.2s ease-out' : 'none';
        imgEl.style.transform = `translate3d(${vTx}px, ${vTy}px, 0) scale(${vScale})`;
      }

      function resetViewerTransform() {
        vScale = 1;
        vTx = 0;
        vTy = 0;
        applyViewerTransform(false);
      }

      originalViewerEl._resetTransform = resetViewerTransform;

      function getTouchDist(t1, t2) {
        const dx = t1.clientX - t2.clientX;
        const dy = t1.clientY - t2.clientY;
        return Math.hypot(dx, dy);
      }

      stageEl.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          e.preventDefault();
          isTouchPanning = false;
          pinchStartDist = getTouchDist(e.touches[0], e.touches[1]);
          pinchStartScale = vScale;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTapTime < 280) {
            e.preventDefault();
            if (vScale > 1.05) {
              vScale = 1;
              vTx = 0;
              vTy = 0;
            } else {
              vScale = 2.4;
              vTx = 0;
              vTy = 0;
            }
            applyViewerTransform(true);
            lastTapTime = 0;
            return;
          }
          lastTapTime = now;
          if (vScale > 1.01) {
            isTouchPanning = true;
            dragStartX = e.touches[0].clientX;
            dragStartY = e.touches[0].clientY;
            dragBaseTx = vTx;
            dragBaseTy = vTy;
          }
        }
      }, { passive: false });

      stageEl.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0) {
          e.preventDefault();
          const dist = getTouchDist(e.touches[0], e.touches[1]);
          vScale = Math.min(5, Math.max(1, pinchStartScale * (dist / pinchStartDist)));
          if (vScale <= 1.01) {
            vScale = 1;
            vTx = 0;
            vTy = 0;
          }
          applyViewerTransform(false);
        } else if (e.touches.length === 1 && isTouchPanning && vScale > 1.01) {
          e.preventDefault();
          vTx = dragBaseTx + (e.touches[0].clientX - dragStartX);
          vTy = dragBaseTy + (e.touches[0].clientY - dragStartY);
          applyViewerTransform(false);
        }
      }, { passive: false });

      stageEl.addEventListener('touchend', (e) => {
        if (e.touches.length < 2) pinchStartDist = 0;
        if (e.touches.length === 0) isTouchPanning = false;
      });

      // Hỗ trợ cuộn chuột phóng to / thu nhỏ và kéo trên desktop
      stageEl.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 1.15 : 0.87;
        vScale = Math.min(5, Math.max(1, vScale * delta));
        if (vScale <= 1.01) {
          vScale = 1;
          vTx = 0;
          vTy = 0;
        }
        applyViewerTransform(false);
      }, { passive: false });

      imgEl.addEventListener('mousedown', (e) => {
        if (vScale <= 1.01) return;
        e.preventDefault();
        isMousePanning = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragBaseTx = vTx;
        dragBaseTy = vTy;
      });
      window.addEventListener('mousemove', (e) => {
        if (!isMousePanning) return;
        vTx = dragBaseTx + (e.clientX - dragStartX);
        vTy = dragBaseTy + (e.clientY - dragStartY);
        applyViewerTransform(false);
      });
      window.addEventListener('mouseup', () => {
        isMousePanning = false;
      });

      closeBtn.addEventListener('click', () => {
        originalViewerEl.classList.remove('open');
      });
      stageEl.addEventListener('click', (e) => {
        if (e.target === stageEl && vScale <= 1.01) {
          originalViewerEl.classList.remove('open');
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && originalViewerEl && originalViewerEl.classList.contains('open')) {
          originalViewerEl.classList.remove('open');
        }
      });
    }
    const imgEl = originalViewerEl.querySelector('#originalViewerImg');
    imgEl.src = src;
    imgEl.alt = alt || '';
    if (typeof originalViewerEl._resetTransform === 'function') {
      originalViewerEl._resetTransform();
    }
    originalViewerEl.classList.add('open');
  }

  spotlightImg.addEventListener('click', (e) => {
    e.stopPropagation();
    openOriginalViewer(spotlightImg.src, spotlightImg.alt);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (spotlightBackdrop.classList.contains('open')) closeSpotlight();
      else if (backdrop.classList.contains('open')) closeModal();
    } else if (spotlightBackdrop.classList.contains('open')) {
      if (e.key === 'ArrowLeft') openSpotlight(currentIndex - 1);
      else if (e.key === 'ArrowRight') openSpotlight(currentIndex + 1);
    }
  });
})();
// Gợi ý chạm ngẫu nhiên luân phiên trên mobile (không có khoảng nghỉ trống)
(function initMobileRandomHints() {
  const hintTargets = [
    { el: document.getElementById('Cay_brochure'), cls: 'mob-hint-glow-solid' },
    { el: document.getElementById('Hoa-nam-2'), cls: 'mob-hint-glow-layer' },
    { el: document.getElementById('Cay_2'), cls: 'mob-hint-glow-layer' },
    { el: document.getElementById('ke_2'), cls: 'mob-hint-glow-layer' },
    { el: document.querySelector('.character-container .layer-ao'), cls: 'mob-hint-glow-solid' },
    { el: document.getElementById('global'), cls: 'mob-hint-glow-solid' }
  ].filter(item => item.el);

  let lastIndices = new Set();

  function pulseNextMobileHints() {
    hintTargets.forEach(item => item.el.classList.remove(item.cls));
    if (!isMobileWalk() || hintTargets.length === 0) {
      lastIndices.clear();
      return;
    }
    const pool = hintTargets.map((_, idx) => idx).filter(idx => !lastIndices.has(idx));
    const candidates = pool.length >= 2 ? pool : hintTargets.map((_, idx) => idx);
    const shuffled = candidates.sort(() => 0.5 - Math.random());
    const pickCount = Math.random() < 0.5 ? 1 : 2;
    const picked = shuffled.slice(0, pickCount);
    lastIndices = new Set(picked);
    picked.forEach(idx => {
      const target = hintTargets[idx];
      target.el.classList.add(target.cls);
    });
  }

  pulseNextMobileHints();
  setInterval(pulseNextMobileHints, 1700);
})();