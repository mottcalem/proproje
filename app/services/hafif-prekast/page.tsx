"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Images,
  ZoomIn,
  Layers,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// VERİ YAPISI
// Fotoğrafları public/images/prodekor/{is-adi}/ klasörüne koy
// coverImage ve images dizisindeki yolları buna göre güncelle
// ─────────────────────────────────────────────────────────────────────────────
interface Project {
  id: string;
  title: string;
  location: string;
  year: string;
  description: string;
  coverImage: string;  // örn: "/images/prodekor/villa-1/cover.jpg"
  images: string[];    // örn: ["/images/prodekor/villa-1/1.jpg", ...]
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Artstyle",
    location: "İstanbul",
    year: "2024",
    description: "Artstyle Projesi",
    coverImage: "/images/hafif_prekast/artstyle/1.jpg",
    images: [
      "/images/hafif_prekast/artstyle/1.jpg",
      "/images/hafif_prekast/artstyle/2.jpg",
      "/images/hafif_prekast/artstyle/3.jpg",
      "/images/hafif_prekast/artstyle/4.jpg",
      "/images/hafif_prekast/artstyle/5.jpg",
      "/images/hafif_prekast/artstyle/6.jpg",
      "/images/hafif_prekast/artstyle/7.jpg",
      "/images/hafif_prekast/artstyle/8.jpg",
      "/images/hafif_prekast/artstyle/9.jpg",
      "/images/hafif_prekast/artstyle/10.jpg",
      "/images/hafif_prekast/artstyle/11.jpg",
      "/images/hafif_prekast/artstyle/12.jpg",
    ],
    featured: false,
  },
  {
    id: "2",
    title: "Berrak Fırın",
    location: "İstanbul",
    year: "2024",
    description: "Berrak Fırın Projesi",
    coverImage: "/images/hafif_prekast/berrakfirin/1.jpg",
    images: [
      "/images/hafif_prekast/berrakfirin/1.jpg",
      "/images/hafif_prekast/berrakfirin/2.jpg",
      "/images/hafif_prekast/berrakfirin/3.jpg",
      "/images/hafif_prekast/berrakfirin/4.jpg",
      "/images/hafif_prekast/berrakfirin/5.jpg",
      "/images/hafif_prekast/berrakfirin/6.jpg",
      "/images/hafif_prekast/berrakfirin/7.jpg",
      "/images/hafif_prekast/berrakfirin/8.jpg",
      "/images/hafif_prekast/berrakfirin/9.jpg",
      "/images/hafif_prekast/berrakfirin/10.jpg",
      "/images/hafif_prekast/berrakfirin/11.jpg",
    ],
    featured: false,
  },
  {
    id: "3",
    title: "Bi Tutam",
    location: "İstanbul",
    year: "2024",
    description: "Bi Tutam Projesi",
    coverImage: "/images/hafif_prekast/bitutam/1.jpg",
    images: [
      "/images/hafif_prekast/bitutam/1.jpg",
      "/images/hafif_prekast/bitutam/2.jpg",
      "/images/hafif_prekast/bitutam/3.jpg",
      "/images/hafif_prekast/bitutam/4.jpg",
      "/images/hafif_prekast/bitutam/5.jpg",
      "/images/hafif_prekast/bitutam/6.jpg",
    ],
    featured: false,
  },
  {
    id: "4",
    title: "Çankırı tuz mağarası Projesi",
    location: "İstanbul",
    year: "2024",
    description: "Çankırı Tuz Mağarası",
    coverImage: "/images/hafif_prekast/cankiri_tuz_magarasi/1.jpg",
    images: [
      "/images/hafif_prekast/cankiri_tuz_magarasi/1.jpg",
      "/images/hafif_prekast/cankiri_tuz_magarasi/2.jpg",
      "/images/hafif_prekast/cankiri_tuz_magarasi/3.jpg",
      "/images/hafif_prekast/cankiri_tuz_magarasi/4.jpg",
      "/images/hafif_prekast/cankiri_tuz_magarasi/5.jpg",
      "/images/hafif_prekast/cankiri_tuz_magarasi/6.jpg",
    ],
    featured: false,
  },
  {
    id: "5",
    title: "Cem Bey",
    location: "İstanbul",
    year: "2024",
    description: "Cem Bey Projesi",
    coverImage: "/images/hafif_prekast/cembey/1.jpg",
    images: [
      "/images/hafif_prekast/cembey/1.jpg",
      "/images/hafif_prekast/cembey/2.jpg",
      "/images/hafif_prekast/cembey/3.jpg",
      "/images/hafif_prekast/cembey/4.jpg",
      "/images/hafif_prekast/cembey/5.jpg",
      "/images/hafif_prekast/cembey/6.jpg",
      "/images/hafif_prekast/cembey/7.jpg",
      "/images/hafif_prekast/cembey/8.jpg",
      "/images/hafif_prekast/cembey/9.jpg",
      "/images/hafif_prekast/cembey/10.jpg",
      "/images/hafif_prekast/cembey/11.jpg",
      "/images/hafif_prekast/cembey/12.jpg",
      "/images/hafif_prekast/cembey/13.jpg",
      "/images/hafif_prekast/cembey/14.jpg",
      "/images/hafif_prekast/cembey/15.jpg",
      "/images/hafif_prekast/cembey/16.jpg",
      "/images/hafif_prekast/cembey/17.jpg",
      "/images/hafif_prekast/cembey/18.jpg",
      "/images/hafif_prekast/cembey/19.jpg",
      "/images/hafif_prekast/cembey/20.jpg",
      "/images/hafif_prekast/cembey/21.jpg",
      "/images/hafif_prekast/cembey/22.jpg",
      "/images/hafif_prekast/cembey/23.jpg",
      "/images/hafif_prekast/cembey/24.jpg",
      "/images/hafif_prekast/cembey/25.jpg",
      "/images/hafif_prekast/cembey/26.jpg",
      "/images/hafif_prekast/cembey/27.jpg",
      "/images/hafif_prekast/cembey/28.jpg",
      "/images/hafif_prekast/cembey/29.jpg",
      "/images/hafif_prekast/cembey/30.jpg",
    ],
    featured: false,
  },

  {
    id: "6",
    title: "Fatih Kemahlı",
    location: "İstanbul",
    year: "2024",
    description: "Fatih Kemahlı Projesi",
    coverImage: "/images/hafif_prekast/fatih_kemahli/1.jpg",
    images: [
      "/images/hafif_prekast/fatih_kemahli/1.jpg",
      "/images/hafif_prekast/fatih_kemahli/2.jpg",
      "/images/hafif_prekast/fatih_kemahli/3.jpg",
      "/images/hafif_prekast/fatih_kemahli/4.jpg",
      "/images/hafif_prekast/fatih_kemahli/5.jpg",
      "/images/hafif_prekast/fatih_kemahli/6.jpg",
      "/images/hafif_prekast/fatih_kemahli/7.jpg",
      "/images/hafif_prekast/fatih_kemahli/8.jpg",
      "/images/hafif_prekast/fatih_kemahli/9.jpg",
      "/images/hafif_prekast/fatih_kemahli/10.jpg",
      "/images/hafif_prekast/fatih_kemahli/11.jpg",
      "/images/hafif_prekast/fatih_kemahli/12.jpg",
      "/images/hafif_prekast/fatih_kemahli/13.jpg",
    ],
    featured: false,
  },

  {
    id: "7",
    title: "Fuarlar",
    location: "İstanbul",
    year: "2024",
    description: "Fuar Projeleri",
    coverImage: "/images/hafif_prekast/fuarlar/1.jpg",
    images: [
      "/images/hafif_prekast/fuarlar/1.jpg",
      "/images/hafif_prekast/fuarlar/2.jpg",
      "/images/hafif_prekast/fuarlar/3.jpg",
      "/images/hafif_prekast/fuarlar/4.jpg",
      "/images/hafif_prekast/fuarlar/5.jpg",
      "/images/hafif_prekast/fuarlar/6.jpg",
      "/images/hafif_prekast/fuarlar/7.jpg",
      "/images/hafif_prekast/fuarlar/8.jpg",
      "/images/hafif_prekast/fuarlar/9.jpg",
      "/images/hafif_prekast/fuarlar/10.jpg",
      "/images/hafif_prekast/fuarlar/11.jpg",
      "/images/hafif_prekast/fuarlar/12.jpg",
      "/images/hafif_prekast/fuarlar/13.jpg",
      "/images/hafif_prekast/fuarlar/14.jpg",
      "/images/hafif_prekast/fuarlar/15.jpg",
      "/images/hafif_prekast/fuarlar/16.jpg",
      "/images/hafif_prekast/fuarlar/17.jpg",
      "/images/hafif_prekast/fuarlar/18.jpg",
    ],
    featured: false,
  },

  {
    id: "8",
    title: "Halit Başbuğ",
    location: "İstanbul",
    year: "2024",
    description: "Halit Başbuğ Projesi",
    coverImage: "/images/hafif_prekast/halit_basbug/1.jpg",
    images: [
      "/images/hafif_prekast/halit_basbug/1.jpg",
      "/images/hafif_prekast/halit_basbug/2.jpg",
      "/images/hafif_prekast/halit_basbug/3.jpg",
      "/images/hafif_prekast/halit_basbug/4.jpg",
      "/images/hafif_prekast/halit_basbug/5.jpg",
      "/images/hafif_prekast/halit_basbug/6.jpg",
      "/images/hafif_prekast/halit_basbug/7.jpg",
      "/images/hafif_prekast/halit_basbug/8.jpg",
      "/images/hafif_prekast/halit_basbug/9.jpg",
      "/images/hafif_prekast/halit_basbug/10.jpg",
      "/images/hafif_prekast/halit_basbug/11.jpg",
      "/images/hafif_prekast/halit_basbug/12.jpg",
      "/images/hafif_prekast/halit_basbug/13.jpg",
    ],
    featured: false,
  },

  {
    id: "9",
    title: "Ham Rasimler",
    location: "İstanbul",
    year: "2024",
    description: "Ham RasimLER",
    coverImage: "/images/hafif_prekast/ham_rasim/1.jpg",
    images: [
      "/images/hafif_prekast/ham_rasim/1.jpg",
      "/images/hafif_prekast/ham_rasim/2.jpg",
      "/images/hafif_prekast/ham_rasim/3.jpg",
      "/images/hafif_prekast/ham_rasim/4.jpg",
      "/images/hafif_prekast/ham_rasim/5.jpg",
      "/images/hafif_prekast/ham_rasim/6.jpg",
      "/images/hafif_prekast/ham_rasim/7.jpg",
      "/images/hafif_prekast/ham_rasim/8.jpg",
      "/images/hafif_prekast/ham_rasim/9.jpg",
      "/images/hafif_prekast/ham_rasim/10.jpg",
      "/images/hafif_prekast/ham_rasim/11.jpg",
      "/images/hafif_prekast/ham_rasim/12.jpg",
      "/images/hafif_prekast/ham_rasim/13.jpg",
      "/images/hafif_prekast/ham_rasim/14.jpg",
      "/images/hafif_prekast/ham_rasim/15.jpg",
      "/images/hafif_prekast/ham_rasim/16.jpg",
      "/images/hafif_prekast/ham_rasim/17.jpg",
      "/images/hafif_prekast/ham_rasim/18.jpg",
      "/images/hafif_prekast/ham_rasim/19.jpg",
      "/images/hafif_prekast/ham_rasim/20.jpg",
      "/images/hafif_prekast/ham_rasim/21.jpg",
      "/images/hafif_prekast/ham_rasim/22.jpg",
      "/images/hafif_prekast/ham_rasim/23.jpg",
      "/images/hafif_prekast/ham_rasim/24.jpg",
      "/images/hafif_prekast/ham_rasim/25.jpg",
      "/images/hafif_prekast/ham_rasim/26.jpg",
      "/images/hafif_prekast/ham_rasim/27.jpg",
      "/images/hafif_prekast/ham_rasim/28.jpg",
      "/images/hafif_prekast/ham_rasim/29.jpg",
      "/images/hafif_prekast/ham_rasim/30.jpg",
      "/images/hafif_prekast/ham_rasim/31.jpg",
      "/images/hafif_prekast/ham_rasim/32.jpg",
      "/images/hafif_prekast/ham_rasim/33.jpg",
      "/images/hafif_prekast/ham_rasim/34.jpg",
      "/images/hafif_prekast/ham_rasim/35.jpg",
      "/images/hafif_prekast/ham_rasim/36.jpg",
      "/images/hafif_prekast/ham_rasim/37.jpg",
      "/images/hafif_prekast/ham_rasim/38.jpg",
      "/images/hafif_prekast/ham_rasim/39.jpg",
      "/images/hafif_prekast/ham_rasim/40.jpg",
      "/images/hafif_prekast/ham_rasim/41.jpg",
      "/images/hafif_prekast/ham_rasim/42.jpg",
      "/images/hafif_prekast/ham_rasim/43.jpg",
      "/images/hafif_prekast/ham_rasim/44.jpg",
      "/images/hafif_prekast/ham_rasim/45.jpg",
      "/images/hafif_prekast/ham_rasim/46.jpg",
      "/images/hafif_prekast/ham_rasim/47.jpg",
      "/images/hafif_prekast/ham_rasim/48.jpg",
      "/images/hafif_prekast/ham_rasim/49.jpg",
      "/images/hafif_prekast/ham_rasim/50.jpg",
      "/images/hafif_prekast/ham_rasim/51.jpg",
      "/images/hafif_prekast/ham_rasim/52.jpg",
      "/images/hafif_prekast/ham_rasim/53.jpg",
      "/images/hafif_prekast/ham_rasim/54.jpg",
      "/images/hafif_prekast/ham_rasim/55.jpg",
      "/images/hafif_prekast/ham_rasim/56.jpg",
      "/images/hafif_prekast/ham_rasim/57.jpg",
      "/images/hafif_prekast/ham_rasim/58.jpg",
      "/images/hafif_prekast/ham_rasim/59.jpg",
      "/images/hafif_prekast/ham_rasim/60.jpg",
      "/images/hafif_prekast/ham_rasim/61.jpg",
      "/images/hafif_prekast/ham_rasim/62.jpg",
      "/images/hafif_prekast/ham_rasim/63.jpg",
      "/images/hafif_prekast/ham_rasim/64.jpg",
      "/images/hafif_prekast/ham_rasim/65.jpg",
      "/images/hafif_prekast/ham_rasim/66.jpg",
      "/images/hafif_prekast/ham_rasim/67.jpg",
    ],
    featured: false,
  },

  {
    id: "10",
    title: "İncek Beverly",
    location: "Ankara",
    year: "2024",
    description: "İncek Beverly Projesi",
    coverImage: "/images/hafif_prekast/incek_beverly/1.jpg",
    images: [
      "/images/hafif_prekast/incek_beverly/1.jpg",
      "/images/hafif_prekast/incek_beverly/2.jpg",
      "/images/hafif_prekast/incek_beverly/3.jpg",
      "/images/hafif_prekast/incek_beverly/4.jpg",
      "/images/hafif_prekast/incek_beverly/5.jpg",
      "/images/hafif_prekast/incek_beverly/6.jpg",
      "/images/hafif_prekast/incek_beverly/7.jpg",
      "/images/hafif_prekast/incek_beverly/8.jpg",
      "/images/hafif_prekast/incek_beverly/9.jpg",
      "/images/hafif_prekast/incek_beverly/10.jpg",
      "/images/hafif_prekast/incek_beverly/11.jpg",
      "/images/hafif_prekast/incek_beverly/12.jpg",
      "/images/hafif_prekast/incek_beverly/13.jpg",
      "/images/hafif_prekast/incek_beverly/14.jpg",
      "/images/hafif_prekast/incek_beverly/15.jpg",
      "/images/hafif_prekast/incek_beverly/16.jpg",
      "/images/hafif_prekast/incek_beverly/17.jpg",
      "/images/hafif_prekast/incek_beverly/18.jpg",
      "/images/hafif_prekast/incek_beverly/19.jpg",
      "/images/hafif_prekast/incek_beverly/20.jpg",
      "/images/hafif_prekast/incek_beverly/21.jpg",
      "/images/hafif_prekast/incek_beverly/22.jpg",
      "/images/hafif_prekast/incek_beverly/23.jpg",
      "/images/hafif_prekast/incek_beverly/24.jpg",
      "/images/hafif_prekast/incek_beverly/25.jpg",
      "/images/hafif_prekast/incek_beverly/26.jpg",
      "/images/hafif_prekast/incek_beverly/27.jpg",
      "/images/hafif_prekast/incek_beverly/28.jpg",
      "/images/hafif_prekast/incek_beverly/29.jpg",
      "/images/hafif_prekast/incek_beverly/30.jpg",
      "/images/hafif_prekast/incek_beverly/31.jpg",
      "/images/hafif_prekast/incek_beverly/32.jpg",
      "/images/hafif_prekast/incek_beverly/33.jpg",
      "/images/hafif_prekast/incek_beverly/34.jpg",
      "/images/hafif_prekast/incek_beverly/35.jpg",
      "/images/hafif_prekast/incek_beverly/36.jpg",
      "/images/hafif_prekast/incek_beverly/37.jpg",
      "/images/hafif_prekast/incek_beverly/38.jpg",
    ],
    featured: false,
  },

  {
    id: "11",
    title: "Ka Yapı Okmeydanı",
    location: "İstanbul",
    year: "2024",
    description: "Ka Yapı Okmeydanı Projesi",
    coverImage: "/images/hafif_prekast/ka_yapi_okmeydani/1.jpg",
    images: [
      "/images/hafif_prekast/ka_yapi_okmeydani/1.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/2.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/3.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/4.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/5.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/6.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/7.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/8.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/9.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/10.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/11.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/12.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/13.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/14.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/15.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/16.jpg",
      "/images/hafif_prekast/ka_yapi_okmeydani/17.jpg",
    ],
    featured: false,
  },

  {
    id: "12",
    title: "Köskeroğlu",
    location: "İstanbul",
    year: "2024",
    description: "Köşkeroğlu Projesi",
    coverImage: "/images/hafif_prekast/koskeroglu/1.jpg",
    images: [
      "/images/hafif_prekast/koskeroglu/1.jpg",
      "/images/hafif_prekast/koskeroglu/2.jpg",
      "/images/hafif_prekast/koskeroglu/3.jpg",
      "/images/hafif_prekast/koskeroglu/4.jpg",
      "/images/hafif_prekast/koskeroglu/5.jpg",
      "/images/hafif_prekast/koskeroglu/6.jpg",
      "/images/hafif_prekast/koskeroglu/7.jpg",
      "/images/hafif_prekast/koskeroglu/8.jpg",
      "/images/hafif_prekast/koskeroglu/9.jpg",
      "/images/hafif_prekast/koskeroglu/10.jpg",
    ],
    featured: false,
  },

  {
    id: "13",
    title: "Pelikan 9",
    location: "İstanbul",
    year: "2024",
    description: "Pelikan 9 Projesi",
    coverImage: "/images/hafif_prekast/pelikan9/1.jpg",
    images: [
      "/images/hafif_prekast/pelikan9/1.jpg",
      "/images/hafif_prekast/pelikan9/2.jpg",
      "/images/hafif_prekast/pelikan9/3.jpg",
      "/images/hafif_prekast/pelikan9/4.jpg",
      "/images/hafif_prekast/pelikan9/5.jpg",
      "/images/hafif_prekast/pelikan9/6.jpg",
      "/images/hafif_prekast/pelikan9/7.jpg",
      "/images/hafif_prekast/pelikan9/8.jpg",
      "/images/hafif_prekast/pelikan9/9.jpg",
      "/images/hafif_prekast/pelikan9/10.jpg",
    ],
    featured: false,
  },

  {
    id: "14",
    title: "Pelikan 29",
    location: "İstanbul",
    year: "2024",
    description: "Pelikan 29 Projesi",
    coverImage: "/images/hafif_prekast/pelikan29/1.jpg",
    images: [
      "/images/hafif_prekast/pelikan29/1.jpg",
      "/images/hafif_prekast/pelikan29/2.jpg",
      "/images/hafif_prekast/pelikan29/3.jpg",
      "/images/hafif_prekast/pelikan29/4.jpg",
      "/images/hafif_prekast/pelikan29/5.jpg",
      "/images/hafif_prekast/pelikan29/6.jpg",
      "/images/hafif_prekast/pelikan29/7.jpg",
      "/images/hafif_prekast/pelikan29/8.jpg",
      "/images/hafif_prekast/pelikan29/9.jpg",
      "/images/hafif_prekast/pelikan29/10.jpg",
    ],
    featured: false,
  },

  {
    id: "15",
    title: "Proje",
    location: "İstanbul",
    year: "2024",
    description: "Proje Uygulaması",
    coverImage: "/images/hafif_prekast/proje/1.jpg",
    images: [
      "/images/hafif_prekast/proje/1.jpg",
      "/images/hafif_prekast/proje/2.jpg",
      "/images/hafif_prekast/proje/3.jpg",
      "/images/hafif_prekast/proje/4.jpg",
      "/images/hafif_prekast/proje/5.jpg",
    ],
    featured: false,
  },

  {
    id: "16",
    title: "Sarıyer Ekrem Bey",
    location: "İstanbul",
    year: "2024",
    description: "Sarıyer Ekrem Bey Projesi",
    coverImage: "/images/hafif_prekast/sariyer_ekrem_bey/1.jpg",
    images: [
      "/images/hafif_prekast/sariyer_ekrem_bey/1.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/2.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/3.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/4.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/5.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/6.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/7.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/8.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/9.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/10.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/11.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/12.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/13.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/14.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/15.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/16.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/17.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/18.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/19.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/20.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/21.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/22.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/23.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/24.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/25.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/26.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/27.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/28.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/29.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/30.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/31.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/32.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/33.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/34.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/35.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/36.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/37.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/38.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/39.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/40.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/41.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/42.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/43.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/44.jpg",
      "/images/hafif_prekast/sariyer_ekrem_bey/45.jpg",
    ],
    featured: false,
  },

  {
    id: "17",
    title: "Selimpaşa Ekrem Bey",
    location: "İstanbul",
    year: "2024",
    description: "Selimpaşa Ekrem Bey Projesi",
    coverImage: "/images/hafif_prekast/selimpasa_ekrem_bey/1.jpg",
    images: [
      "/images/hafif_prekast/selimpasa_ekrem_bey/1.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/2.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/3.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/4.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/5.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/6.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/7.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/8.jpg",
      "/images/hafif_prekast/selimpasa_ekrem_bey/9.jpg",
    ],
    featured: false,
  },

  {
    id: "18",
    title: "Serkan Bey",
    location: "İstanbul",
    year: "2024",
    description: "Serkan Bey Projesi",
    coverImage: "/images/hafif_prekast/serkan_bey/1.jpg",
    images: [
      "/images/hafif_prekast/serkan_bey/1.jpg",
      "/images/hafif_prekast/serkan_bey/2.jpg",
      "/images/hafif_prekast/serkan_bey/3.jpg",
      "/images/hafif_prekast/serkan_bey/4.jpg",
      "/images/hafif_prekast/serkan_bey/5.jpg",
      "/images/hafif_prekast/serkan_bey/6.jpg",
      "/images/hafif_prekast/serkan_bey/7.jpg",
      "/images/hafif_prekast/serkan_bey/8.jpg",
      "/images/hafif_prekast/serkan_bey/9.jpg",
      "/images/hafif_prekast/serkan_bey/10.jpg",
      "/images/hafif_prekast/serkan_bey/11.jpg",
      "/images/hafif_prekast/serkan_bey/12.jpg",
      "/images/hafif_prekast/serkan_bey/13.jpg",
      "/images/hafif_prekast/serkan_bey/14.jpg",
      "/images/hafif_prekast/serkan_bey/15.jpg",
      "/images/hafif_prekast/serkan_bey/16.jpg",
      "/images/hafif_prekast/serkan_bey/17.jpg",
      "/images/hafif_prekast/serkan_bey/18.jpg",
      "/images/hafif_prekast/serkan_bey/19.jpg",
      "/images/hafif_prekast/serkan_bey/20.jpg",
      "/images/hafif_prekast/serkan_bey/21.jpg",
      "/images/hafif_prekast/serkan_bey/22.jpg",
      "/images/hafif_prekast/serkan_bey/23.jpg",
      "/images/hafif_prekast/serkan_bey/24.jpg",
      "/images/hafif_prekast/serkan_bey/25.jpg",
      "/images/hafif_prekast/serkan_bey/26.jpg",
      "/images/hafif_prekast/serkan_bey/27.jpg",
      "/images/hafif_prekast/serkan_bey/28.jpg",
      "/images/hafif_prekast/serkan_bey/29.jpg",
      "/images/hafif_prekast/serkan_bey/30.jpg",
      "/images/hafif_prekast/serkan_bey/31.jpg",
      "/images/hafif_prekast/serkan_bey/32.jpg",
      "/images/hafif_prekast/serkan_bey/33.jpg",
      "/images/hafif_prekast/serkan_bey/34.jpg",
      "/images/hafif_prekast/serkan_bey/35.jpg",
      "/images/hafif_prekast/serkan_bey/36.jpg",
      "/images/hafif_prekast/serkan_bey/37.jpg",
    ],
    featured: false,
  },

  {
    id: "19",
    title: "Seyidoğlu",
    location: "İstanbul",
    year: "2024",
    description: "Seyidoğlu Projesi",
    coverImage: "/images/hafif_prekast/seyidoglu/1.jpg",
    images: [
      "/images/hafif_prekast/seyidoglu/1.jpg",
      "/images/hafif_prekast/seyidoglu/2.jpg",
      "/images/hafif_prekast/seyidoglu/3.jpg",
      "/images/hafif_prekast/seyidoglu/4.jpg",
      "/images/hafif_prekast/seyidoglu/5.jpg",
      "/images/hafif_prekast/seyidoglu/6.jpg",
      "/images/hafif_prekast/seyidoglu/7.jpg",
      "/images/hafif_prekast/seyidoglu/8.jpg",
      "/images/hafif_prekast/seyidoglu/9.jpg",
      "/images/hafif_prekast/seyidoglu/10.jpg",
      "/images/hafif_prekast/seyidoglu/11.jpg",
      "/images/hafif_prekast/seyidoglu/12.jpg",
      "/images/hafif_prekast/seyidoglu/13.jpg",
      "/images/hafif_prekast/seyidoglu/14.jpg",
    ],
    featured: false,
  },

  {
    id: "20",
    title: "Şile",
    location: "İstanbul",
    year: "2024",
    description: "Şile Projesi",
    coverImage: "/images/hafif_prekast/sile/1.jpg",
    images: [
      "/images/hafif_prekast/sile/1.jpg",
    ],
    featured: false,
  },

  {
    id: "21",
    title: "Zeray Country",
    location: "Kocaeli",
    year: "2024",
    description: "Zeray Country Projesi",
    coverImage: "/images/hafif_prekast/zeray_country/1.jpg",
    images: [
      "/images/hafif_prekast/zeray_country/1.jpg",
      "/images/hafif_prekast/zeray_country/2.jpg",
      "/images/hafif_prekast/zeray_country/3.jpg",
      "/images/hafif_prekast/zeray_country/4.jpg",
      "/images/hafif_prekast/zeray_country/5.jpg",
      "/images/hafif_prekast/zeray_country/6.jpg",
      "/images/hafif_prekast/zeray_country/7.jpg",
      "/images/hafif_prekast/zeray_country/8.jpg",
      "/images/hafif_prekast/zeray_country/9.jpg",
      "/images/hafif_prekast/zeray_country/10.jpg",
      "/images/hafif_prekast/zeray_country/11.jpg",
      "/images/hafif_prekast/zeray_country/12.jpg",
      "/images/hafif_prekast/zeray_country/13.jpg",
      "/images/hafif_prekast/zeray_country/14.jpg",
      "/images/hafif_prekast/zeray_country/15.jpg",
      "/images/hafif_prekast/zeray_country/16.jpg",
      "/images/hafif_prekast/zeray_country/17.jpg",
      "/images/hafif_prekast/zeray_country/18.jpg",
      "/images/hafif_prekast/zeray_country/19.jpg",
      "/images/hafif_prekast/zeray_country/20.jpg",
      "/images/hafif_prekast/zeray_country/21.jpg",
      "/images/hafif_prekast/zeray_country/22.jpg",
      "/images/hafif_prekast/zeray_country/23.jpg",
      "/images/hafif_prekast/zeray_country/24.jpg",
      "/images/hafif_prekast/zeray_country/25.jpg",
      "/images/hafif_prekast/zeray_country/26.jpg",
    ],
    featured: false,
  },

];

// ─────────────────────────────────────────────────────────────────────────────
// LIGHTBOX
// ─────────────────────────────────────────────────────────────────────────────
function Lightbox({
  project,
  startIndex,
  onClose,
}: {
  project: Project;
  startIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);
  const total = project.images.length;

  const goPrev = useCallback(
    () => setIdx((i) => (i - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setIdx((i) => (i + 1) % total),
    [total]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ backgroundColor: "rgba(14,16,18,0.98)" }}
    >
      {/* ── Top bar ── */}
      <div
        className="flex items-center justify-between px-6 py-4 shrink-0"
        style={{ borderBottom: "1px solid #2E3138" }}
      >
        <div>
          <p className="text-sm font-black" style={{ color: "#F0EDE8" }}>
            {project.title}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#8A8F98" }}>
            {project.location} · {project.year}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Counter */}
          <span
            className="text-xs font-bold tabular-nums px-3 py-1"
            style={{ backgroundColor: "#22262C", color: "#C8964F", border: "1px solid #2E3138" }}
          >
            {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 flex items-center justify-center transition-all duration-150"
            style={{ border: "1px solid #2E3138", color: "#8A8F98" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8964F"; e.currentTarget.style.color = "#C8964F"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2E3138"; e.currentTarget.style.color = "#8A8F98"; }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* ── Main image area ── */}
      <div className="flex-1 relative flex items-center justify-center px-16 py-6 min-h-0">
        {/* Image */}
        <div className="relative w-full h-full max-w-5xl max-h-full">
          <Image
            key={idx}
            src={project.images[idx]}
            alt={`${project.title} fotoğraf ${idx + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 80vw"
          />
        </div>

        {/* Prev button */}
        <button
          onClick={goPrev}
          aria-label="Önceki fotoğraf"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center transition-all duration-150"
          style={{ backgroundColor: "#1C1F24", border: "1px solid #2E3138", color: "#8A8F98" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#C8964F"; e.currentTarget.style.color = "#C8964F"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2E3138"; e.currentTarget.style.color = "#8A8F98"; }}
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next button */}
        <button
          onClick={goNext}
          aria-label="Sonraki fotoğraf"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center transition-all duration-150"
          style={{ backgroundColor: "#C8964F", border: "1px solid #C8964F", color: "#1C1F24" }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#D9A85E"; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "#C8964F"; }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* ── Thumbnail strip ── */}
      <div
        className="shrink-0 px-6 py-4 flex items-center gap-2 overflow-x-auto"
        style={{ borderTop: "1px solid #2E3138", backgroundColor: "#1C1F24" }}
      >
        {project.images.map((img, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Fotoğraf ${i + 1}`}
            className="relative shrink-0 overflow-hidden transition-all duration-150"
            style={{
              width: "72px",
              height: "52px",
              border: i === idx ? "2px solid #C8964F" : "2px solid transparent",
              opacity: i === idx ? 1 : 0.45,
              backgroundColor: "#22262C",
            }}
          >
            <Image
              src={img}
              alt={`Küçük resim ${i + 1}`}
              fill
              className="object-cover"
              sizes="72px"
            />
          </button>
        ))}

        {/* Keyboard hint */}
        <span
          className="ml-auto shrink-0 text-[10px] uppercase tracking-widest"
          style={{ color: "#3E4148" }}
        >
          ← → tuşları ile gezin · ESC kapat
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PROJECT CARD
// ─────────────────────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <article
      className="group flex flex-col cursor-pointer"
      style={{ backgroundColor: "#FFFFFF", border: "1px solid #D6D2CA" }}
      onClick={() => onOpen(project)}
    >
      {/* Cover */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: "4/3", backgroundColor: "#22262C" }}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ backgroundColor: "rgba(20,22,24,0.55)" }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider"
            style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
          >
            <ZoomIn size={13} />
            {project.images.length} Fotoğraf
          </div>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <span
            className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wider px-2 py-1"
            style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
          >
            Öne Çıkan
          </span>
        )}

        {/* Image count chip */}
        <div
          className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1"
          style={{ backgroundColor: "rgba(20,22,24,0.8)", color: "#F0EDE8" }}
        >
          <Images size={11} style={{ color: "#C8964F" }} />
          <span className="text-[10px] font-bold">{project.images.length}</span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2 p-5">
        <h2
          className="text-base font-black tracking-tight leading-snug"
          style={{ color: "#1C1F24" }}
        >
          {project.title}
        </h2>
        <p
          className="text-xs leading-relaxed"
          style={{ color: "#8A8F98" }}
        >
          {project.description}
        </p>

        {/* Meta row */}
        <div
          className="flex items-center gap-4 pt-3 mt-1"
          style={{ borderTop: "1px solid #E8E4DE" }}
        >
          <span className="flex items-center gap-1.5 text-[11px]" style={{ color: "#B0ACA6" }}>
            <MapPin size={11} style={{ color: "#C8964F" }} />
            {project.location}
          </span>
          <span className="flex items-center gap-1.5 text-[11px]" style={{ color: "#B0ACA6" }}>
            <Calendar size={11} style={{ color: "#C8964F" }} />
            {project.year}
          </span>
          <span
            className="ml-auto text-[11px] font-bold flex items-center gap-1 transition-colors duration-150"
            style={{ color: "#C8964F" }}
          >
            Fotoğrafları Gör
            <ArrowRight size={11} />
          </span>
        </div>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ANA SAYFA
// ─────────────────────────────────────────────────────────────────────────────
export default function ProdekorProjectsPage() {
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const openLightbox = (p: Project) => setLightboxProject(p);
  const closeLightbox = () => setLightboxProject(null);

  return (
    <>
      <main style={{ backgroundColor: "#F0EDE8", minHeight: "100vh" }}>
        {/* ── Page header ── */}
        <section style={{ backgroundColor: "#1C1F24" }}>
          <div className="h-1 w-full" style={{ backgroundColor: "#C8964F" }} />

          <div className="px-6 md:px-20 py-16 md:py-20">
            {/* Breadcrumb */}
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-10 transition-colors duration-150"
              style={{ color: "#3E4148" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#3E4148")}
            >
              <ArrowLeft size={13} />
              Tüm Markalar
            </Link>

            <div className="flex items-start gap-5">
              {/* Icon */}
              <div
                className="shrink-0 w-14 h-14 flex items-center justify-center mt-1"
                style={{ backgroundColor: "#C8964F15", border: "1px solid #C8964F30" }}
              >
                <Layers size={26} style={{ color: "#C8964F" }} />
              </div>

              <div>
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.3em] block mb-2"
                  style={{ color: "#C8964F" }}
                >
                  Alçı Sistemleri
                </span>
                <h1
                  className="font-black tracking-tight leading-[1.05] mb-3"
                  style={{ color: "#F0EDE8", fontSize: "clamp(32px, 5vw, 52px)" }}
                >
                  HAFİFLETİLMİŞ PREKAST
                  <br />
                  <span style={{ color: "#C8964F" }}>Projelerimiz</span>
                </h1>
                <p
                  className="text-sm leading-relaxed max-w-lg"
                  style={{ color: "#8A8F98" }}
                >
                  Hafifletilmiş prekast ile süslediğimiz binaları aşağıda inceleyebilirsiniz. Fotoğrafları görmek için projeye tıklayın.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div
              className="flex items-center gap-8 mt-10 pt-8"
              style={{ borderTop: "1px solid #2E3138" }}
            >
              <div>
                <span className="text-2xl font-black" style={{ color: "#C8964F" }}>
                  {PROJECTS.length}
                </span>
                <span className="text-xs uppercase tracking-widest ml-2" style={{ color: "#8A8F98" }}>
                  Proje
                </span>
              </div>
              <div
                className="w-px h-8"
                style={{ backgroundColor: "#2E3138" }}
              />
              <div>
                <span className="text-2xl font-black" style={{ color: "#C8964F" }}>
                  {PROJECTS.reduce((a, p) => a + p.images.length, 0)}
                </span>
                <span className="text-xs uppercase tracking-widest ml-2" style={{ color: "#8A8F98" }}>
                  Fotoğraf
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Project grid ── */}
        <section className="px-6 md:px-20 py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={openLightbox}
              />
            ))}
          </div>
        </section>

        {/* ── Bottom bar ── */}
        <div
          className="px-6 md:px-20 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderTop: "1px solid #D6D2CA", backgroundColor: "#1C1F24" }}
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150"
            style={{ color: "#8A8F98" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C8964F")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#8A8F98")}
          >
            <ArrowLeft size={13} />
            Tüm Markalara Dön
          </Link>

          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
            style={{ backgroundColor: "#C8964F", color: "#1C1F24" }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#D9A85E")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C8964F")}
          >
            Teklif Al
            <ArrowRight size={13} />
          </Link>
        </div>
      </main>

      {/* ── Lightbox ── */}
      {lightboxProject && (
        <Lightbox
          project={lightboxProject}
          startIndex={0}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}