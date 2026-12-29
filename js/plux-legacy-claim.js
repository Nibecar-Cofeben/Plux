/**
 * Plux - Flujo de reclamo / protección para cuentas antiguas sin contraseña ni authUid.
 * Se activa únicamente cuando un doc de plux_usuarios/{nick} no tiene password, authUid, uid ni email.
 */
(function () {
  'use strict';

  const MODAL_ID = 'pluxLegacyClaimModal';

  async function sha256Hex(text) {
    if (typeof window.hashPassword === 'function') {
      try {
        return await window.hashPassword(text);
      } catch (_) {}
    }
    const enc = new TextEncoder().encode(String(text) + ':plux_salt_v1');
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function injectStyles() {
    if (document.getElementById('plux-legacy-claim-styles')) return;
    const style = document.createElement('style');
    style.id = 'plux-legacy-claim-styles';
    style.textContent = `
      #${MODAL_ID} {
        position: fixed;
        inset: 0;
        z-index: 1001000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(5, 8, 16, 0.82);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        font-family: inherit;
      }
      #${MODAL_ID} .plc-card {
        width: 100%;
        max-width: 420px;
        background: #0f172a;
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 18px;
        padding: 22px 20px;
        color: #f1f5f9;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      }
      #${MODAL_ID} .plc-title {
        margin: 0 0 8px 0;
        font-size: 1.18rem;
        font-weight: 700;
        color: #f8fafc;
      }
      #${MODAL_ID} .plc-desc {
        margin: 0 0 16px 0;
        font-size: 0.9rem;
        line-height: 1.45;
        color: #94a3b8;
      }
      #${MODAL_ID} .plc-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 12px;
      }
      #${MODAL_ID} .plc-field label {
        font-size: 0.8rem;
        color: #cbd5e1;
        font-weight: 600;
      }
      #${MODAL_ID} .plc-input {
        width: 100%;
        box-sizing: border-box;
        padding: 11px 13px;
        border-radius: 10px;
        border: 1px solid rgba(148, 163, 184, 0.3);
        background: #020617;
        color: #f8fafc;
        font-size: 0.95rem;
        outline: none;
      }
      #${MODAL_ID} .plc-input:focus {
        border-color: #38bdf8;
      }
      #${MODAL_ID} .plc-error {
        display: none;
        margin: 0 0 12px 0;
        padding: 9px 11px;
        border-radius: 10px;
        background: rgba(239, 68, 68, 0.14);
        border: 1px solid rgba(239, 68, 68, 0.35);
        color: #fca5a5;
        font-size: 0.85rem;
      }
      #${MODAL_ID} .plc-btn-primary {
        width: 100%;
        padding: 12px;
        border: none;
        border-radius: 11px;
        background: linear-gradient(135deg, #00d2a0, #38bdf8);
        color: #020617;
        font-weight: 800;
        font-size: 0.95rem;
        cursor: pointer;
        margin-bottom: 10px;
      }
      #${MODAL_ID} .plc-btn-primary:disabled {
        opacity: 0.6;
        cursor: wait;
      }
      #${MODAL_ID} .plc-divider {
        text-align: center;
        font-size: 0.78rem;
        color: #64748b;
        margin: 6px 0 10px 0;
      }
      #${MODAL_ID} .plc-btn-google {
        width: 100%;
        padding: 11px;
        border-radius: 11px;
        border: 1px solid rgba(148, 163, 184, 0.32);
        background: rgba(30, 41, 59, 0.75);
        color: #f8fafc;
        font-weight: 600;
        font-size: 0.92rem;
        cursor: pointer;
        margin-bottom: 8px;
      }
      #${MODAL_ID} .plc-btn-cancel {
        width: 100%;
        padding: 9px;
        border: none;
        background: transparent;
        color: #94a3b8;
        font-size: 0.85rem;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function closeModal() {
    const el = document.getElementById(MODAL_ID);
    if (el) el.remove();
  }

  /**
   * Detecta si un perfil de plux_usuarios es legacy (sin contraseña ni authUid/uid ni email).
   */
  window.esCuentaLegacySinClave = function (userData) {
    if (!userData || typeof userData !== 'object') return false;
    if (userData.email) return false;
    if (userData.password) return false;
    if (userData.authUid || userData.uid) return false;
    if (userData.authMethod === 'firebase_local' || userData.authMethod === 'google') return false;
    return true;
  };

  /**
   * Abre el modal obligatorio para proteger una cuenta legacy @nick antes de ingresar.
   * onComplete(result) recibe { authUid, hashedPass, email, authMethod }.
   */
  window.abrirModalProtegerCuenta = function (nick, userData, onComplete) {
    closeModal();
    injectStyles();

    const safeNick = String(nick || '').replace(/[^a-z0-9_]/gi, '').toLowerCase();
    const hasGoogle =
      typeof firebase !== 'undefined' &&
      firebase.auth &&
      typeof firebase.auth.GoogleAuthProvider === 'function';

    const overlay = document.createElement('div');
    overlay.id = MODAL_ID;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="plc-card">
        <h3 class="plc-title">Protegé tu cuenta @${safeNick}</h3>
        <p class="plc-desc">
          Esta cuenta es antigua y no tiene contraseña. Para evitar que otra persona entre a tu cuenta, elegí una contraseña ahora${hasGoogle ? ' o vinculala con Google' : ''}.
        </p>
        <div class="plc-error" id="plcError"></div>
        <form id="plcForm" autocomplete="off">
          <div class="plc-field">
            <label for="plcPass">Nueva contraseña (mínimo 8 caracteres)</label>
            <input id="plcPass" class="plc-input" type="password" minlength="8" autocomplete="new-password" placeholder="••••••••" required />
          </div>
          <div class="plc-field">
            <label for="plcPassConfirm">Confirmar contraseña</label>
            <input id="plcPassConfirm" class="plc-input" type="password" minlength="8" autocomplete="new-password" placeholder="••••••••" required />
          </div>
          <button type="submit" class="plc-btn-primary" id="plcSaveBtn">Guardar y entrar</button>
        </form>
        ${
          hasGoogle
            ? `<div class="plc-divider">o también podés</div>
               <button type="button" class="plc-btn-google" id="plcGoogleBtn">Vincular con Google</button>`
            : ''
        }
        <button type="button" class="plc-btn-cancel" id="plcCancelBtn">Cancelar</button>
      </div>
    `;
    document.body.appendChild(overlay);

    const errBox = overlay.querySelector('#plcError');
    const passEl = overlay.querySelector('#plcPass');
    const confirmEl = overlay.querySelector('#plcPassConfirm');
    const saveBtn = overlay.querySelector('#plcSaveBtn');
    const googleBtn = overlay.querySelector('#plcGoogleBtn');
    const cancelBtn = overlay.querySelector('#plcCancelBtn');
    const form = overlay.querySelector('#plcForm');

    const showErr = (msg) => {
      errBox.textContent = msg;
      errBox.style.display = 'block';
    };

    const setBusy = (busy) => {
      saveBtn.disabled = busy;
      if (googleBtn) googleBtn.disabled = busy;
      saveBtn.textContent = busy ? 'Guardando...' : 'Guardar y entrar';
    };

    const getDb = () => {
      if (typeof db !== 'undefined' && db) return db;
      if (typeof getFirestoreDb === 'function') return getFirestoreDb();
      if (typeof firebase !== 'undefined' && firebase.firestore) return firebase.firestore();
      return null;
    };

    cancelBtn.addEventListener('click', closeModal);
    setTimeout(() => passEl && passEl.focus(), 60);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox.style.display = 'none';

      const pass = passEl.value || '';
      const confirm = confirmEl.value || '';
      if (pass.length < 8) {
        showErr('La contraseña debe tener al menos 8 caracteres.');
        return;
      }
      if (pass !== confirm) {
        showErr('Las contraseñas no coinciden.');
        return;
      }

      const firestore = getDb();
      if (!firestore) {
        showErr('Base de datos no disponible. Reintentá en unos segundos.');
        return;
      }

      setBusy(true);
      try {
        // Re-verificar en el servidor que nadie haya reclamado la cuenta recién
        const freshSnap = await firestore.collection('plux_usuarios').doc(safeNick).get();
        if (freshSnap.exists && !window.esCuentaLegacySinClave(freshSnap.data())) {
          showErr('Esta cuenta ya fue protegida. Cerrá este cuadro e iniciá sesión con tu contraseña.');
          setBusy(false);
          return;
        }

        const syntheticEmail = `${safeNick}@plux.local`;
        let authUid = null;

        if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
          try {
            const cred = await firebase.auth().createUserWithEmailAndPassword(syntheticEmail, pass);
            authUid = cred && cred.user ? cred.user.uid : null;
          } catch (authErr) {
            if (authErr && authErr.code === 'auth/email-already-in-use') {
              try {
                const signInCred = await firebase.auth().signInWithEmailAndPassword(syntheticEmail, pass);
                authUid = signInCred && signInCred.user ? signInCred.user.uid : null;
              } catch (_) {
                showErr('Esta cuenta ya tiene una contraseña registrada en Firebase Auth.');
                setBusy(false);
                return;
              }
            } else {
              console.warn('Legacy claim Firebase Auth fallback:', authErr);
              if (!firebase.auth().currentUser) {
                try {
                  const anon = await firebase.auth().signInAnonymously();
                  authUid = anon && anon.user ? anon.user.uid : null;
                } catch (_) {}
              } else {
                authUid = firebase.auth().currentUser.uid;
              }
            }
          }
        }

        const hashedPass = await sha256Hex(pass);
        const existingData = freshSnap.exists ? (freshSnap.data() || {}) : {};
        const updatePayload = {
          password: hashedPass,
          authMethod: 'firebase_local',
          migradoLegacyAt: new Date().toISOString(),
          ultimaConexion: new Date().toISOString()
        };
        if (authUid && !existingData.authUid && !existingData.uid) {
          updatePayload.authUid = authUid;
          updatePayload.uid = authUid;
        }

        await firestore.collection('plux_usuarios').doc(safeNick).set(updatePayload, { merge: true });

        closeModal();
        if (typeof showToast === 'function') {
          showToast(`¡Listo! Tu cuenta @${safeNick} ya está protegida.`, 'success');
        }
        if (typeof onComplete === 'function') {
          onComplete({ authUid, hashedPass, authMethod: 'firebase_local' });
        }
      } catch (err) {
        console.error('Error protegiendo cuenta legacy:', err);
        showErr('No se pudo guardar la contraseña: ' + (err && err.message ? err.message : 'error'));
        setBusy(false);
      }
    });

    if (googleBtn) {
      googleBtn.addEventListener('click', async () => {
        errBox.style.display = 'none';
        const firestore = getDb();
        if (!firestore) {
          showErr('Base de datos no disponible.');
          return;
        }
        setBusy(true);
        try {
          const freshSnap = await firestore.collection('plux_usuarios').doc(safeNick).get();
          if (freshSnap.exists && !window.esCuentaLegacySinClave(freshSnap.data())) {
            showErr('Esta cuenta ya fue protegida.');
            setBusy(false);
            return;
          }

          const provider = new firebase.auth.GoogleAuthProvider();
          provider.setCustomParameters({ prompt: 'select_account' });
          const result = await firebase.auth().signInWithPopup(provider);
          const user = result.user;

          const updatePayload = {
            authUid: user.uid,
            uid: user.uid,
            email: user.email || null,
            authMethod: 'google',
            migradoLegacyAt: new Date().toISOString(),
            ultimaConexion: new Date().toISOString()
          };
          await firestore.collection('plux_usuarios').doc(safeNick).set(updatePayload, { merge: true });

          closeModal();
          if (typeof showToast === 'function') {
            showToast(`¡Listo! @${safeNick} quedó vinculada con Google.`, 'success');
          }
          if (typeof onComplete === 'function') {
            onComplete({ authUid: user.uid, email: user.email || null, authMethod: 'google' });
          }
        } catch (err) {
          console.error('Error vinculando Google a cuenta legacy:', err);
          showErr('No se pudo vincular con Google: ' + (err && err.message ? err.message : 'error'));
          setBusy(false);
        }
      });
    }
  };
})();
