<template>
  <section class="section-container">
    <div class="about-shell relative overflow-hidden rounded-[2rem] p-6 md:p-10 lg:p-12">
      <div class="relative">
        <div class="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span class="section-kicker">{{ sectionState.badge }}</span>
            <div class="about-divider mb-2 mt-3"></div>
          </div>
          <div class="grid w-full max-w-md grid-cols-3 gap-2">
            <div
              v-for="(item, index) in sectionState.items.slice(0, 4)"
              :key="`stat-${index}`"
              class="about-stat-chip rounded-xl px-2 py-3 text-center"
            >
              <p class="about-stat-val text-xl font-semibold">{{ item.title }}</p>
              <p class="mt-0.5 text-[11px] text-slate-500">{{ item.content }}</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div class="about-image-wrap relative order-2 overflow-hidden rounded-3xl lg:order-1">
            <img
              :src="sectionState.image"
              :alt="sectionState.title"
              class="h-[340px] w-full object-cover md:h-[420px]"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent"></div>
            <div class="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/88 px-4 py-3 backdrop-blur-md">
              <p class="text-[10px] font-medium uppercase tracking-widest text-[#7E778C]">Core Value</p>
              <p class="mt-0.5 text-sm font-medium text-slate-700">Integrity, Innovation, Impact</p>
            </div>
          </div>

          <div class="order-1 lg:order-2">
            <h2 class="about-title text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
              {{ sectionState.title }}
            </h2>
            <p class="mb-8 mt-5 max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">
              {{ sectionState.content }}
            </p>
            <div class="flex flex-col gap-3">
            <div
              v-for="(attr, index) in sectionState.attributes"
              :key="index"
              class="about-feature-card p-4"
            >
              <h4 class="font-medium text-slate-900">{{ attr.title }}</h4>
              <p class="mt-1 text-sm text-slate-500">{{ attr.content }}</p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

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
  badge: 'Tentang Kami',
  title: 'Partner Andal untuk Transformasi & Pertumbuhan Bisnis',
  content:
    'Kami adalah mitra strategis bagi perusahaan yang ingin berkembang lebih cepat dan lebih cerdas. Dengan pendekatan berbasis insight, teknologi, dan eksekusi yang presisi, kami membantu meningkatkan kinerja operasional, membuka peluang baru, dan menciptakan pertumbuhan yang berkelanjutan.',
  image:
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1800&q=80',
  attributes: [
    {
      title: 'Integritas',
      content: 'Menjunjung tinggi transparansi dan kepercayaan dalam setiap proses',
    },
    {
      title: 'Inovatif',
      content: 'Menghadirkan solusi kreatif berbasis tren dan teknologi terbaru',
    },
    {
      title: 'Kolaborasi',
      content: 'Berperan aktif sebagai bagian dari tim klien',
    },
    {
      title: 'Impact-Driven',
      content: 'Berfokus pada hasil nyata dan nilai bisnis jangka panjang',
    },
  ],
  items: [
    { title: '12+', content: 'Tahun Pengalaman' },
    { title: '150+', content: 'Proyek Sukses' },
    { title: '99%', content: 'Tingkat Kepuasan Klien' },
  ],
};

const sectionState = ref({ ...baseSection });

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

  const badgeObj = getItemByTag('about_badge22', source)[0] || {};
  const mainObj = getItemByTag('about_main22', source)[0] || {};
  const atributObjs = getItemByTag('about_atribut22', source);
  const itemObjs = getItemByTag('about_item22', source);

  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    content: getField(mainObj, 'content', 'subtitle') || baseSection.content,
    image: getField(mainObj, 'image', 'url') || baseSection.image,
    items: itemObjs.length > 0
      ? itemObjs.map((item) => ({
          title: getField(item, 'title', 'value'),
          content: getField(item, 'content', 'label'),
        }))
      : baseSection.items,
    attributes: atributObjs.length > 0
      ? atributObjs.map((attr) => ({
          title: getField(attr, 'title', 'name'),
          content: getField(attr, 'content', 'description'),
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
.about-shell {
  background: var(--color-bg, #ffffff);
  border: 1px solid rgba(126, 119, 140, 0.28);
  box-shadow: 0 20px 60px -40px rgba(13, 13, 13, 0.18);
}

.about-divider {
  width: 40px;
  height: 2px;
  background: #7e778c;
  border-radius: 2px;
}

.about-title {
  font-family: 'Playfair Display', 'Georgia', serif;
  letter-spacing: -0.02em;
}

.about-image-wrap {
  border: 1px solid rgba(126, 119, 140, 0.28);
}

.about-stat-chip {
  background: rgba(226, 201, 242, 0.2);
  border: 0.5px solid rgba(126, 119, 140, 0.26);
}

.about-stat-val {
  font-family: 'Playfair Display', 'Georgia', serif;
  color: #0d0d0d;
}

.about-feature-card {
  background: #ffffff;
  border: 0.5px solid rgba(126, 119, 140, 0.24);
  border-left: 2.5px solid #d99543;
  border-radius: 0.875rem;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
</style>
