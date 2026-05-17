// ============================================================
// CONFIGURACIÓN DE QUIZY
// ============================================================
// Edita este archivo con tus credenciales reales de Supabase.
// Las credenciales viven en el navegador del usuario (es seguro:
// la API "anon" es pública por diseño, las políticas RLS protegen
// la base de datos).
//
// PASOS PARA CONFIGURAR:
// 1. Crea cuenta gratis en https://supabase.com
// 2. Crea un proyecto nuevo (elige región Europa más cercana)
// 3. En el panel del proyecto: Settings > API
// 4. Copia "Project URL" y "anon public key" aquí debajo
// 5. Ejecuta el archivo db/schema.sql en el SQL Editor de Supabase
// ============================================================

window.QUIZY_CONFIG = {
    // RELLENA estos dos valores con los de tu proyecto Supabase:
    SUPABASE_URL: '',          // ej: 'https://abcdefgh.supabase.co'
    SUPABASE_ANON_KEY: '',     // ej: 'eyJhbG...' (es largo, OK)

    // Comportamiento por defecto
    USAR_SUPABASE: false,      // Pon true cuando hayas rellenado lo anterior
                                // Si está en false, la app sigue usando localStorage como hasta ahora

    // No tocar lo de abajo salvo que sepas lo que haces
    APP_NAME: 'Quizy',
    APP_VERSION: '0.2.0'
};
