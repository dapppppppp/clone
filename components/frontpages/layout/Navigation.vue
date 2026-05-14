<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const navigation = ref([
    {
        menu: 'Home',
        href: '/',
        badge: false
    },
    {
        menu: 'Tentang CHM',
        href: '/#feature-section',
        badge: false
    },
    {
        menu: 'Buat Laporan',
        href: '/#form-section', 
        badge: false
    },
    {
        menu: 'Lacak Laporan',
        href: '/pelacakan',
        badge: false
    },
    {
        menu: 'FAQ',
        href: '/#faq-section', // Akan cocok jika route.path='/' dan route.hash='#faq-section'
        badge: false
    }
]);

// PERBAIKAN: Fungsi ini sekarang memeriksa path dan hash
const isActive = (href: string) => {
    const currentFullPath = route.hash ? route.path + route.hash : route.path;
    return currentFullPath === href;
};
</script>

<template>
    <div class="d-flex flex-lg-row flex-column align-lg-center justify-end w-100 ga-lg-5 ga-4 pa-lg-0 pa-6">
        <div class="d-lg-none d-block mb-4">
            <div class="logo">
                <img
                    src="/images/logos/chm-logo.png"
                    style="width: 18%"
                />
            </div>
        </div>

        <div v-for="(item, i) in navigation" :key="i">
            <div class="d-flex align-center">
                <NuxtLink
                    :to="item.href"
                    :class="[
                        'text-15 font-weight-medium text-decoration-none text-hover-primary d-flex align-center ga-2 px-3 py-lg-1 py-2 lg-w-auto w-100',
                        isActive(item.href) ? 'text-primary' : ''
                    ]"
                >
                    {{ item.menu }}
                    <v-chip v-if="item.badge" rounded="md" class="font-weight-semibold h-23" color="primary" size="small" label> New </v-chip>
                </NuxtLink>
            </div>
        </div>

        <v-btn class="custom-hover-primary bg-primary d-md-none d-flex w-full text-white h-43 px-5 transform-none" flat href="/login">
            <span class="text-white">Log in</span>
        </v-btn>
    </div>
</template>
