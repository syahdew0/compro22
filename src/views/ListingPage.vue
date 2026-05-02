<template>
  <div class="page-shell">
    <section class="page-hero"><div class="section-container"><h1 class="page-hero-title">Listing</h1></div></section>
    <section class="page-section">
      <div class="mb-6 grid gap-3 md:grid-cols-3">
        <select v-model="selectedCategory" class="surface-select"><option :value="null">Semua Kategori</option><option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option></select>
        <select v-model="sortBy" class="surface-select"><option value="newest">Terbaru</option><option value="impact-high">Impact Tertinggi</option><option value="duration-fast">Durasi Tercepat</option></select>
      </div>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="item in paginatedItems" :key="item.post_id" class="card p-4">
          <img :src="item?.post?.thumbnail_url" class="h-48 w-full rounded-xl object-cover" alt="thumb" />
          <h3 class="mt-3 text-lg font-semibold">{{ item?.post?.title }}</h3>
          <p class="mt-1 text-sm text-slate-600">{{ item?.post?.excerpt }}</p>
          <router-link class="mt-4 inline-block btn-primary" :to="`/listing/${item.post_id}`">Detail</router-link>
        </article>
      </div>
      <div class="mt-8 flex gap-2">
        <button class="page-pagination-btn" :disabled="page===1" @click="page--">Prev</button>
        <button class="page-pagination-btn" :disabled="page>=totalPages" @click="page++">Next</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';

const LISTING_TYPE = window.LISTING_TYPE || 1;
const LISTING_DISPLAY_IN = window.LISTING_DISPLAY_IN || 8;

const listings = ref([]);
const categories = ref([{ id: null, name: 'Semua' }]);
const selectedCategory = ref(null);
const sortBy = ref('newest');
const page = ref(1);
const pageSize = 9;

const getValueByTags = (listing, tags) => {
  const values = listing?.values || [];
  const row = values.find((item) => tags.includes((item?.tag_name || '').toLowerCase()));
  return row?.value ?? '';
};
const toNumber = (raw) => {
  if (raw === null || raw === undefined) return 0;
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  const normalized = String(raw).replace(',', '.');
  const match = normalized.match(/-?\d+(\.\d+)?/);
  return match ? parseFloat(match[0]) : 0;
};
const getImpactScore = (listing) => toNumber(getValueByTags(listing, ['impact', 'dampak', 'impact_score', 'dampak_utama', 'hasil'])) || toNumber(listing?.price) || 0;
const getDurationInDays = (listing) => {
  const durationRaw = getValueByTags(listing, ['durasi', 'duration', 'project_duration', 'lama_proyek']);
  if (!durationRaw) return Number.MAX_SAFE_INTEGER;
  const value = toNumber(durationRaw);
  const text = String(durationRaw).toLowerCase();
  if (!value) return Number.MAX_SAFE_INTEGER;
  if (text.includes('tahun')) return value * 365;
  if (text.includes('minggu')) return value * 7;
  if (text.includes('hari')) return value;
  return value * 30;
};
const getListingTimestamp = (listing) => new Date(listing?.updated_at || listing?.created_at || listing?.post?.updated_at || listing?.post?.created_at || 0).getTime();

const fetchCategories = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, { params: { listing_type: LISTING_TYPE } });
    const data = response.data.data || response.data || [];
    const categoriesMap = {};
    data.filter((listing) => listing.listing_type === LISTING_TYPE).forEach((listing) => {
      (listing.post?.categories || []).forEach((cat) => {
        if (cat.display_in === LISTING_DISPLAY_IN) categoriesMap[cat.id] = { id: cat.id, name: cat.name, slug: cat.slug };
      });
    });
    categories.value = [{ id: null, name: 'Semua' }, ...Object.values(categoriesMap)];
  } catch (error) {
    console.error('Error fetching categories:', error);
  }
};

const fetchListings = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.listings, { params: { listing_type: LISTING_TYPE } });
    const data = response?.data?.data || response?.data || [];
    listings.value = data.filter((listing) => listing.listing_type === LISTING_TYPE);
  } catch (error) {
    console.warn('Failed to fetch listings', error);
  }
};

const filteredSorted = computed(() => {
  let data = [...listings.value];
  if (selectedCategory.value) data = data.filter((l) => (l.post?.categories || []).some((c) => c.id === selectedCategory.value));
  if (sortBy.value === 'newest') data.sort((a, b) => getListingTimestamp(b) - getListingTimestamp(a));
  if (sortBy.value === 'impact-high') data.sort((a, b) => getImpactScore(b) - getImpactScore(a));
  if (sortBy.value === 'duration-fast') data.sort((a, b) => getDurationInDays(a) - getDurationInDays(b));
  return data;
});
const totalPages = computed(() => Math.max(1, Math.ceil(filteredSorted.value.length / pageSize)));
const paginatedItems = computed(() => filteredSorted.value.slice((page.value - 1) * pageSize, page.value * pageSize));
watch([selectedCategory, sortBy], () => { page.value = 1; });

onMounted(async () => {
  await Promise.all([fetchCategories(), fetchListings()]);
});
</script>
