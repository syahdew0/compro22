<template>
  <section class="hero-shell">
    <div class="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 md:px-8 lg:px-10 lg:pb-14 lg:pt-10">
      <div class="hero-panel relative overflow-hidden rounded-[2rem]" :style="heroBackgroundStyle">
        <div class="hero-fade absolute inset-0"></div>
        <div class="hero-hills absolute inset-x-0 bottom-0 h-44 sm:h-56 md:h-64"></div>

        <div class="hero-content relative px-5 py-10 sm:px-8 sm:py-12 md:py-14">
          <div class="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <p class="hero-badge text-xs font-semibold uppercase tracking-[0.24em] sm:text-sm">
                {{ sectionState.badge }}
              </p>

              <h1 class="hero-title mt-4 text-4xl leading-[1.02] text-slate-900 sm:text-5xl md:text-6xl">
                {{ sectionState.title }}
              </h1>

              <p class="mt-5 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base md:text-lg">
                {{ sectionState.subtitle }}
              </p>

              <div class="mt-8 flex flex-wrap gap-3">
                <router-link :to="sectionState.primaryButton.link" class="btn-primary">
                  {{ sectionState.primaryButton.text }}
                </router-link>
                <router-link :to="sectionState.secondaryButton.link" class="btn-secondary">
                  {{ sectionState.secondaryButton.text }}
                </router-link>
              </div>
            </div>

            <div class="glass-panel hero-side p-5 sm:p-6">
              <div class="hero-security inline-flex items-center gap-3 rounded-xl px-4 py-3">
                <div class="flex h-9 w-9 items-center justify-center rounded-full border border-accent-500/35 bg-white text-accent-700">
                  <i class="fas fa-shield-alt"></i>
                </div>
                <p class="text-xs font-semibold text-slate-800 sm:text-sm">{{ securityLabel }}</p>
              </div>

              <div class="mt-5 grid grid-cols-1 gap-2">
                <div
                  v-for="(attr, index) in sectionState.attributes"
                  :key="index"
                  class="hero-attr-chip rounded-xl border px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  {{ attr.value }} - {{ attr.label }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({
  pageData: {
    type: Object,
    default: () => ({}),
  },
});

const baseSection = {
  badge: 'Solusi Bisnis',
  title: 'Mengakselerasi Pertumbuhan',
  highlight: 'Perusahaan Modern',
  subtitle:
    'Kami bermitra dengan bisnis untuk merancang strategi yang tajam, mengeksekusi dengan disiplin, dan menghasilkan dampak yang nyata serta terukur.',
  primaryButton: { text: 'Jelajahi Layanan', link: '/#services' },
  secondaryButton: { text: 'Konsultasi Gratis', link: '/contact' },
  image:
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1800&q=80',
  imageTitle: 'Tim Kolaboratif & Inovatif',
  attributes: [
    { value: '12+', label: 'Tahun Pengalaman' },
    { value: '200+', label: 'Klien Ditangani' },
    { value: '99%', label: 'Tingkat Kepuasan' },
  ],
};

const sectionState = ref({ ...baseSection });
const securityLabel = 'Keamanan Data Terjamin';
const heroBackgroundStyle = computed(() => ({
  backgroundImage: `
    radial-gradient(circle at 12% 16%, rgba(255,255,255,0.45), transparent 28%),
    radial-gradient(circle at 88% 32%, rgba(255,255,255,0.35), transparent 26%),
    linear-gradient(180deg, rgba(247,241,232,0.40), rgba(245,236,224,0.45)),
    url('${sectionState.value.image}')
  `,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}));

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Failed to read cached home data', error);
    return null;
  }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') {
    try {
      return JSON.parse(data);
    } catch (err) {
      return null;
    }
  }
  return data;
};

const getItemByTag = (tag, allData) => {
  const section = allData?.[tag];
  if (!section) return [];
  const parseItem = (item) => parse(item) || {};
  return Array.isArray(section) ? section.map(parseItem) : [parseItem(section)];
};

const applyContentFromProps = () => {
  const cached = getCachedHomeData();
  const source =
    (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) ||
    cached ||
    {};

  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');

  const badgeObj = getItemByTag('home_badge22', source)[0] || {};
  const mainObj = getItemByTag('home_main22', source)[0] || {};
  const primaryBtnObj = getItemByTag('home_buttonDaftar22', source)[0] || {};
  const secondaryBtnObj = getItemByTag('home_buttonKonsul22', source)[0] || {};
  const imageTitleObj = getItemByTag('home_image_title22', source)[0] || {};
  const atributObjs = getItemByTag('home_atribut22', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    highlight: getField(mainObj, 'highlight', 'subtitle') || baseSection.highlight,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    primaryButton: {
      text: getField(primaryBtnObj, 'title', 'text') || baseSection.primaryButton.text,
      link: getField(primaryBtnObj, 'link', 'url') || baseSection.primaryButton.link,
    },
    secondaryButton: {
      text: getField(secondaryBtnObj, 'title', 'text') || baseSection.secondaryButton.text,
      link: getField(secondaryBtnObj, 'link', 'url') || baseSection.secondaryButton.link,
    },
    image: getField(imageTitleObj, 'image', 'url') || baseSection.image,
    imageTitle: getField(imageTitleObj, 'title', 'text') || baseSection.imageTitle,
    attributes: atributObjs.length > 0
      ? atributObjs.map((attr) => ({
          value: getField(attr, 'title', 'value'),
          label: getField(attr, 'content', 'label'),
        }))
      : baseSection.attributes,
  };
};

watch(
  () => props.pageData,
  () => applyContentFromProps(),
  { deep: true, immediate: true }
);

onMounted(() => {
  applyContentFromProps();
});
</script>

<style scoped>
.hero-shell {
  min-height: auto;
  background: transparent;
}

.hero-panel {
  background-color: #fbf8fd;
  border: 1px solid rgba(126, 119, 140, 0.32);
  box-shadow: 0 28px 64px -42px rgba(13, 13, 13, 0.35);
}

.hero-fade {
  background: linear-gradient(
    180deg,
    rgba(226, 201, 242, 0.44) 0%,
    rgba(255, 250, 240, 0.48) 42%,
    rgba(242, 165, 22, 0.24) 100%
  );
}

.hero-hills {
  background:
    radial-gradient(60% 120% at 8% 100%, rgba(15, 23, 42, 0.18), transparent 66%),
    radial-gradient(52% 100% at 36% 100%, rgba(15, 23, 42, 0.14), transparent 68%),
    radial-gradient(48% 92% at 70% 100%, rgba(15, 23, 42, 0.16), transparent 70%),
    radial-gradient(42% 86% at 96% 100%, rgba(15, 23, 42, 0.14), transparent 72%);
  opacity: 0.45;
}

.hero-badge {
  color: #7e778c;
}

.hero-title {
  font-family: 'Outfit', 'Manrope', sans-serif;
  letter-spacing: -0.03em;
}

.hero-security {
  border: 1px solid rgba(126, 119, 140, 0.3);
  background: rgba(255, 255, 255, 0.86);
}

.hero-side {
  border-color: rgba(126, 119, 140, 0.28);
  background: rgba(255, 255, 255, 0.72);
}

.hero-attr-chip {
  border-color: rgba(126, 119, 140, 0.28);
  background: rgba(255, 255, 255, 0.82);
  text-align: left;
}
</style>
