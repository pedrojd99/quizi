// ============================================================
// CLASES · Módulo de liga social
// ============================================================
// Requiere Supabase activo (config.js con USAR_SUPABASE: true)
// Las funciones devuelven { data, error } estilo Supabase.
// ============================================================

(function() {
    'use strict';

    // Generar código de 6 letras mayúsculas (evitando ambiguos: I, L, O, 0)
    function generarCodigoClase() {
        const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
        let codigo = '';
        for (let i = 0; i < 6; i++) {
            codigo += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return codigo;
    }

    async function crearClase(nombre, asignatura, centro) {
        if (!window.QuizyAuth || !window.QuizyAuth.isEnabled()) {
            return { error: { message: 'Necesitas Supabase configurado' } };
        }
        const user = window.QuizyAuth.getCurrentUser();
        if (!user) return { error: { message: 'Necesitas iniciar sesión' } };
        const client = window.QuizyAuth.client();

        // Intentar hasta 5 veces si el código ya existe
        for (let intento = 0; intento < 5; intento++) {
            const codigo = generarCodigoClase();
            const { data, error } = await client
                .from('clases')
                .insert({
                    codigo: codigo,
                    nombre: nombre,
                    asignatura: asignatura || null,
                    centro: centro || null,
                    anfitrion_id: user.id
                })
                .select()
                .single();
            if (data) {
                // Añadir al anfitrión como miembro
                await client.from('miembros_clase').insert({
                    clase_id: data.id,
                    user_id: user.id,
                    rol: 'anfitrion'
                });
                return { data: data };
            }
            // Si error porque código duplicado, reintentar
            if (error && error.code !== '23505') return { error: error };
        }
        return { error: { message: 'No se pudo generar código único, intenta otra vez' } };
    }

    async function unirseAClase(codigo) {
        if (!window.QuizyAuth || !window.QuizyAuth.isEnabled()) {
            return { error: { message: 'Necesitas Supabase configurado' } };
        }
        const user = window.QuizyAuth.getCurrentUser();
        if (!user) return { error: { message: 'Necesitas iniciar sesión' } };
        const client = window.QuizyAuth.client();

        // Buscar clase por código
        const { data: clase, error: e1 } = await client
            .from('clases')
            .select('*')
            .eq('codigo', codigo.toUpperCase().trim())
            .single();
        if (e1 || !clase) return { error: { message: 'No existe ninguna clase con ese código' } };

        // Insertar como miembro
        const { error: e2 } = await client
            .from('miembros_clase')
            .insert({ clase_id: clase.id, user_id: user.id, rol: 'miembro' });
        if (e2 && e2.code === '23505') return { error: { message: 'Ya estás en esta clase' } };
        if (e2) return { error: e2 };
        return { data: clase };
    }

    async function getMisClases() {
        if (!window.QuizyAuth || !window.QuizyAuth.isEnabled()) return { data: [] };
        const user = window.QuizyAuth.getCurrentUser();
        if (!user) return { data: [] };
        const client = window.QuizyAuth.client();

        const { data, error } = await client
            .from('miembros_clase')
            .select('rol, joined_at, clases(*)')
            .eq('user_id', user.id);
        if (error) return { error: error };
        // Mapear para devolver array de clases con rol
        const clases = (data || []).map(function(m) {
            return Object.assign({}, m.clases, { rol: m.rol, joined_at: m.joined_at });
        });
        return { data: clases };
    }

    async function getRankingClase(claseId) {
        if (!window.QuizyAuth || !window.QuizyAuth.isEnabled()) return { data: [] };
        const client = window.QuizyAuth.client();
        const { data, error } = await client
            .from('ranking_clase')
            .select('*')
            .eq('clase_id', claseId)
            .order('puntos_totales', { ascending: false });
        if (error) return { error: error };
        return { data: data || [] };
    }

    async function salirDeClase(claseId) {
        if (!window.QuizyAuth || !window.QuizyAuth.isEnabled()) return { error: { message: 'Sin Supabase' } };
        const user = window.QuizyAuth.getCurrentUser();
        if (!user) return { error: { message: 'Sin sesión' } };
        const client = window.QuizyAuth.client();
        const { error } = await client
            .from('miembros_clase')
            .delete()
            .eq('clase_id', claseId)
            .eq('user_id', user.id);
        return { error: error };
    }

    // API pública
    window.QuizyClases = {
        crearClase: crearClase,
        unirseAClase: unirseAClase,
        getMisClases: getMisClases,
        getRankingClase: getRankingClase,
        salirDeClase: salirDeClase
    };

    // ============================================================
    // UI · Funciones llamadas desde HTML
    // ============================================================

    window.mostrarPanelClases = async function() {
        // Ocultar otros paneles
        ['panel-proyectos','panel-cargar','panel-inicio','panel-pregunta','panel-resultados'].forEach(function(id) {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });
        const panel = document.getElementById('panel-clases');
        if (!panel) return;
        panel.style.display = 'block';

        // Verificar requisitos
        if (!window.QuizyAuth || !window.QuizyAuth.isEnabled()) {
            renderEstadoClases('La función de clases requiere configurar Supabase. Lee SUPABASE_SETUP.md.', 'aviso');
            return;
        }
        const user = window.QuizyAuth.getCurrentUser();
        if (!user) {
            renderEstadoClases('Inicia sesión para crear o unirte a una clase.', 'login');
            return;
        }

        // Cargar clases del usuario
        renderEstadoClases('Cargando tus clases...', 'cargando');
        const { data: misClases, error } = await window.QuizyClases.getMisClases();
        if (error) {
            renderEstadoClases('Error: ' + error.message, 'aviso');
            return;
        }

        if (!misClases || misClases.length === 0) {
            renderSinClase();
        } else {
            // Mostrar primera clase + ranking
            renderMiClase(misClases[0]);
        }
    };

    function renderEstadoClases(msg, tipo) {
        const cont = document.getElementById('clases-contenido');
        if (!cont) return;
        let html = '<div class="clases-estado clases-estado-' + (tipo || 'info') + '">' + msg + '</div>';
        if (tipo === 'login') {
            html += '<div style="text-align:center; margin-top:18px;"><button class="auth-btn-primary" style="max-width:240px;" onclick="abrirModalAuth(\'login\')">Iniciar sesión</button></div>';
        }
        cont.innerHTML = html;
    }

    function renderSinClase() {
        const cont = document.getElementById('clases-contenido');
        if (!cont) return;
        cont.innerHTML =
            '<div class="clases-sin">' +
                '<h3 class="clases-h3">Aún no estás en ninguna clase</h3>' +
                '<p class="clases-p">Crea una nueva para tu grupo o únete con el código que te ha pasado un amigo.</p>' +
                '<div class="clases-acciones">' +
                    '<div class="clases-acc-card">' +
                        '<h4>Crear clase</h4>' +
                        '<input type="text" id="nuevaClaseNombre" placeholder="Ej: 2º Bach C" maxlength="40">' +
                        '<input type="text" id="nuevaClaseAsig" placeholder="Asignatura (opcional)" maxlength="40">' +
                        '<button class="auth-btn-primary" onclick="submitCrearClase()">Crear →</button>' +
                    '</div>' +
                    '<div class="clases-acc-card">' +
                        '<h4>Unirse con código</h4>' +
                        '<input type="text" id="unirseCodigo" placeholder="ABCDEF" maxlength="6" style="text-transform:uppercase; letter-spacing:0.15em; font-family:var(--font-mono); font-weight:700;">' +
                        '<button class="auth-btn-primary" onclick="submitUnirseClase()">Entrar →</button>' +
                    '</div>' +
                '</div>' +
            '</div>';
    }

    async function renderMiClase(clase) {
        const cont = document.getElementById('clases-contenido');
        if (!cont) return;
        cont.innerHTML = '<div class="clases-estado clases-estado-cargando">Cargando ranking...</div>';

        const { data: ranking } = await window.QuizyClases.getRankingClase(clase.id);
        const user = window.QuizyAuth.getCurrentUser();
        const top3 = (ranking || []).slice(0, 3);
        const resto = (ranking || []).slice(3);

        let html =
            '<div class="clase-header">' +
                '<div>' +
                    '<div class="clases-eyebrow">' + (clase.asignatura || 'TU CLASE') + ' · ' + (ranking ? ranking.length : 0) + ' miembros</div>' +
                    '<h2 class="clases-h2">' + escapeHtml(clase.nombre) + '</h2>' +
                '</div>' +
                '<div class="clase-codigo" title="Código para invitar">' +
                    '<span class="lbl">CÓDIGO</span><span class="val">' + clase.codigo + '</span>' +
                '</div>' +
            '</div>';

        // Podio top 3
        if (top3.length > 0) {
            html += '<div class="clase-podio">';
            const orden = [1, 0, 2]; // mostrar 2º, 1º, 3º
            orden.forEach(function(idx) {
                if (!top3[idx]) return;
                const r = top3[idx];
                const pos = idx + 1;
                const esYo = r.user_id === user.id;
                const altura = pos === 1 ? 110 : pos === 2 ? 80 : 64;
                const colorBg = pos === 1 ? 'var(--q-pop)' : pos === 2 ? 'var(--q-primary)' : 'var(--q-success)';
                html += '<div class="podio-cell">' +
                    '<div class="podio-avatar" style="background:' + (esYo ? 'var(--q-lime)' : colorBg) + '; color:' + (esYo ? 'var(--q-ink)' : 'white') + ';">' +
                        ((r.display_name || '?').charAt(0).toUpperCase()) +
                    '</div>' +
                    '<div class="podio-nombre">' + escapeHtml(r.display_name || 'Anónimo') + (esYo ? ' <em>(tú)</em>' : '') + '</div>' +
                    '<div class="podio-pts">' + r.puntos_totales + ' pts</div>' +
                    '<div class="podio-barra" style="height:' + altura + 'px; background:' + (esYo ? 'var(--q-lime)' : 'rgba(15,14,18,0.08)') + ';">' + pos + 'º</div>' +
                '</div>';
            });
            html += '</div>';
        } else {
            html += '<div class="clases-estado clases-estado-info">Aún no hay puntos esta semana. Haz un test y serás el primero.</div>';
        }

        // Resto de leaderboard
        if (resto.length > 0) {
            html += '<div class="clase-lista">';
            resto.forEach(function(r, i) {
                const pos = i + 4;
                const esYo = r.user_id === user.id;
                html += '<div class="clase-fila' + (esYo ? ' yo' : '') + '">' +
                    '<span class="pos">' + pos + '</span>' +
                    '<div class="ava" style="background:' + (esYo ? 'var(--q-lime)' : '#ccc') + '; color:' + (esYo ? 'var(--q-ink)' : 'white') + ';">' + ((r.display_name || '?').charAt(0).toUpperCase()) + '</div>' +
                    '<span class="nombre">' + escapeHtml(r.display_name || 'Anónimo') + (esYo ? ' (tú)' : '') + '</span>' +
                    '<span class="puntos">' + r.puntos_totales + ' pts</span>' +
                '</div>';
            });
            html += '</div>';
        }

        html += '<div class="clase-footer">' +
                    '<button class="auth-btn-primary" style="background:transparent; color:var(--q-pop); border:1px solid var(--q-pop);" onclick="submitSalirClase(\'' + clase.id + '\')">Salir de esta clase</button>' +
                '</div>';

        cont.innerHTML = html;
    }

    window.submitCrearClase = async function() {
        const nombre = (document.getElementById('nuevaClaseNombre') || {}).value;
        const asig = (document.getElementById('nuevaClaseAsig') || {}).value;
        if (!nombre || nombre.trim().length < 2) {
            alert('Pon un nombre a la clase (mín. 2 caracteres)');
            return;
        }
        renderEstadoClases('Creando clase...', 'cargando');
        const { data, error } = await window.QuizyClases.crearClase(nombre.trim(), asig.trim(), null);
        if (error) {
            renderEstadoClases('Error: ' + error.message, 'aviso');
            return;
        }
        renderMiClase(data);
    };

    window.submitUnirseClase = async function() {
        const codigo = (document.getElementById('unirseCodigo') || {}).value;
        if (!codigo || codigo.trim().length !== 6) {
            alert('El código debe tener 6 caracteres');
            return;
        }
        renderEstadoClases('Buscando clase...', 'cargando');
        const { data, error } = await window.QuizyClases.unirseAClase(codigo);
        if (error) {
            renderEstadoClases('Error: ' + error.message, 'aviso');
            return;
        }
        renderMiClase(data);
    };

    window.submitSalirClase = async function(claseId) {
        if (!confirm('¿Seguro que quieres salir de la clase? Perderás tu posición en el ranking.')) return;
        renderEstadoClases('Saliendo...', 'cargando');
        const { error } = await window.QuizyClases.salirDeClase(claseId);
        if (error) {
            renderEstadoClases('Error: ' + error.message, 'aviso');
            return;
        }
        renderSinClase();
    };

    function escapeHtml(s) {
        if (!s) return '';
        return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
})();
