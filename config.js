// ==========================================================================
// DATOS DE LA INVITACIÓN: aquí se cambia todo, sin tocar lo demás.
// Lo que diga "ejemplo: true" o esté vacío ("") todavía falta por definir.
// ==========================================================================
const CONFIG = {
  bebe: "Naythan Ishmael",
  apellidos: "Angel Archbold",
  papas: "Deiver y Shadia",

  // Sábado 23 de enero de 2027, hora de Colombia
  fecha: "2027-01-23T19:00:00-05:00",
  duracionHoras: 4,
  horaTexto: "7:00 p. m.",
  horaEsEjemplo: false,

  lugar: "Aula múltiple del Colegio Icolven",
  direccion: "Carrera 84 # 33AA-1, Medellín",
  indicaciones: "",   // ej: "Hay parqueadero" o el código de vestimenta

  mapa: "Colegio Adventista Icolven, Medellín",   // lo que buscan Google Maps y Waze

  whatsapp: "573155913446",       // número que recibe las confirmaciones, ej: "573001234567"
  fechaLimite: "",    // ej: "15 de enero"

  musica: "musica.mp3",   // "Pastel Party Vibes": guardar el archivo en esta carpeta con ese nombre. Si no está, no hay música

  // Dirección de la base de datos de regalos (Google). Vacío = no se guarda ni se bloquea nada
  base: "https://script.google.com/macros/s/AKfycbzRxM5CcSkbY2jcFIjxgi6Mx_Dw6nL2vXS9AvKrJxuMU5x6__zaIBo1cPV-jTF61hf-/exec",

  // Lista de regalos. Para marcar uno que ya escogieron: { nombre: "Cobija", tomado: true }
  listaEsEjemplo: false,
  regalos: [
    { nombre: "Ungüento Almipro" },
    { nombre: "Pañales Winny etapa 2" },
    { nombre: "Pañales Winny etapa 3" },
    { nombre: "Pañales Winny etapa 4" },
    { nombre: "Talco para bebé" },
    { nombre: "Pañitos Farmatodo 100% agua" },
    { nombre: "Toalla de baño para bebé" },
    { nombre: "Protector de cuna" },
    { nombre: "Cobija" },
    { nombre: "Cosmetiquera de bebé" },
    { nombre: "Set de lavatetero" },
    { nombre: "Jabón líquido Dove hipo\u00ADalergénico" },
    { nombre: "Cepillo y peineta" },
    { nombre: "Chupón de silicona" },
    { nombre: "Cojín antirreflujo" },
    { nombre: "Termo calentador de biberón" },
    { nombre: "Peluche" },
    { nombre: "Bolsas para almacenar leche materna" },
    { nombre: "Lámpara de baja intensidad" },
    { nombre: "Mosquitero o toldillo" },
    { nombre: "Juguetes musicales" },
    { nombre: "Gorritos" },
    { nombre: "Babero" },
    { nombre: "Biberones anticólicos" }
  ]
};
