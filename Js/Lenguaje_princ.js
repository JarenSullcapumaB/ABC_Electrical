/* ================================
   CONTENIDO DE IDIOMAS
================================ */
const content = {
    es: {
        titleTag: "ABC Electrical Contracting Corp",

        navStart: "Inicio",
        navAbout: "Nosotros",
        navServices: "Servicios",
        navProjects: "Proyectos",
        navContact: "Contacto",

        heroSubheading: "Expertos en instalaciones, mantenimiento y reparaciones eléctricas para tu hogar y negocio.",

        aboutHeading: "Valores centrales en los que puedes confiar",
        aboutSubheading: "Nuestro equipo de electricistas licenciados aporta un alto nivel de experiencia y cortesía a cada trabajo, con años de experiencia, manejamos proyectos de todos los tamaños con precisión y cuidado.",

        missionHeading: "Misión",
        missionText: "Ofrecer soluciones eléctricas seguras y duraderas, superando las expectativas de nuestros clientes.",

        visionHeading: "Visión",
        visionText: "Ser la empresa líder en el sector, reconocida por nuestra excelencia y compromiso.",

        servicesHeading: "Nuestros Servicios",
        servicesSubheading: "Soluciones integrales para todas tus necesidades eléctricas.",

        service1Heading: "Residencial",
        service1Text: "Instalaciones completas para hogares, desde cableado hasta sistemas de iluminación inteligentes.",

        service2Heading: "Comercial",
        service2Text: "Instalaciones robustas y seguras para oficinas, locales comerciales y edificios industriales.",

        service3Heading: "Industrial",
        service3Text: "Soluciones especializadas para entornos industriales, incluyendo mantenimiento y reparaciones.",

        masS: "NUEVA CONSTRUCCIÓN Y RENOVACIÓN - INSTALACIONES DE SISTEMAS DOMÉSTICOS INTELIGENTES - INSTALACIONES DE GENERADORES PORTÁTILES Y DE RESPALDO - SERVICIO DE INSTALACIÓN DE CARGADORES EV - SERVICIO DE CABLEADO Y RECABLEADO - SERVICIO DE CABLEADO ELÉCTRICO PARA PISCINAS Y SPAS - SOLUCIÓN DE PROBLEMAS - ACTUALIZACIONES DE PANEL - INSPECCIONES ELÉCTRICAS Y MÁS.",

        projectsHeading: "Nuestros Proyectos Recientes",
        projectsSubheading: "Trabajos que hablan por sí mismos: calidad, detalle y profesionalismo en cada conexión.",

        contactHeading: "Contáctanos",
        contactSubheading: "¿Listo para iluminar tu próximo proyecto? Escríbenos o llámanos para una cotización sin compromiso.",

        Links: "Enlaces",
        SolElec: "Soluciones eléctricas seguras y confiables para tu hogar y negocio.",

        footerText: "© 2025 ABC Electrical Contracting Corp. Todos los derechos reservados."
    },

    en: {
        titleTag: "ABC Electrical Contracting Corp",

        navStart: "Start",
        navAbout: "About Us",
        navServices: "Services",
        navProjects: "Projects",
        navContact: "Contact",

        heroSubheading: "Experts in electrical installation, maintenance, and repairs for your home and business.",

        aboutHeading: "Care values you can trust",
        aboutSubheading: "Our team of licensed electricians brings a high level of expertise and courtesy to every job, with years of experience, we handle projects of all sizes with precision and care.",

        missionHeading: "Mission",
        missionText: "To offer safe and lasting electrical solutions, exceeding our clients' expectations.",

        visionHeading: "Vision",
        visionText: "To be the leading company in the sector, recognized for our excellence and commitment.",

        servicesHeading: "Our Services",
        servicesSubheading: "Comprehensive solutions for all your electrical needs.",

        service1Heading: "Residential",
        service1Text: "Complete projects for homes, from wiring to smart lighting systems.",

        service2Heading: "Commercial",
        service2Text: "Robust and safe installations for offices, commercial premises, and industrial buildings.",

        service3Heading: "Industrial",
        service3Text: "Specialized solutions for industrial environments, including maintenance and repairs.",

        masS: "NEW CONSTRUCTION AND RENOVATION - SMART HOME SYSTEM INSTALLATIONS - PORTABLE AND STANDBY GENERATOR INSTALLATIONS - EV CHARGER INSTALLATION SERVICE - WIRING AND REWIRING SERVICE - POOL AND SPA ELECTRICAL WIRING SERVICE - TROUBLESHOOTING - PANEL UPGRADES - ELECTRICAL INSPECTIONS & MORE.",

        projectsHeading: "Our Recent Projects",
        projectsSubheading: "Work that speaks for itself: quality, detail, and professionalism in every connection.",

        contactHeading: "Contact Us",
        contactSubheading: "Ready to illuminate your next project? Write or call us for a no-obligation quote.",

        Links: "Links",
        SolElec: "Safe and reliable electrical solutions for your home and business.",

        footerText: "© 2025 ABC Electrical Contracting Corp. All rights reserved."
    }
};

/* ================================
   CAMBIO DE IDIOMA
================================ */
document.addEventListener("DOMContentLoaded", () => {
    const switchLang = document.getElementById("lang-switch");
    const titleTag = document.getElementById("title-tag");

    function changeLanguage(lang) {
        document.documentElement.lang = lang;

        // Cambiar elementos con data-key
        document.querySelectorAll("[data-key]").forEach(el => {
            const key = el.getAttribute("data-key");
            if (content[lang][key]) {
                el.textContent = content[lang][key];
            }
        });

        // Cambiar elementos por ID (h1, p, botones, etc.)
        for (const key in content[lang]) {
            const element = document.getElementById(
                key.replace(/([A-Z])/g, "-$1").toLowerCase()
            );
            if (element) {
                element.textContent = content[lang][key];
            }
        }

        // Cambiar título del documento (si hay un elemento con ID "title-tag")
        if (titleTag) {
            titleTag.textContent = content[lang].titleTag;
        }

        // Cambiar el título de la pestaña del navegador
        document.title = content[lang].titleTag;
    }

    if (switchLang) {
        switchLang.addEventListener("change", () => {
            const lang = switchLang.checked ? "es" : "en";
            changeLanguage(lang);
        });

        // Idioma inicial (puedes cambiar a "es" si prefieres español por defecto)
        changeLanguage("en");
    }
});