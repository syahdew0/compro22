<template>
  <main class="text-slate-900">
    <section id="home" class="ui-band ui-band-hero"><HeroSection :pageData="pageData" /></section>
    <section id="about" class="ui-band ui-band-mint"><AboutSection :pageData="pageData" /></section>
    <section id="properties" class="ui-band ui-band-sand"><CompanyListSection :pageData="pageData" /></section>
    <section id="services" class="ui-band ui-band-mint"><ServicesSection :pageData="pageData" /></section>
    <section id="testimonials" class="ui-band ui-band-sky"><TestimonialsSection :pageData="pageData" /></section>
    <section id="faq" class="ui-band ui-band-mint"><FAQSection :pageData="pageData" /></section>
    <section id="contact" class="ui-band ui-band-sand"><ContactSection :pageData="pageData" /></section>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import API_ENDPOINTS from '@/config/api';
import HeroSection from '@/components/sections/HeroSection.vue';
import AboutSection from '@/components/sections/AboutSection.vue';
import CompanyListSection from '@/components/sections/companyListSection.vue';
import ServicesSection from '@/components/sections/ServicesSection.vue';
import TestimonialsSection from '@/components/sections/TestimonialsSection.vue';
import FAQSection from '@/components/sections/FAQSection.vue';
import ContactSection from '@/components/sections/ContactSection.vue';

const pageData = ref({});
const HOME_PAGE = 'Home';
const HOME_STORAGE_KEY = `customPageData:${HOME_PAGE}`;

const fetchPageData = async () => {
  try {
    const res = await axios.get(API_ENDPOINTS.customPages, { params: { isFrontend: true, page: HOME_PAGE } });
    const payload = res?.data?.data || res?.data || {};
    pageData.value = payload;
    localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn('Failed to fetch custom page data', error);
    const cached = localStorage.getItem(HOME_STORAGE_KEY);
    pageData.value = cached ? JSON.parse(cached) : {};
  }
};

onMounted(fetchPageData);
</script>

<style scoped>
.ui-band-hero { background: transparent; }
.ui-band-mint { background: linear-gradient(180deg, #fcfbfe 0%, #f3ecf8 100%); }
.ui-band-sand { background: linear-gradient(180deg, #fcfbfe 0%, #fff4e6 100%); }
.ui-band-sky { background: linear-gradient(180deg, #fcfbfe 0%, #f4edf9 100%); }
</style>
