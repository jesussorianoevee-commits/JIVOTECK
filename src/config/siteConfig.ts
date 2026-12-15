export interface LeaderProfile {
  name: string;
  role: string;
  badge: string;
  summary: string;
  specialties: string[];
  linkedinUrl: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  contact: {
    primaryEmail: string;
    location: string;
  };
  social: {
    github?: string;
    linkedin?: string;
    youtube?: string;
    twitter?: string;
    instagram?: string;
  };
  leadership: {
    technical: LeaderProfile;
    marketing: LeaderProfile;
  };
  industrialpedia: {
    websiteUrl: string;
    title: string;
    subtitle: string;
    description: string;
  };
  oficinaPorVoz: {
    websiteUrl: string;
    repoUrl: string;
    title: string;
    subtitle: string;
    description: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "JIVOTECK",
  tagline: "Corporativo de Innovación Tecnológica e IA Aplicada",
  description:
    "JIVOTECK es un corporativo mexicano de innovación tecnológica respaldado por más de 10 años de experiencia en automatización, diagnóstico en mantenimiento, áreas industriales y liderazgo estratégico en marketing.",
  contact: {
    primaryEmail: "contacto@jivoteck.com",
    location: "Aguascalientes, México"
  },
  social: {
    linkedin: "https://www.linkedin.com/company/jivoteck/",
    youtube: "https://www.youtube.com/@industrialpedia",
  },
  leadership: {
    technical: {
      name: "Humberto Soriano Trujillo",
      role: "Dirección Técnica · Tecnología e Industria",
      badge: "+10 años de experiencia industrial",
      summary:
        "Más de 10 años de trayectoria directa en automatización, diagnóstico en mantenimiento y áreas industriales, trasladando el criterio real de planta al diseño de software propio e inteligencia artificial confiable.",
      specialties: [
        "Automatización industrial",
        "Diagnóstico en mantenimiento",
        "Operación en áreas industriales"
      ],
      linkedinUrl: "https://www.linkedin.com/in/humberto-soriano-trujillo-88b686201/"
    },
    marketing: {
      name: "Norma Ponce",
      role: "Dirección de Marketing · Estrategia y Posicionamiento",
      badge: "Liderazgo en Marketing & Marca",
      summary:
        "Experiencia en estrategia de marketing, comunicación de valor y posicionamiento comercial para conectar soluciones tecnológicas e industriales con las personas y empresas que toman decisiones.",
      specialties: [
        "Estrategia de marketing B2B",
        "Posicionamiento y marca",
        "Comunicación contextual no invasiva"
      ],
      linkedinUrl: "https://www.linkedin.com/in/norma-ponce/"
    }
  },
  industrialpedia: {
    websiteUrl: "https://industrialpedia.com.mx/",
    title: "Industrialpedia",
    subtitle: "Inteligencia y consulta de información técnica industrial",
    description:
      "Plataforma tecnológica especializada en organizar y acelerar la consulta técnica industrial. Centraliza información de componentes y refacciones mediante comparación determinística para respaldar decisiones de ingeniería, mantenimiento y compras."
  },
  oficinaPorVoz: {
    websiteUrl: "https://asistente-oficina-voz.onrender.com/",
    repoUrl: "https://github.com/jesussorianoevee-commits/asistente-oficina-voz",
    title: "Oficina por Voz",
    subtitle: "Asistente inteligente de productividad por voz e inclusión",
    description:
      "Aplicación de inteligencia artificial multi-agente y control por voz diseñada para que personas ciegas, con baja visión o cansancio visual dicten datos, verifiquen cada cambio y exporten informes sincronizados en Excel y Word."
  }
};
