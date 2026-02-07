<template>
  <div class="login-page" :class="{ 'font-kh': isKhFont }">
    <div class="login-grid">
      <!-- LEFT SLIDER -->
      <section class="left">
        <div class="slider" aria-label="Image slider">
          <div class="slides" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
            <div
              v-for="(item, idx) in slides"
              :key="idx"
              class="slide"
              :style="{ backgroundImage: `url('${item.image}')` }"
            ></div>
          </div>
          <div class="slider-content">
            <div style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start;">
              <div class="top-chip">
                <img src="" alt="">
              </div>

              <div class="controls">
                <button class="sbtn" type="button" @click="prevSlide" aria-label="Previous">‹</button>
                <button class="sbtn" type="button" @click="nextSlide" aria-label="Next">›</button>
              </div>
            </div>

            <div class="hero">
              <h1>{{ slides[currentSlide]?.title }}</h1>
              <p>{{ slides[currentSlide]?.desc }}</p>

              <ul class="features">
                <li v-for="(f, i) in slides[currentSlide]?.features" :key="i">
                  <VaIcon name="check_circle" size="18px" />
                  <span>{{ f }}</span>
                </li>
              </ul>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-top:16px;">
                <div class="dots">
                  <div
                    v-for="(_, idx) in slides"
                    :key="idx"
                    class="dot"
                    :class="{ active: idx === currentSlide }"
                    @click="goToSlide(idx)"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- RIGHT -->
      <section class="login-right">
        <!-- TOP RIGHT TOOLS -->
        <div class="top-tools">
          <LanguageSwitcher />

          <!-- <VaButton
            preset="secondary"
            size="small"
            class="font-btn"
            type="button"
            @click="toggleFont"
            :aria-label="isKhFont ? 'Switch to English font' : 'Switch to Khmer font'"
          >
            {{ isKhFont ? 'EN' : 'ខ្មែរ' }}
          </VaButton> -->
        </div>

        <div class="right-shell">
          <router-view />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from "vue";
import { useI18n } from "@/composables/useI18n";
import LanguageSwitcher from "@/components/LanguageSwitcher.vue";

const { t, locale } = useI18n();

// ---------- Font toggle ----------
const FONT_STORAGE_KEY = "login_font";
const isKhFont = ref(false);

const toggleFont = () => {
  isKhFont.value = !isKhFont.value;
  localStorage.setItem(FONT_STORAGE_KEY, isKhFont.value ? "kh" : "en");
};

onMounted(() => {
  isKhFont.value = (localStorage.getItem(FONT_STORAGE_KEY) || "en") === "kh";
});

// ---------- Slides ----------
const slideImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
  "https://i.pinimg.com/1200x/e6/18/8c/e6188cb2fc36e85bfdfa610a8086d8c7.jpg",
  "https://i.pinimg.com/736x/6c/e5/d3/6ce5d3bb964b961af0e9308b4d6cc20f.jpg",
];

const slides = computed(() => {
  const data = t("loginLeft.slides", { returnObjects: true });

  if (!Array.isArray(data) || data.length === 0) {
    return [
      {
        image: slideImages[0],
        title: "Fast booking & POS",
        desc: "Manage hourly (1h/2h/3h/6h) and daily stays with quick guest search, room selection, and easy payments.",
        features: ["Room status workflow", "Reservations calendar", "Guest history"],
      },
      {
        image: slideImages[1],
        title: "Room availability at a glance",
        desc: "See available/occupied/maintenance rooms quickly, filter by type & floor, and add to booking in one click.",
        features: ["Quick room search", "Visual status", "One-click booking"],
      },
      {
        image: slideImages[2],
        title: "Easy payments (Cambodia)",
        desc: "Cash, Card, ABA/Wing/KHQR — print receipt, check-in now, or save as pending in one screen.",
        features: ["Multiple payment methods", "Print receipts", "Pending bookings"],
      },
    ];
  }

  return data.map((s, index) => ({
    image: slideImages[index] || slideImages[0],
    title: s.title || "",
    desc: s.desc || "",
    features: Array.isArray(s.features) ? s.features : [],
  }));
});

// ---------- Slider logic ----------
const currentSlide = ref(0);
let autoPlayInterval = null;

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.value.length;
};

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length;
};

const goToSlide = (index) => {
  currentSlide.value = index;
  restartAutoPlay();
};

const startAutoPlay = () => {
  autoPlayInterval = setInterval(() => {
    nextSlide();
  }, 4000);
};

const restartAutoPlay = () => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
  }
  startAutoPlay();
};

// Watch locale changes
watch(locale, () => {
  currentSlide.value = 0;
});

// Start autoplay on mount
onMounted(() => {
  startAutoPlay();
});

// Clean up on unmount
onUnmounted(() => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval);
  }
});
</script>

<style scoped>
:root {
  --bg: #f4f6fb;
  --card: #ffffff;
  --text: #0f172a;
  --muted: #64748b;
  --border: #e2e8f0;
  --primary: #16a34a;
  --primary2: #22c55e;
  --shadow: 0 22px 55px rgba(2, 6, 23, 0.1);
  --radius: 20px;
  --sans: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, "Noto Sans",
    "Helvetica Neue";
}

* {
  box-sizing: border-box;
}

/* Default font (English) */
.login-page {
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  font-family: Inter, system-ui, sans-serif;
  background: radial-gradient(900px 550px at 20% -10%, #dcfce7 0%, transparent 55%),
    radial-gradient(900px 550px at 95% 0%, #dbeafe 0%, transparent 55%), var(--bg);
}

/* Khmer font toggle */
.login-page.font-kh {
  font-family: "Noto Sans Khmer", "Khmer OS System", system-ui, sans-serif;
}

/* GRID */
.login-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  height: 100%;
}

/* LEFT SLIDER */
.left {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: stretch;
}

.slider {
  position: relative;
  width: 100%;
  overflow: hidden;
  box-shadow: var(--shadow);
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: #0b1220;
}

.slides {
  height: 100%;
  display: flex;
  transition: transform 0.8s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.slide {
  min-width: 100%;
  height: 100%;
  position: relative;
  background-size: cover;
  background-position: center;
}

.slide::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
      90deg,
      rgba(2, 6, 23, 0.65) 0%,
      rgba(2, 6, 23, 0.35) 50%,
      rgba(2, 6, 23, 0.15) 100%
    ),
    linear-gradient(180deg, rgba(2, 6, 23, 0.1) 0%, rgba(2, 6, 23, 0.55) 100%);
}

.slider-content {
  position: absolute;
  inset: 0;
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  z-index: 5;
  color: white;
}

.top-chip > img {
  width: 500px;
}

.hero {
  max-width: 520px;
}

.hero h1 {
  margin: 0;
  font-size: 34px;
  line-height: 1.12;
  letter-spacing: -0.2px;
}

.hero p {
  margin: 10px 0 0;
  font-size: 14px;
  opacity: 0.9;
  line-height: 1.5;
  max-width: 520px;
}

.features {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  display: grid;
  gap: 10px;
}

.features li {
  display: flex;
  gap: 10px;
  align-items: center;
  font-size: 14px;
}

.dots {
  display: flex;
  gap: 8px;
  align-items: center;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 99px;
  background: rgba(255, 255, 255, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.22);
  cursor: pointer;
  transition: 0.2s ease;
}

.dot.active {
  width: 26px;
  background: rgba(255, 255, 255, 0.85);
}

.controls {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: flex-end;
}

.sbtn {
  width: 40px;
  height: 40px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: 0.15s ease;
  font-size: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sbtn:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.2);
}

/* RIGHT */
.login-right {
  background: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px 32px;
  overflow-y: auto;
  position: relative;
  box-sizing: border-box;
}

.top-tools {
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 10px;
  align-items: center;
  z-index: 10;
}

.font-btn {
  font-weight: 800;
  min-width: 48px;
  height: 36px;
}

.right-shell {
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
}

/* RESPONSIVE */
@media (max-width: 980px) {
  .login-grid {
    grid-template-columns: 1fr;
  }
  .left {
    display: none;
  }
}

@media (min-width: 768px) and (max-width: 1024px) {
  .login-grid {
    grid-template-columns: 1fr 1fr;
  }
  .slide {
    padding: 36px;
  }
  .hero {
    max-width: 420px;
  }
}

@media (max-width: 599px) {
  .login-right {
    padding: 68px 20px 24px;
  }
  .right-shell {
    max-width: 100%;
  }
  .top-tools {
    top: 12px;
    right: 12px;
  }
}
</style>