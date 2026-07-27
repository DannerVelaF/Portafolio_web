import type { Project } from "../types";

export const PROJECTS_DATA: Project[] = [
  {
    id: "polyapp",
    title: "PolyApp",
    category: "Aplicación Móvil — Kotlin",
    description: "App móvil para la gestión interna de procesos en Polybags Perú, desarrollada en Kotlin.",
    longDescription: "Aplicación Android nativa en Kotlin para optimizar la gestión interna de la empresa. Permite registrar y dar seguimiento a incidencias, consultar datos operativos en tiempo real y agilizar la comunicación entre áreas. Diseñada con una interfaz simple y funcional pensada para usuarios de planta.",
    image: "https://picsum.photos/seed/polyapp/800/600",
    tech: ["Kotlin", "Android Studio", "MySQL"],
    links: {},
    gridSpan: "md:col-span-1 md:row-span-1",
    color: "from-violet-500/10 to-purple-500/10"
  },
  {
    id: "socialcode",
    title: "SocialCode",
    category: "Red Social — Fullstack",
    description: "Red social inspirada en X (Twitter) desarrollada con Laravel, React e Inertia.",
    longDescription: "Aplicación web que permite a los usuarios crear publicaciones, comentar, dar likes, editar perfiles y chatear en tiempo real. Construida con Laravel en el backend, React con Inertia.js en el frontend y MySQL como base de datos. Incluye autenticación, sistema de roles y notificaciones en tiempo real.",
    image: "https://picsum.photos/seed/socialcode/800/600",
    tech: ["Laravel", "React", "Inertia", "MySQL", "Tailwind CSS"],
    links: { github: "https://github.com/DannerVelaF/SocialCode" },
    gridSpan: "md:col-span-2 md:row-span-1",
    color: "from-sky-500/10 to-blue-500/10"
  },
  {
    id: "sistema-costos",
    title: "Sistema de Costos de Producción",
    category: "Sistema Empresarial — Java",
    description: "Módulo de costeo de materias primas para Polybags con Java, JSF y PrimeFaces.",
    longDescription: "Sistema integral de costeo desarrollado para Polybags Perú que automatiza el cálculo de costos de producción. Incluye importación de datos contables desde Excel, configuración dinámica de CIF (Costos Indirectos de Fabricación) por áreas y máquinas, y generación de reportes ejecutivos y operativos con visualización en tableros interactivos. Tecnologías: Java 8, JSF, PrimeFaces, MySQL, JasperReports.",
    image: "https://picsum.photos/seed/costos-polybags/800/600",
    tech: ["Java", "JSF", "PrimeFaces", "MySQL", "JasperReports"],
    links: {},
    gridSpan: "md:col-span-1 md:row-span-1",
    color: "from-amber-500/10 to-orange-500/10"
  },
  {
    id: "analisis-ventas",
    title: "Análisis de Ventas",
    category: "Data Analytics — Python + Power BI",
    description: "Proyecto de análisis de ventas con Python y Power BI para visualización de datos comerciales.",
    longDescription: "Proyecto de inteligencia de negocios que integra Python para el procesamiento y limpieza de datos con Power BI para la visualización interactiva. Incluye dashboards de ventas por producto, región y período, análisis de tendencias, detección de patrones estacionales y KPIs clave para la toma de decisiones comerciales.",
    image: "https://picsum.photos/seed/analisis-ventas/800/600",
    tech: ["Python", "Power BI", "Pandas", "Excel"],
    links: { github: "https://github.com/DannerVelaF/Analisis_Ventas" },
    gridSpan: "md:col-span-1 md:row-span-1",
    color: "from-yellow-500/10 to-amber-500/10"
  },
  {
    id: "analisis-dengue",
    title: "Análisis Dengue Perú",
    category: "Data Science — Python",
    description: "Análisis exploratorio de datos históricos de dengue en Perú con visualizaciones interactivas.",
    longDescription: "Proyecto que explora y analiza datos históricos de casos de dengue en Perú utilizando Python. A través de visualizaciones interactivas y análisis estadístico, se identifican tendencias por año, departamento, edad y género. Incluye mapas de calor, gráficos de evolución temporal y modelos predictivos básicos para comprender el impacto de la enfermedad.",
    image: "https://picsum.photos/seed/dengue-peru/800/600",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    links: { github: "https://github.com/DannerVelaF/Analisis_Dengue_Peru" },
    gridSpan: "md:col-span-1 md:row-span-1",
    color: "from-rose-500/10 to-red-500/10"
  }
];
