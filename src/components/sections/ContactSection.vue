<template>
  <section class="section-container">
    <div class="contact-shell relative overflow-hidden rounded-[2rem] p-6 md:p-10">
      <div class="absolute inset-0 bg-gradient-to-br from-white via-[#E2C9F2]/20 to-[#F2A516]/15"></div>
      <div class="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#E2C9F2]/30 blur-3xl"></div>
      <div class="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#D99543]/25 blur-3xl"></div>

      <div class="relative">
        <div class="contact-main-card mb-6 p-7 md:p-8">
          <div class="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span class="section-kicker">{{ sectionState.badge }}</span>
              <h2 class="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">{{ sectionState.title }}</h2>
              <p class="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">{{ sectionState.subtitle }}</p>
            </div>
          </div>
          <router-link to="/contact" class="btn-primary mt-7">
            Hubungi Sekarang <i class="fas fa-arrow-right text-sm"></i>
          </router-link>
        </div>

        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div v-for="(info, index) in sectionState.contactInfo" :key="index" class="contact-info-card p-5 md:p-6">
            <div class="flex items-start gap-4">
              <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#7E778C] to-[#0D0D0D] text-white">
                <i :class="info.icon || 'fas fa-info'" class="text-lg"></i>
              </div>
              <div class="min-w-0">
                <h3 class="font-bold text-slate-900">{{ info.title }}</h3>
                <a v-if="info.link || info.Link" :href="info.link || info.Link" class="mt-1 block break-all text-slate-600 transition-colors hover:text-[#7E778C]">{{ info.link || info.Link }}</a>
                <p v-else class="mt-1 text-slate-600">{{ info.content }}</p>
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
const props = defineProps({ pageData: { type: Object, default: () => ({}) } });

const baseSection = {
  badge: 'Hubungi Kami',
  title: 'Mari Diskusikan Kebutuhan Bisnis Anda',
  subtitle: 'Hubungi kami untuk konsultasi awal dan temukan solusi paling tepat untuk perusahaan Anda',
  contactInfo: [
    { icon: 'fas fa-phone', title: 'Telepon', link: 'tel:+6281234567890' },
    { icon: 'fas fa-envelope', title: 'Email', link: 'mailto:hello@companyprofile.com' },
    { icon: 'fas fa-map-marker-alt', title: 'Alamat', content: 'Jakarta, Indonesia' },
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
  const badgeObj = getItemByTag('contact_home_badge22', source)[0] || {};
  const mainObj = getItemByTag('contact_home_main22', source)[0] || {};
  const infoObjs = getItemByTag('contact_home_info22', source);
  sectionState.value = {
    badge: getField(badgeObj, 'title', 'content') || baseSection.badge,
    title: getField(mainObj, 'title', 'heading') || baseSection.title,
    subtitle: getField(mainObj, 'content', 'subtitle') || baseSection.subtitle,
    contactInfo: infoObjs.length > 0
      ? infoObjs.map((info) => ({ icon: getField(info, 'icon', 'iconClass'), title: getField(info, 'title', 'name'), link: getField(info, 'link', 'Link'), content: getField(info, 'content', 'description') }))
      : baseSection.contactInfo,
  };
};

watch(() => props.pageData, () => applyContentFromProps(), { deep: true, immediate: true });
onMounted(() => { applyContentFromProps(); });
</script>

<style scoped>
.contact-shell {
  border: 1px solid rgba(126, 119, 140, 0.32);
  box-shadow: 0 22px 56px -42px rgba(13, 13, 13, 0.3);
}

.contact-main-card {
  border: 1px solid rgba(126, 119, 140, 0.24);
  border-radius: 1.5rem;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(5px);
}

.contact-info-card {
  border: 1px solid rgba(148, 163, 184, 0.24);
  border-radius: 1.25rem;
  background: rgba(255, 255, 255, 0.92);
  transition: all 240ms ease;
}

.contact-info-card:hover {
  transform: translateY(-3px);
  border-color: rgba(217, 149, 67, 0.45);
}
</style>
