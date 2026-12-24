// Única fuente de contactos, enlaces propios y datos del programa
const instagram = (cuenta) => ({ cuenta: `@${cuenta}`, url: `https://www.instagram.com/${cuenta}` });

export const SITIO = {
  nombre: 'Química Medellín',
  autor: { nombre: 'Santiago Escobar Arias', instagram: instagram('s_escobar__'), github: 'https://github.com/S3scobar', correo: 'saescobara@unal.edu.co' },
  colaboradora: { nombre: 'Angely Pérez Cardona', instagram: instagram('_angely_perez') },
  representacion: {
    instagram: instagram('repres_iq1'),
    personas: [
      { nombre: 'María José Collazos', cargo: 'Representante principal', instagram: instagram('majocollazoss'), correo: 'macollazosm@unal.edu.co', whatsapp: { numero: '302 415 3321', url: 'https://wa.me/573024153321' } },
      // Falta su WhatsApp: el número publicado antes tenía nueve dígitos
      { nombre: 'Joner Figueroa', cargo: 'Representante suplente' },
    ],
  },
  whatsapp: 'https://chat.whatsapp.com/JjnmD2vnn1h5ISKkKza5S6',
  recursos: 'https://drive.google.com/drive/folders/0AEk8YJGqI3OvUk9PVA',
  grupos: [
    {
      id: 'aiche', nombre: 'AIChE UNAL Medellín', que: 'Capítulo estudiantil internacional', instagram: instagram('aiche.unmed'), correo: 'aiche_med@unal.edu.co', buscar: 'aiche|capitulo|procesa|chem.e.car',
      texto: 'Capítulo del American Institute of Chemical Engineers en la Facultad de Minas. Organiza el congreso PROCESA, compite en Chem-E-Car, hace talleres de simulación de procesos y visitas técnicas a la industria.',
    },
  ],
  programa: {
    nombre: 'Ingeniería Química', titulo: 'Ingeniero(a) Químico(a)', creditos: 175, semestres: 10, codigoSia: '3525', snies: '123', creacion: 1973,
    contacto: { areaCurricular: 'areasfm_med@unal.edu.co', estudiantes: 'fmcontigo_med@unal.edu.co' },
    enlaces: {
      pagina: 'https://old-minas.medellin.unal.edu.co/formacion/pregrado/ingenieriaquimica',
      malla: 'https://old-minas.medellin.unal.edu.co/images/2026/mallas_pregrado/Actualizadas/18-08-2026/Programa_Curricular_Ingenieria_Quimica_2026_2.pdf',
      pep: 'https://old-minas.medellin.unal.edu.co/images/PEP-Programas-Pregrado/PEP-Ingenieria-Quimica-2021.pdf',
      tutorias: 'https://sites.google.com/unal.edu.co/gea-unal-sede-medellin/tutorías',
    },
  },
};
