# Configurar Supabase en Quizy

Guía paso a paso para activar cuentas de usuario y sincronización en la nube.

## Por qué Supabase

- **Gratis** hasta 500MB de base de datos y 50.000 usuarios activos al mes
- **Sin tarjeta** para empezar
- Te da: login con email/contraseña, base de datos en la nube, almacenamiento, todo en uno

## Pasos (15 minutos)

### 1. Crear cuenta y proyecto

1. Ve a **https://supabase.com** y pulsa "Start your project" (gratis)
2. Inicia sesión con GitHub o email
3. Pulsa **"New project"**
4. Rellena:
   - **Name**: `quizy` (o lo que quieras)
   - **Database Password**: genera una fuerte y **guárdala** en un sitio seguro (la necesitarás si haces backups)
   - **Region**: elige `West EU (Ireland)` o `Central EU (Frankfurt)` — la más cercana a España
   - **Pricing Plan**: Free
5. Pulsa "Create new project" y espera 2-3 minutos a que se aprovisione

### 2. Crear las tablas de la base de datos

1. En el panel izquierdo, busca el icono de **SQL Editor** (parece `>_`)
2. Pulsa **"+ New query"**
3. Abre el archivo `db/schema.sql` de este proyecto en cualquier editor de texto
4. **Copia todo su contenido y pégalo** en el SQL Editor de Supabase
5. Pulsa el botón verde **"Run"** abajo a la derecha
6. Debe decir "Success. No rows returned" — si da error, revisa que copiaste todo

Esto crea las 6 tablas (profiles, proyectos, intentos, errores, clases, miembros_clase) con sus permisos.

### 3. Configurar autenticación

1. En el menú izquierdo, **Authentication** > **Providers**
2. **Email** debe estar habilitado (viene por defecto)
3. (Opcional) Para no requerir confirmación de email durante pruebas: en **Email** > "Confirm email" desactiva el toggle. **VUELVE A ACTIVARLO antes de producción real**.

### 4. Copiar las credenciales a Quizy

1. En el menú izquierdo, **Settings** > **API**
2. Verás dos valores importantes:
   - **Project URL** (algo como `https://abcdefghijk.supabase.co`)
   - **anon public** (una key larga que empieza por `eyJ...`)
3. Abre el archivo `js/config.js` en este proyecto
4. Pega los valores:

```javascript
window.QUIZY_CONFIG = {
    SUPABASE_URL: 'https://abcdefghijk.supabase.co',  // tu Project URL
    SUPABASE_ANON_KEY: 'eyJhbG...',                    // tu anon key

    USAR_SUPABASE: true,  // ⚠️ Cambia false a true

    APP_NAME: 'Quizy',
    APP_VERSION: '0.2.0'
};
```

### 5. Probar

1. Refresca la app en el navegador (Ctrl+Shift+R)
2. En la esquina superior derecha verás **"Iniciar sesión"** (botón morado)
3. Pulsa, elige "Crear cuenta", introduce email + contraseña (mínimo 6 caracteres)
4. Te llegará un email de confirmación (revisa carpeta de spam)
5. Después de confirmar, vuelve a la app y haz login

Si todo va bien, el botón morado se sustituye por un círculo con la inicial de tu nombre.

## ⚠️ Importante sobre seguridad

- **La clave `anon public` es segura para exponer en el frontend.** Está diseñada así.
- **NUNCA** copies aquí la clave `service_role` — esa sí da acceso total y debe quedarse en el servidor.
- Las políticas RLS del schema.sql aseguran que cada usuario solo pueda ver/modificar sus propios datos.

## Próximos pasos del producto

Una vez tengas Supabase funcionando:
1. Migrar los datos antiguos del localStorage a la nube (un solo botón "Importar datos locales")
2. Conectar las funciones de la app para que escriban en Supabase en lugar de localStorage
3. Implementar la Liga social que necesita backend (commit F)

## Troubleshooting

**"Supabase no configurado"** — vuelve al paso 4, verifica que USAR_SUPABASE: true y que las dos cadenas están rellenas.

**Error CORS** al hacer login — en Supabase, **Authentication** > **URL Configuration**, añade tu URL de Netlify (`https://quizy-ia-app.netlify.app`) a "Site URL" y a "Redirect URLs".

**"Email not confirmed"** — revisa spam. O desactiva temporalmente "Confirm email" en Auth > Providers para pruebas.

**Modal Iniciar sesión sale alert "no activada"** — config.js no tiene USAR_SUPABASE: true. Cámbialo.
