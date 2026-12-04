const routeData = {
  kd: {
    key: "kd",
    side: "NHÀ TRAI",
    title: "LỄ CƯỚI NHÀ TRAI",
    ceremonyName: "LỄ THÀNH HÔN",
    date: "2027-01-17",
    dateLabel: "17 tháng 1, 2027",
    lunarDate: "(TỨC NGÀY 10 THÁNG 12 NĂM 2026 ÂM LỊCH)",
    weekday: "CHỦ NHẬT",
    time: "09:00",
    address: "Ấp Gò Me, xã Tân Điền, tỉnh Đồng Tháp",
    mapCoordinates: "10.3590228,106.7295039",
    mapLink: "https://maps.app.goo.gl/DjCTAvPCrJxttuKQ6",
    family: [
      ["Ông", "Phan Văn Ly"],
      ["Bà", "Huỳnh Thị Mỹ Hiệp"],
    ],
    placeName: "TƯ GIA NHÀ TRAI",
    overnightDate: "16/1",
    events: [
      { time: "09:00", title: "CA 1 – ĐÓN KHÁCH", detail: "Người nhà và nhà gái" },
      { time: "12:00", title: "CA 2 – ĐÓN KHÁCH", detail: "Bạn bè, đối tác gia đình" },
    ],
    timeline: [
      { time: "05:00", title: "Lễ Gia Tiên Tiệc Nhà Gái" },
      { time: "05:30", title: "Lễ Đón Dâu" },
      { time: "09:00", title: "Lễ gia tiên Tiệc Nhà Trai" },
      { time: "10:00", title: "Đón Khách" },
      { time: "11:00", title: "Nghi Thức Lễ Thành Hôn" },
      { time: "12:00", title: "Khai Tiệc & Chào Khách từng bàn" },
    ],
    photos: [4, 5, 1, 7, 8, 6, 2, 3].map((n) => `kd/images/${n}.webp`),
    heroPhoto: "kd/images/cover.webp",
  },
  dh: {
    key: "dh",
    side: "NHÀ GÁI",
    title: "LỄ CƯỚI NHÀ GÁI",
    ceremonyName: "LỄ VU QUY",
    date: "2026-12-20",
    dateLabel: "20 tháng 12, 2026",
    lunarDate: "(TỨC NGÀY 12 THÁNG 11 NĂM 2026 ÂM LỊCH)",
    weekday: "CHỦ NHẬT",
    time: "11:00",
    address: "Số 54, Nguyễn Trãi, ấp Chợ, xã Cái Nhum, tỉnh Vĩnh Long",
    mapCoordinates: "10.1746099,106.1120333",
    mapLink: "https://maps.app.goo.gl/KCuEa4MCttKMn4UV6",
    family: [
      ["Ông", "Lâm Vũ Oai"],
      ["Bà", "Trần Thị Hồng Diễm"],
    ],
    placeName: "TRUNG TÂM VĂN HÓA HUYỆN MANG THÍT",
    overnightDate: "19/12",
    events: [{ time: "11:00", title: "LỄ VU QUY", detail: "" }],
    timeline: [
      { time: "08:00", title: "Lễ Gia Tiên Tiệc Hỏi Cưới" },
      { time: "10:30", title: "Đón khách" },
      { time: "11:00", title: "Nghi Thức Lễ Thành Hôn" },
      { time: "12:00", title: "Khai Tiệc & Chào Khách từng bàn" },
    ],
    photos: [4, 5, 1, 7, 8, 6, 2, 3].map((n) => `dh/images/${n}.webp`),
    heroPhoto: "dh/images/cover.webp",
  },
};
const requestedRoute =
  window.WEDDING_ROUTE ||
  (window.location.pathname.toLowerCase().includes("/dh") ? "dh" : "kd");
const routeKey = routeData[requestedRoute] ? requestedRoute : "kd";
const wedding = routeData[routeKey];
const guestName =
  new URLSearchParams(window.location.search).get("name")?.trim().slice(0, 100) || "";
window.invitationGuest = Object.freeze({ name: guestName });
const weddingDate = new Date(`${wedding.date}T${wedding.time}:00+07:00`);
const guestbookEndpoint =
  "https://script.google.com/macros/s/AKfycbwB_8VShUzSBs-nAcr5kr4C-24Fs4N2X5e2xGXqPDun5W-Vn6_8mQKvFihYEGAMMIk/exec";
const guestbookToken = "dhdhdhdhdh";
const photoSources = wedding.photos;

const seededWishes = [
  [
    "Vợ chồng anh Dũng",
    "Mong hai bạn luôn có chuyện để kể với nhau.",
    "16:00:00 24/2/2027",
  ],
  [
    "Cậu mợ Hải Yến",
    "Chúc mừng hai gia đình. Hôm nay ai cũng vui.",
    "17:00:00 25/2/2027",
  ],
  [
    "Dì Út",
    "Yêu thương nhau nhiều nhé, và nhớ giữ gìn sức khỏe.",
    "18:00:00 26/2/2027",
  ],
  [
    "Bác Sáu Bến Tre",
    "Chúc hai bạn một khởi đầu thật đẹp.",
    "19:00:00 27/2/2027",
  ],
  [
    "Tập thể lớp 12A2",
    "Hạnh phúc là biết đủ. Chúc hai em luôn thấy đủ bên nhau.",
    "20:00:00 28/2/2027",
  ],
];

const opening = document.querySelector("#opening");
const site = document.querySelector("#site");
const heartRain = document.querySelector("#heartRain");
const openInvitation = document.querySelector("#openInvitation");
const snowBurst = document.querySelector("#snowBurst");
const musicToggle = document.querySelector("#musicToggle");
const autoScrollToggle = document.querySelector("#autoScrollToggle");
const music = document.querySelector("#backgroundMusic");
const countdown = document.querySelector("#countdown");
const carousel = document.querySelector("#carousel");
const carouselStage = document.querySelector("#carouselStage");
const currentPhoto = document.querySelector("#currentPhoto");
const wishes = document.querySelector("#wishes");
const wishForm = document.querySelector("#wishForm");
const rsvpForm = document.querySelector("#rsvpForm");
let activePhoto = 0;
let carouselTimer = 0;
let carouselVisible = false;
let autoScrollFrame = 0;
let autoScrollLastTime = 0;
let autoScrolling = false;
const autoScrollSpeed = 36;

function openCard() {
  if (
    opening.classList.contains("is-opening") ||
    opening.classList.contains("is-open")
  )
    return;

  createSnowBurst();
  opening.classList.add("is-opening");
  playMusic();
  window.setTimeout(() => {
    site.setAttribute("aria-hidden", "false");
    site.classList.add("is-entering");
    document.body.classList.remove("locked");
    musicToggle.classList.add("visible");
  }, 1850);

  window.setTimeout(() => opening.classList.add("is-open"), 2000);

  window.setTimeout(() => {
    site.classList.remove("is-entering");
    site.classList.add("is-opened");
    startAutoScroll();
  }, 3000);
}

function startAutoScroll() {
  if (autoScrolling) return;
  autoScrolling = true;
  autoScrollLastTime = 0;
  document.documentElement.classList.add("auto-scrolling");
  autoScrollToggle.classList.add("visible");
  autoScrollToggle.setAttribute("aria-pressed", "true");
  autoScrollToggle.setAttribute("aria-label", "Tạm dừng tự cuộn");
  autoScrollToggle.title = "Tạm dừng tự cuộn";
  autoScrollToggle.firstElementChild.textContent = "Ⅱ";
  autoScrollFrame = window.requestAnimationFrame(runAutoScroll);
}

function pauseAutoScroll() {
  if (!autoScrolling) return;
  autoScrolling = false;
  window.cancelAnimationFrame(autoScrollFrame);
  document.documentElement.classList.remove("auto-scrolling");
  autoScrollToggle.setAttribute("aria-pressed", "false");
  autoScrollToggle.setAttribute("aria-label", "Tiếp tục tự cuộn");
  autoScrollToggle.title = "Tiếp tục tự cuộn";
  autoScrollToggle.firstElementChild.textContent = "▶";
}

function toggleAutoScroll() {
  if (autoScrolling) pauseAutoScroll();
  else startAutoScroll();
}

function runAutoScroll(now) {
  if (!autoScrolling) return;
  if (!autoScrollLastTime) autoScrollLastTime = now;
  const elapsedSeconds = Math.min((now - autoScrollLastTime) / 1000, 0.05);
  autoScrollLastTime = now;

  const root = document.documentElement;
  const maxScroll = root.scrollHeight - window.innerHeight;
  if (window.scrollY >= maxScroll - 1) {
    pauseAutoScroll();
    return;
  }
  root.scrollTop = Math.min(
    maxScroll,
    window.scrollY + autoScrollSpeed * elapsedSeconds,
  );
  autoScrollFrame = window.requestAnimationFrame(runAutoScroll);
}

function createSnowBurst() {
  if (!snowBurst || snowBurst.childElementCount) return;

  const particleCount = 38;
  for (let i = 0; i < particleCount; i += 1) {
    const angle =
      (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.28;
    const distance = 90 + Math.random() * 260;
    const particle = document.createElement("span");
    particle.textContent = "✣";
    particle.style.setProperty("--burst-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--burst-y", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty(
      "--burst-rotation",
      `${Math.random() * 300 - 150}deg`,
    );
    particle.style.setProperty(
      "--particle-size",
      `${12 + Math.random() * 20}px`,
    );
    particle.style.setProperty(
      "--particle-delay",
      `${1.5 + Math.random() * 0.15}s`,
    );
    snowBurst.append(particle);
  }
}

function createHeartRain() {
  if (!heartRain || heartRain.childElementCount) return;
  for (let index = 0; index < 24; index += 1) {
    const heart = document.createElement("span");
    const isOutline = Math.random() < 0.42;
    heart.className = `heart-particle ${isOutline ? "heart-outline" : "heart-solid"}`;
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--heart-size", `${11 + Math.random() * 18}px`);
    heart.style.setProperty("--heart-opacity", `${0.28 + Math.random() * 0.38}`);
    heart.style.setProperty("--heart-duration", `${9 + Math.random() * 10}s`);
    heart.style.setProperty("--heart-delay", `${-Math.random() * 19}s`);
    heart.style.setProperty("--heart-flip", Math.random() < 0.38 ? "-1" : "1");
    heart.style.setProperty("--heart-tilt", `${-42 + Math.random() * 84}deg`);
    heart.style.setProperty("--heart-sway-a", `${-36 + Math.random() * 72}px`);
    heart.style.setProperty("--heart-sway-b", `${-36 + Math.random() * 72}px`);
    heart.style.setProperty("--heart-sway-c", `${-36 + Math.random() * 72}px`);
    heartRain.append(heart);
  }
}

function playMusic() {
  music.volume = 0.45;
  const promise = music.play();
  if (promise) {
    promise
      .then(() => {
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute("aria-label", "Tắt nhạc");
      })
      .catch(() => {
        musicToggle.setAttribute("aria-pressed", "false");
      });
  }
}

function toggleMusic() {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.setAttribute("aria-label", "Bật nhạc");
  }
}

function makeDateLockup(dateValue, large = false) {
  const [year, month, day] = dateValue.split("-").map(Number);
  const lockup = document.createElement("div");
  lockup.className = `date-lockup${large ? " large reveal" : ""}`;
  const dayNumber = document.createElement("b");
  dayNumber.textContent = String(day);
  const divider = document.createElement("span");
  divider.className = "date-divider";
  divider.setAttribute("aria-hidden", "true");
  const monthBlock = document.createElement("div");
  monthBlock.className = "date-month";
  const monthName = document.createElement("strong");
  monthName.textContent = `THÁNG ${String(month).padStart(2, "0")}`;
  const yearLabel = document.createElement("span");
  yearLabel.textContent = String(year);
  monthBlock.append(monthName, yearLabel);
  lockup.append(dayNumber, divider, monthBlock);
  return lockup;
}

function makeEventBlock(event) {
  const block = document.createElement("div");
  block.className = "ceremony-block reveal route-event-block";
  const heading = document.createElement("h3");
  heading.textContent = event.title;
  const place = document.createElement("p");
  place.textContent = wedding.placeName;
  const meta = document.createElement("div");
  meta.className = "event-meta";
  const time = document.createElement("span");
  time.textContent = `VÀO LÚC ${event.time}`;
  const weekday = document.createElement("span");
  weekday.textContent = wedding.weekday;
  meta.append(time, weekday);
  block.append(heading, place, meta, makeDateLockup(wedding.date));
  if (event.detail) {
    const detail = document.createElement("p");
    detail.className = "route-event-detail";
    detail.textContent = event.detail;
    block.append(detail);
  }
  const lunar = document.createElement("p");
  lunar.className = "lunar-date";
  lunar.textContent = wedding.lunarDate;
  block.append(lunar);
  return block;
}

function renderCalendar() {
  const [year, month, day] = wedding.date.split("-").map(Number);
  const calendar = document.querySelector(".calendar");
  const title = calendar.querySelector(".calendar-title");
  title.textContent = `Tháng ${month} / ${year}`;
  calendar.setAttribute("aria-label", `Lịch tháng ${month} năm ${year}`);
  const daysGrid = calendar.querySelector(".days");
  daysGrid.replaceChildren();
  const offset = (new Date(year, month - 1, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month, 0).getDate();
  for (let blank = 0; blank < offset; blank += 1) {
    daysGrid.append(document.createElement("span"));
  }
  for (let date = 1; date <= daysInMonth; date += 1) {
    const cell = document.createElement(date === day ? "b" : "span");
    cell.textContent = String(date);
    if (date === day) cell.setAttribute("aria-label", `Ngày cưới ${date}`);
    daysGrid.append(cell);
  }
}

function applyWeddingRoute() {
  document.body.dataset.route = wedding.key;
  document.querySelector('meta[name="theme-color"]').content =
    wedding.key === "kd" ? "#082d2b" : "#3b0819";
  const coupleNames = wedding.key === "dh"
    ? { first: "Diễm Hân", second: "Khánh Duy" }
    : { first: "Khánh Duy", second: "Diễm Hân" };
  document.title = `${coupleNames.first} & ${coupleNames.second} — ${wedding.title}`;
  document.querySelector("#opening-title").setAttribute("aria-label", `${coupleNames.first} và ${coupleNames.second}`);
  const coverNames = document.querySelectorAll("#opening-title > span");
  coverNames[0].textContent = coupleNames.first;
  coverNames[1].textContent = coupleNames.second;
  const ceremonyNames = document.querySelectorAll(".couple-full > span");
  ceremonyNames[0].textContent = coupleNames.first;
  ceremonyNames[1].textContent = coupleNames.second;
  document.querySelector(".opening-date").textContent = wedding.dateLabel;
  const openingInvite = document.querySelector(".opening-invite");
  openingInvite.replaceChildren();
  if (guestName) {
    openingInvite.append(document.createTextNode("Thân Mời: "));
    const guestNameLabel = document.createElement("strong");
    guestNameLabel.textContent = guestName;
    openingInvite.append(guestNameLabel);
  } else {
    openingInvite.textContent = "Thân Mời";
  }
  document.querySelector(".hero-photo img").src = wedding.heroPhoto;
  document.querySelector(".hero-photo img").onerror = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "kd/images/5.webp";
  };

  const ceremonyTitle = document.querySelector("#ceremony-title");
  ceremonyTitle.textContent = "THÔNG TIN LỄ CƯỚI";
  document.querySelectorAll(".announcement-line")[1].textContent = wedding.ceremonyName;
  const parents = document.querySelector(".parents-grid");
  parents.replaceChildren();
  parents.classList.remove("single-family");
  const families = [
    {
      heading: "NHÀ TRAI",
      names: ["Ông: Phan Văn Ly", "Bà: Huỳnh Thị Mỹ Hiệp"],
      address: "Ấp Gò Me, xã Tân Điền, tỉnh Đồng Tháp",
    },
    {
      heading: "NHÀ GÁI",
      names: ["Ông: Lâm Vũ Oai", "Bà: Trần Thị Hồng Diễm"],
      address: "Số 28 Ấp Chợ, xã Cái Nhum, tỉnh Vĩnh Long",
    },
  ];
  const orderedFamilies = wedding.key === "dh" ? [...families].reverse() : families;
  orderedFamilies.forEach((details, index) => {
    if (index) {
      const divider = document.createElement("span");
      divider.className = "parents-divider";
      divider.setAttribute("aria-hidden", "true");
      parents.append(divider);
    }
    const family = document.createElement("div");
    const side = document.createElement("small");
    side.textContent = "Ông Bà";
    family.append(side);
    details.names.forEach((name) => {
      const line = document.createElement("strong");
      line.textContent = name;
      family.append(line);
    });
    const address = document.createElement("p");
    address.textContent = details.address;
    family.append(address);
    parents.append(family);
  });

  const ceremonyBody = document.querySelector(".ceremony-panel .lace-panel-body");
  ceremonyBody.querySelectorAll(".ceremony-block").forEach((block) => block.remove());
  wedding.events.forEach((event) => ceremonyBody.append(makeEventBlock(event)));

  const reception = document.querySelector(".reception-panel");
  reception.querySelector("#reception-title").textContent = "THÔNG TIN TIỆC CƯỚI";
  reception.querySelector(".lace-panel-body > h3").textContent = "TIỆC CƯỚI SẼ DIỄN RA VÀO LÚC:";
  const eventMeta = reception.querySelector(".event-meta");
  eventMeta.children[0].textContent = wedding.time;
  eventMeta.children[1].textContent = wedding.weekday;
  reception.querySelector(".date-lockup.large").replaceWith(makeDateLockup(wedding.date, true));
  reception.querySelector(".lunar-date").textContent = wedding.lunarDate;
  const receptionTimes = reception.querySelector(".reception-times");
  receptionTimes.replaceChildren();
  wedding.events.forEach((event) => {
    const item = document.createElement("div");
    const label = document.createElement("span");
    label.textContent = event.title;
    const time = document.createElement("strong");
    time.textContent = event.time;
    item.append(label, time);
    receptionTimes.append(item);
  });
  renderCalendar();
  const calendarLink = reception.querySelector(".calendar-link");
  const start = new Date(`${wedding.date}T${wedding.time}:00+07:00`);
  const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
  const toCalendarDate = (date) =>
    date.toISOString().replaceAll(/[-:]/g, "").replace(/\.\d{3}/, "");
  calendarLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Lễ cưới ${coupleNames.first} & ${coupleNames.second} (${wedding.side})`)}&dates=${toCalendarDate(start)}/${toCalendarDate(end)}&details=${encodeURIComponent(wedding.address)}`;

  const location = document.querySelector(".location");
  location.querySelector("h2").textContent = "TIỆC CƯỚI SẼ TỔ CHỨC TẠI";
  location.querySelector("p").textContent = wedding.address;
  const mapQuery = encodeURIComponent(wedding.mapCoordinates || wedding.address);
  location.querySelector("iframe").src = `https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`;
  location.querySelector(".direction-link").href =
    wedding.mapLink || `https://maps.google.com/?q=${mapQuery}`;

  const timeline = document.querySelector(".timeline");
  timeline.replaceChildren();
  (wedding.timeline || wedding.events).forEach((event) => {
    const item = document.createElement("li");
    const time = document.createElement("time");
    time.textContent = event.time;
    const description = document.createElement("span");
    description.textContent = event.detail
      ? `${event.title} · ${event.detail}`
      : event.title;
    item.append(time, description);
    timeline.append(item);
  });
  const rsvpOvernight = document.querySelector('[name="overnight"]').closest(".rsvp-field");
  rsvpOvernight.querySelector("span").textContent = `Anh/chị có ở lại tối ${wedding.overnightDate} không?`;
  const dressCodeColors = [
    { color: "#315b79", name: "Xanh" },
    { color: "#fffdfb", name: "Trắng" },
    { color: "#171417", name: "Đen" },
    { color: "#c6ad91", name: "Be" },
    { color: "#781630", name: "Đỏ" },
    { color: "#d98da0", name: "Hồng" },
  ];
  const dots = document.querySelector(".color-dots");
  dots.replaceChildren();
  dots.setAttribute("aria-label", "Màu trang phục: xanh, trắng, đen, be, đỏ và hồng");
  dressCodeColors.forEach(({ color, name }) => {
    const swatch = document.createElement("span");
    swatch.setAttribute("role", "img");
    swatch.setAttribute("aria-label", name);
    swatch.title = name;
    swatch.style.setProperty("--dot", color);
    if (name === "Trắng") swatch.style.borderColor = "#b8afa9";
    dots.append(swatch);
  });
  document.querySelector("#album-title").textContent = "ALBUM ẢNH";
  document.querySelector("#schedule-title").textContent = `LỊCH TRÌNH ${wedding.title}`;

  const heroImage = document.querySelector(".hero-photo img");
  const coupleLabel = wedding.key === "dh" ? "Diễm Hân và Khánh Duy" : "Khánh Duy và Diễm Hân";
  heroImage.alt = `Ảnh cưới ${coupleLabel} — ${wedding.side}`;
  document.querySelectorAll(".carousel-count").forEach((count) => {
    count.lastChild.textContent = ` / ${photoSources.length}`;
  });
}

function updateCountdown() {
  const difference = weddingDate.getTime() - Date.now();
  if (difference <= 0) {
    countdown.textContent = "Hôm nay là ngày trọng đại!";
    return;
  }

  const days = Math.floor(difference / 86_400_000);
  const hours = Math.floor((difference / 3_600_000) % 24);
  const minutes = Math.floor((difference / 60_000) % 60);
  const seconds = Math.floor((difference / 1_000) % 60);
  countdown.textContent = `${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
}

function buildCarousel() {
  photoSources.forEach((source, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "carousel-card";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `Xem ảnh ${index + 1}`);

    const image = document.createElement("img");
    image.src = source;
    const coupleLabel = wedding.key === "dh" ? "Diễm Hân và Khánh Duy" : "Khánh Duy và Diễm Hân";
    image.alt = `Ảnh cưới ${index + 1} của ${coupleLabel}`;
    image.loading = index > 2 ? "lazy" : "eager";
    image.onerror = () => {
      image.onerror = null;
      image.src = `kd/images/${[4, 5, 1, 7, 8, 6, 2, 3][index]}.webp`;
    };
    button.append(image);
    button.addEventListener("click", () => {
      activePhoto = index;
      renderCarousel();
      restartCarouselAutoplay();
    });
    carouselStage.append(button);
  });
  renderCarousel();

  const carouselObserver = new IntersectionObserver(
    ([entry]) => {
      carouselVisible = entry.isIntersecting;
      restartCarouselAutoplay();
    },
    { threshold: 0.25 },
  );
  carouselObserver.observe(carousel);
}

function restartCarouselAutoplay() {
  window.clearInterval(carouselTimer);
  if (!carouselVisible || document.hidden) return;
  carouselTimer = window.setInterval(() => moveCarousel(1), 2300);
}

function circularOffset(index) {
  let offset = index - activePhoto;
  if (offset > photoSources.length / 2) offset -= photoSources.length;
  if (offset < -photoSources.length / 2) offset += photoSources.length;
  return offset;
}

function renderCarousel() {
  carouselStage.querySelectorAll(".carousel-card").forEach((card, index) => {
    const offset = circularOffset(index);
    const absoluteOffset = Math.abs(offset);
    const x = offset * 112;
    const z = absoluteOffset * -170;
    const rotate = offset * 30;
    const scale = Math.max(0.68, 1.06 - absoluteOffset * 0.16);
    const opacity = [1, 0.72, 0.42, 0.2, 0.12][Math.min(absoluteOffset, 4)];
    card.style.zIndex = String(20 - absoluteOffset);
    card.style.opacity = String(opacity);
    card.style.filter = absoluteOffset ? "brightness(0.68)" : "none";
    card.style.transform = `translateX(calc(-50% + ${x}%)) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
    card.setAttribute("aria-hidden", absoluteOffset > 2 ? "true" : "false");
  });
  currentPhoto.textContent = String(activePhoto + 1);
}

function moveCarousel(direction) {
  activePhoto =
    (activePhoto + direction + photoSources.length) % photoSources.length;
  renderCarousel();
  restartCarouselAutoplay();
}

function createWish([name, message, time], prepend = false) {
  const article = document.createElement("article");
  article.className = "wish";

  const header = document.createElement("div");
  header.className = "wish-header";
  const strong = document.createElement("strong");
  strong.textContent = name;
  const timestamp = document.createElement("time");
  timestamp.textContent = time;
  header.append(strong, timestamp);

  const body = document.createElement("p");
  body.textContent = message;
  article.append(header, body);

  if (prepend) wishes.prepend(article);
  else wishes.append(article);
}

async function submitWish(event) {
  event.preventDefault();
  const name = document.querySelector("#wishName").value.trim();
  const message = document.querySelector("#wishMessage").value.trim();
  if (!name || !message) return;
  const button = wishForm.querySelector('[type="submit"]');
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "ĐANG GỬI…";
  try {
    const response = await fetch(guestbookEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        type: "wish",
        token: guestbookToken,
        route: wedding.key,
        name,
        message,
      }),
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Không thể lưu lời chúc");
    await loadWishes();
    wishForm.reset();
  } catch (error) {
    console.error("Wish submission failed:", error);
    alert("Chưa gửi được lời chúc. Vui lòng thử lại sau.");
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

async function submitRsvp(event) {
  event.preventDefault();
  const formData = new FormData(rsvpForm);
  const guestName = String(formData.get("name") || "").trim();
  const quantity = Number(formData.get("quantity"));
  if (!guestName || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) return;
  const status = document.querySelector("#rsvpStatus");
  const button = rsvpForm.querySelector('[type="submit"]');
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "ĐANG GỬI…";
  status.textContent = "";
  try {
    const response = await fetch(guestbookEndpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        type: "rsvp",
        token: guestbookToken,
        route: wedding.key,
        name: guestName,
        quantity,
      }),
    });
    const result = await response.json();
    if (!result.ok) throw new Error(result.error || "Không thể lưu xác nhận");
    status.textContent = `Cảm ơn ${guestName}. Đã ghi nhận ${quantity} khách tham dự.`;
    rsvpForm.reset();
  } catch (error) {
    console.error("RSVP submission failed:", error);
    status.textContent = "Chưa gửi được phản hồi. Vui lòng thử lại sau.";
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

async function loadWishes() {
  try {
    const response = await fetch(guestbookEndpoint, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.wishes)) return;
    wishes.replaceChildren();
    result.wishes.forEach((wish) =>
      createWish([wish.name, wish.message, wish.time || ""]),
    );
  } catch (error) {
    console.error("Could not load wishes from Google Sheets:", error);
  }
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.13 },
  );
  document
    .querySelectorAll(".reveal")
    .forEach((element) => observer.observe(element));
}

openInvitation.addEventListener("click", openCard);
musicToggle.addEventListener("click", toggleMusic);
autoScrollToggle.addEventListener("click", toggleAutoScroll);
site.addEventListener("click", (event) => {
  if (
    event.target.closest(
      "button, a, input, textarea, select, [contenteditable='true']",
    )
  )
    return;
  toggleAutoScroll();
});
site.addEventListener("pointerdown", (event) => {
  if (
    event.target.closest(
      "button, a, input, textarea, select, [contenteditable='true']",
    )
  ) {
    pauseAutoScroll();
  }
});
window.addEventListener("wheel", pauseAutoScroll, { passive: true });
window.addEventListener("touchmove", pauseAutoScroll, { passive: true });
document.addEventListener("visibilitychange", restartCarouselAutoplay);
document.addEventListener("keydown", (event) => {
  if (
    [" ", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End"].includes(
      event.key,
    )
  ) {
    pauseAutoScroll();
  }
});
document
  .querySelector("#prevPhoto")
  .addEventListener("click", () => moveCarousel(-1));
document
  .querySelector("#nextPhoto")
  .addEventListener("click", () => moveCarousel(1));
document.querySelectorAll("[data-scroll-to]").forEach((button) => {
  button.addEventListener("click", () =>
    document
      .querySelector(`#${button.dataset.scrollTo}`)
      ?.scrollIntoView({ behavior: "smooth" }),
  );
});
wishForm.addEventListener("submit", submitWish);
rsvpForm.addEventListener("submit", submitRsvp);
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") moveCarousel(-1);
  if (event.key === "ArrowRight") moveCarousel(1);
});

seededWishes.forEach((wish) => createWish(wish));
loadWishes();
createHeartRain();
applyWeddingRoute();
buildCarousel();
setupReveal();
updateCountdown();
window.setInterval(updateCountdown, 1000);

if (new URLSearchParams(window.location.search).get("open") === "1") {
  openCard();
}
