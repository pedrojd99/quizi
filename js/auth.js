// ============================================================
// AUTH · Módulo de autenticación con Supabase
// ============================================================
// Funciona en dos modos:
//  1. SUPABASE_URL+KEY rellenas en config.js → modo cloud real
//  2. Vacías → modo legacy (todo en localStorage, como antes)
// ============================================================

(function() {
    'use strict';

    let supabaseClient = null;
    let currentUser = null;

    // Inicializar cliente Supabase si está configurado
    function initSupabase() {
        if (typeof window.QUIZY_CONFIG === 'undefined') {
            console.warn('[Quizy] config.js no encontrado. Modo legacy.');
            return null;
        }
        const cfg = window.QUIZY_CONFIG;
        if (!cfg.USAR_SUPABASE || !cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
            console.info('[Quizy] Supabase desactivado (USAR_SUPABASE=false o credenciales vacías). Modo legacy localStorage.');
            return null;
        }
        if (!window.supabase || !window.supabase.createClient) {
            console.error('[Quizy] SDK de Supabase no cargado. Comprueba la conexión.');
            return null;
        }
        supabaseClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
        return supabaseClient;
    }

    // API pública
    window.QuizyAuth = {
        // ¿Hay conexión con Supabase?
        isEnabled: function() { return supabaseClient !== null; },

        // Usuario actual (puede ser null)
        getCurrentUser: function() { return currentUser; },

        // Registrar nuevo usuario
        signUp: async function(email, password, displayName) {
            if (!supabaseClient) return { error: { message: 'Supabase no configurado' } };
            return await supabaseClient.auth.signUp({
                email: email,
                password: password,
                options: { data: { display_name: displayName || email.split('@')[0] } }
            });
        },

        // Iniciar sesión
        signIn: async function(email, password) {
            if (!supabaseClient) return { error: { message: 'Supabase no configurado' } };
            return await supabaseClient.auth.signInWithPassword({ email: email, password: password });
        },

        // Cerrar sesión
        signOut: async function() {
            if (!supabaseClient) return;
            await supabaseClient.auth.signOut();
            currentUser = null;
        },

        // Magic link (sin contraseña)
        signInWithMagicLink: async function(email) {
            if (!supabaseClient) return { error: { message: 'Supabase no configurado' } };
            return await supabaseClient.auth.signInWithOtp({
                email: email,
                options: { emailRedirectTo: window.location.origin }
            });
        },

        // Cliente raw (para queries directas a la BD)
        client: function() { return supabaseClient; },

        // Callback cuando cambia el estado de auth
        onAuthChange: function(callback) {
            if (!supabaseClient) return;
            supabaseClient.auth.onAuthStateChange(function(event, session) {
                currentUser = (session && session.user) || null;
                callback(currentUser);
            });
        }
    };

    // Inicializar al cargar
    function init() {
        initSupabase();
        if (supabaseClient) {
            supabaseClient.auth.getUser().then(function(result) {
                currentUser = (result && result.data && result.data.user) || null;
                actualizarUIAuth(currentUser);
            });
            window.QuizyAuth.onAuthChange(actualizarUIAuth);
        } else {
            // Modo legacy: ocultar UI de auth
            actualizarUIAuth(null);
        }
    }

    // Actualizar UI del header según estado
    function actualizarUIAuth(user) {
        const btnLogin = document.getElementById('btnIniciarSesion');
        const btnAvatar = document.getElementById('userAvatar');

        if (!window.QuizyAuth.isEnabled()) {
            // Modo legacy: ocultar todo
            if (btnLogin) btnLogin.style.display = 'none';
            if (btnAvatar) btnAvatar.style.display = 'none';
            return;
        }

        if (user) {
            if (btnLogin) btnLogin.style.display = 'none';
            if (btnAvatar) {
                btnAvatar.style.display = 'flex';
                const name = (user.user_metadata && user.user_metadata.display_name) || user.email || '?';
                btnAvatar.textContent = name.charAt(0).toUpperCase();
                btnAvatar.title = name + ' — pulsa para cerrar sesión';
            }
        } else {
            if (btnLogin) btnLogin.style.display = 'inline-flex';
            if (btnAvatar) btnAvatar.style.display = 'none';
        }
    }

    // ============================================================
    // UI del modal de auth (login/registro)
    // ============================================================
    window.abrirModalAuth = function(modo) {
        const modal = document.getElementById('modalAuth');
        if (!modal) return;
        if (!window.QuizyAuth.isEnabled()) {
            alert('La función de cuentas no está activada. Avisa al admin para que configure Supabase.');
            return;
        }
        modal.style.display = 'flex';
        cambiarTabAuth(modo || 'login');
    };

    window.cerrarModalAuth = function() {
        const modal = document.getElementById('modalAuth');
        if (modal) modal.style.display = 'none';
        const msg = document.getElementById('authMensaje');
        if (msg) { msg.textContent = ''; msg.className = 'auth-mensaje'; }
    };

    window.cambiarTabAuth = function(modo) {
        document.getElementById('authTabLogin').classList.toggle('activa', modo === 'login');
        document.getElementById('authTabRegistro').classList.toggle('activa', modo === 'registro');
        document.getElementById('authFormLogin').style.display = modo === 'login' ? 'block' : 'none';
        document.getElementById('authFormRegistro').style.display = modo === 'registro' ? 'block' : 'none';
    };

    window.submitLogin = async function(event) {
        event.preventDefault();
        const email = document.getElementById('authEmailLogin').value.trim();
        const password = document.getElementById('authPasswordLogin').value;
        if (!email || !password) return;
        mostrarMensajeAuth('Iniciando sesión...', 'info');
        const result = await window.QuizyAuth.signIn(email, password);
        if (result.error) {
            mostrarMensajeAuth('Error: ' + result.error.message, 'error');
        } else {
            mostrarMensajeAuth('Sesión iniciada', 'exito');
            setTimeout(window.cerrarModalAuth, 800);
        }
    };

    window.submitRegistro = async function(event) {
        event.preventDefault();
        const email = document.getElementById('authEmailRegistro').value.trim();
        const password = document.getElementById('authPasswordRegistro').value;
        const displayName = document.getElementById('authNombreRegistro').value.trim();
        if (!email || !password) return;
        if (password.length < 6) {
            mostrarMensajeAuth('La contraseña debe tener al menos 6 caracteres', 'error');
            return;
        }
        mostrarMensajeAuth('Creando cuenta...', 'info');
        const result = await window.QuizyAuth.signUp(email, password, displayName);
        if (result.error) {
            mostrarMensajeAuth('Error: ' + result.error.message, 'error');
        } else {
            mostrarMensajeAuth('Cuenta creada. Revisa tu email para confirmar.', 'exito');
        }
    };

    window.cerrarSesionUsuario = async function() {
        if (confirm('¿Cerrar sesión?')) {
            await window.QuizyAuth.signOut();
        }
    };

    function mostrarMensajeAuth(msg, tipo) {
        const el = document.getElementById('authMensaje');
        if (!el) return;
        el.textContent = msg;
        el.className = 'auth-mensaje ' + (tipo || '');
    }

    // Arrancar
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
