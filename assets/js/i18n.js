// i18n.js - Internationalization system for English and Spanish
document.addEventListener('alpine:init', () => {
  Alpine.store('i18n', {
    currentLang: localStorage.getItem('language') || 'en',
    
    translations: {
      en: {
        // Navigation
        nav: {
          home: 'Home',
          work: 'Work',
          services: 'Services',
          contact: 'Contact'
        },
        
        // Home page
        home: {
          status: 'Available for new projects',
          title: 'Sam',
          subtitle: 'Web Developer & Designer',
          description: 'Crafting exceptional digital experiences with modern web technologies. Specialized in React, Next.js, and full-stack development.',
          viewWork: 'View My Work',
          getInTouch: 'Get In Touch',
          featuredWork: 'Featured Work',
          featuredWorkDesc: 'A selection of projects I\'ve worked on',
          bookMeeting: 'Book a Meeting',
          bookMeetingDesc: 'Let\'s discuss your next project',
          contactTitle: 'Get In Touch',
          contactDesc: 'Have a project in mind? Let\'s work together'
        },
        
        // Work page
        work: {
          title: 'My Work',
          description: 'A collection of projects showcasing my expertise in web development and design',
          featured: 'Featured Project',
          live: 'Live',
          minRead: 'min read'
        },
        
        // Services page
        services: {
          title: 'Services',
          description: 'Comprehensive web development solutions tailored to your needs',
          readyTitle: 'Ready to start your project?',
          readyDesc: 'Let\'s discuss how I can help bring your ideas to life with cutting-edge technology and design',
          getInTouch: 'Get In Touch'
        },
        
        // Contact page
        contact: {
          title: 'Get In Touch',
          description: 'Have a project in mind? Let\'s work together',
          bookMeeting: 'Book a Meeting',
          bookMeetingDesc: 'Choose a time that works best for you',
          connectWithMe: 'Connect With Me',
          responseTime: 'Response Time',
          responseDesc: 'I typically respond within 24 hours during business days. For urgent inquiries, please mention it in your message.',
          timeZone: 'Time Zone',
          timeZoneValue: 'EST (UTC-5)',
          availability: 'Available for meetings 9 AM - 6 PM',
          footer: 'Crafted with precision'
        },
        
        // Common
        common: {
          loading: 'Loading...',
          error: 'Error',
          backToHome: 'Back to Home',
          share: 'Share',
          readMore: 'Read More',
          allPosts: 'All Posts'
        }
      },
      
      es: {
        // Navegación
        nav: {
          home: 'Inicio',
          work: 'Trabajo',
          services: 'Servicios',
          contact: 'Contacto'
        },
        
        // Página de inicio
        home: {
          status: 'Disponible para nuevos proyectos',
          title: 'Sam',
          subtitle: 'Desarrollador Web y Diseñador',
          description: 'Creando experiencias digitales excepcionales con tecnologías web modernas. Especializado en React, Next.js y desarrollo full-stack.',
          viewWork: 'Ver Mi Trabajo',
          getInTouch: 'Contáctame',
          featuredWork: 'Trabajo Destacado',
          featuredWorkDesc: 'Una selección de proyectos en los que he trabajado',
          bookMeeting: 'Reservar una Reunión',
          bookMeetingDesc: 'Hablemos sobre tu próximo proyecto',
          contactTitle: 'Contáctame',
          contactDesc: '¿Tienes un proyecto en mente? Trabajemos juntos'
        },
        
        // Página de trabajo
        work: {
          title: 'Mi Trabajo',
          description: 'Una colección de proyectos que muestran mi experiencia en desarrollo web y diseño',
          featured: 'Proyecto Destacado',
          live: 'En Vivo',
          minRead: 'min de lectura'
        },
        
        // Página de servicios
        services: {
          title: 'Servicios',
          description: 'Soluciones integrales de desarrollo web adaptadas a tus necesidades',
          readyTitle: '¿Listo para comenzar tu proyecto?',
          readyDesc: 'Hablemos sobre cómo puedo ayudarte a dar vida a tus ideas con tecnología y diseño de vanguardia',
          getInTouch: 'Contáctame'
        },
        
        // Página de contacto
        contact: {
          title: 'Contáctame',
          description: '¿Tienes un proyecto en mente? Trabajemos juntos',
          bookMeeting: 'Reservar una Reunión',
          bookMeetingDesc: 'Elige un horario que te funcione mejor',
          connectWithMe: 'Conéctate Conmigo',
          responseTime: 'Tiempo de Respuesta',
          responseDesc: 'Normalmente respondo dentro de 24 horas durante días laborables. Para consultas urgentes, por favor menciónalo en tu mensaje.',
          timeZone: 'Zona Horaria',
          timeZoneValue: 'EST (UTC-5)',
          availability: 'Disponible para reuniones de 9 AM a 6 PM',
          footer: 'Creado con precisión'
        },
        
        // Común
        common: {
          loading: 'Cargando...',
          error: 'Error',
          backToHome: 'Volver al Inicio',
          share: 'Compartir',
          readMore: 'Leer Más',
          allPosts: 'Todas las Publicaciones'
        }
      }
    },
    
    // Get translation by key path (e.g., 'nav.home')
    t(key) {
      const keys = key.split('.');
      let value = this.translations[this.currentLang];
      
      for (const k of keys) {
        if (value && typeof value === 'object') {
          value = value[k];
        } else {
          return key; // Return key if translation not found
        }
      }
      
      return value || key;
    },
    
    // Switch language
    setLanguage(lang) {
      if (this.translations[lang]) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        document.documentElement.lang = lang;
      }
    },
    
    // Toggle between English and Spanish
    toggleLanguage() {
      const newLang = this.currentLang === 'en' ? 'es' : 'en';
      this.setLanguage(newLang);
    }
  });
  
  // Set initial language on document
  const initialLang = localStorage.getItem('language') || 'en';
  document.documentElement.lang = initialLang;
});
