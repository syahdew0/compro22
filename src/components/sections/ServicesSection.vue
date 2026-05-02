<template>
  <section class="section-container">
    <div class="section-head !mb-8">
      <span class="section-kicker">{{ sectionState.badge }}</span>
      <h2 class="section-title">{{ sectionState.title }}</h2>
      <p class="section-subtitle">{{ sectionState.subtitle }}</p>
    </div>

    <div class="service-shell rounded-3xl border p-4 sm:p-6 lg:p-7">
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(service, index) in sectionState.items"
        :key="index"
        class="service-card group relative overflow-hidden p-6"
      >
        <div class="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#E2C9F2]/30 opacity-90 transition-transform duration-500 group-hover:scale-125"></div>
        <div class="relative">
          <div class="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#7E778C] to-[#0D0D0D] text-white shadow-lg shadow-black/20">
            <i :class="service.icon || 'fas fa-home'" class="text-2xl"></i>
          </div>
          <h3 class="mb-2 text-xl font-bold text-slate-900">{{ service.title }}</h3>
          <p class="text-sm leading-relaxed text-slate-600">{{ service.content }}</p>
          <div class="mt-5 border-t border-slate-200/90 pt-4">
            <span class="service-chip">Service</span>
          </div>
        </div>
      </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';

const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

/* global defineProps */
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'Layanan Kami',
  title: 'Solusi Bisnis Terintegrasi',
  subtitle: 'Layanan kami dirancang untuk membantu perusahaan bertumbuh lebih cepat dan berkelanjutan',
  items: [
    { icon: 'fas fa-lightbulb', title: 'Konsultasi Strategi', content: 'Menyusun arah bisnis berbasis data, tren pasar, dan prioritas organisasi' },
    { icon: 'fas fa-handshake', title: 'Pendampingan Eksekusi', content: 'Membantu implementasi inisiatif agar berjalan efektif, terukur, dan tepat waktu' },
    { icon: 'fas fa-diagram-project', title: 'Manajemen Proyek', content: 'Perencanaan, koordinasi, dan monitoring proyek lintas tim secara terstruktur' },
    { icon: 'fas fa-chart-line', title: 'Analisis Kinerja', content: 'Mengukur performa bisnis dengan dashboard KPI dan insight yang actionable' },
    { icon: 'fas fa-users-gear', title: 'Pelatihan Tim', content: 'Program pelatihan praktis untuk meningkatkan kapabilitas tim internal' },
    { icon: 'fas fa-headset', title: 'Dukungan Berkelanjutan', content: 'Tim kami siap mendampingi evaluasi dan optimasi setelah implementasi' },
  ],
};

const sectionState = ref({ ...baseSection });

const getCachedHomeData = () => {
  if (typeof window === 'undefined') return null;
  try { const raw = localStorage.getItem(HOME_STORAGE_KEY); return raw ? JSON.parse(raw) : null; }
  catch (error) { console.warn('Failed to read cached home data', error); return null; }
};

const parse = (data) => {
  if (!data) return null;
  if (typeof data === 'string') { try { return JSON.parse(data); } catch (err) { return null; } }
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
  const source = (props.pageData && Object.keys(props.pageData || {}).length && props.pageData) || cached || {};
  const getField = (obj, key1, key2) => (obj ? obj[key1] || obj[key2] || '' : '');
  const badgeObj = getItemByTag('service_badge22', source)[0] || {};
  const mainObj = getItemByTag('service_main22', source)[0] || {};
  const itemObjs = getItemByTag('service_item22', source);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    items: itemObjs.length > 0
      ? itemObjs.map((item) => ({ icon: getField(item, 'icon', 'iconClass'), title: getField(item, 'title', 'name'), content: getField(item, 'content', 'description') }))
      : baseSection.items,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.service-shell {
  border-color: rgba(126, 119, 140, 0.22);
  background: linear-gradient(140deg, rgba(255, 255, 255, 0.92), rgba(226, 201, 242, 0.12));
}

.service-card {
  border: 1px solid rgba(126, 119, 140, 0.2);
  border-radius: 1.5rem;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(226, 201, 242, 0.14)), linear-gradient(180deg, rgba(242, 165, 22, 0.1), rgba(255, 255, 255, 0));
  box-shadow: 0 18px 34px -30px rgba(13, 13, 13, 0.35);
  transition: all 260ms ease;
}

.service-card:hover {
  transform: translateY(-4px);
  border-color: rgba(217, 149, 67, 0.45);
}

.service-chip {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  border: 1px solid rgba(126, 119, 140, 0.28);
  padding: 0.25rem 0.65rem;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #7e778c;
}
</style>
