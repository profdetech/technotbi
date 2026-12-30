
    (() => {
      "use strict";

      /* Constantes & configuration */
      const DEFAULT_APPS_SCRIPT_URL = "https://script.google.com/a/macros/profdetech.fr/s/AKfycbzWxYljsdRhRB8UjiSWc2CAU9zW2Cnj4vexrqsrYN1POWsZaxkxQwGAyxPtcCLTJHik/exec";
      const SYNC_TIMEOUT_MS = 7000;
      const STORAGE_KEYS = {
        CONFIG: "cockpit_tbi_config_v1",
        CACHE: "cockpit_tbi_data_cache_v1",
        SESSION: "cockpit_tbi_session_state_v1",
        BOARDS: "cockpit_tbi_boards_v1",
        DRAW: "cockpit_tbi_draw_v1"
      };

      const DEMO_PAYLOAD = {"ok":true,"schema_version":"1.0","updated_at":null,"source":"demo","edt":[{"edt_id":"clg_a_m1","etablissement":"Collège Nord","jour":"mardi","libelle":"M1","heure_debut":"08:00","heure_fin":"08:55"},{"edt_id":"clg_a_m2","etablissement":"Collège Nord","jour":"mardi","libelle":"M2","heure_debut":"09:00","heure_fin":"09:55"},{"edt_id":"clg_a_m3","etablissement":"Collège Nord","jour":"mardi","libelle":"M3","heure_debut":"10:15","heure_fin":"11:10"},{"edt_id":"clg_a_m4","etablissement":"Collège Nord","jour":"mardi","libelle":"M4","heure_debut":"11:15","heure_fin":"12:10"},{"edt_id":"clg_a_s1","etablissement":"Collège Nord","jour":"mardi","libelle":"S1","heure_debut":"13:30","heure_fin":"14:25"},{"edt_id":"clg_a_s2","etablissement":"Collège Nord","jour":"mardi","libelle":"S2","heure_debut":"14:30","heure_fin":"15:25"},{"edt_id":"clg_a_s3","etablissement":"Collège Nord","jour":"mardi","libelle":"S3","heure_debut":"15:40","heure_fin":"16:35"},{"edt_id":"clg_a_je_m1","etablissement":"Collège Nord","jour":"jeudi","libelle":"M1","heure_debut":"08:00","heure_fin":"08:55"},{"edt_id":"clg_a_je_m2","etablissement":"Collège Nord","jour":"jeudi","libelle":"M2","heure_debut":"09:00","heure_fin":"09:55"},{"edt_id":"clg_b_m1","etablissement":"Collège Sud","jour":"lundi","libelle":"M1","heure_debut":"08:10","heure_fin":"09:05"},{"edt_id":"clg_b_m2","etablissement":"Collège Sud","jour":"lundi","libelle":"M2","heure_debut":"09:10","heure_fin":"10:05"},{"edt_id":"clg_b_s1","etablissement":"Collège Sud","jour":"vendredi","libelle":"S1","heure_debut":"13:45","heure_fin":"14:40"}],"sequences":[{"seq_id":"5e_seq01","niveau":"5e","titre":"Découvrir les objets techniques","ordre":1,"nb_seances_prevues":4},{"seq_id":"5e_seq02","niveau":"5e","titre":"Architecture d'un objet connecté","ordre":2,"nb_seances_prevues":4},{"seq_id":"5e_seq03","niveau":"5e","titre":"Chaîne d'énergie","ordre":3,"nb_seances_prevues":5},{"seq_id":"5e_seq04","niveau":"5e","titre":"Modélisation 3D et prototypage","ordre":4,"nb_seances_prevues":6},{"seq_id":"4e_seq01","niveau":"4e","titre":"Réseaux informatiques","ordre":1,"nb_seances_prevues":4},{"seq_id":"3e_seq01","niveau":"3e","titre":"Projet robotique autonome","ordre":1,"nb_seances_prevues":6}],"seances":[{"seance_id":"5e_seq03_s01","seq_id":"5e_seq03","rang_dans_seq":1,"titre":"Qu'est-ce que l'énergie ?","edt_id_defaut":"clg_a_m1","pronote_contenu":"Introduction à la notion d'énergie : repérage des formes d'énergie dans la salle de classe et carte mentale collective.","pronote_taf":"Relire la carte mentale et citer 3 exemples d'énergie utilisée à la maison.","statut":"active"},{"seance_id":"5e_seq03_s02","seq_id":"5e_seq03","rang_dans_seq":2,"titre":"Identifier les sources","edt_id_defaut":"clg_a_m1","pronote_contenu":"Découverte des sources d'énergie (renouvelables et non renouvelables). Analyse documentaire en binôme puis mise en commun au tableau.","pronote_taf":"QCM en ligne (10 min) : reconnaitre et classer les sources d'énergie.","statut":"active"},{"seance_id":"5e_seq03_s03","seq_id":"5e_seq03","rang_dans_seq":3,"titre":"Chaîne d'énergie du VAE","edt_id_defaut":"clg_a_m2","pronote_contenu":"Schématisation guidée de la chaîne d'énergie d'un vélo à assistance électrique : alimenter, distribuer, convertir, transmettre.","pronote_taf":"Compléter le schéma vierge de la lampe torche (exercice 2 de la fiche).","statut":"active"}],"etapes":[{"etape_id":"s01_e01","seance_id":"5e_seq03_s01","ordre":1,"titre":"Accueil & accroche","duree_min":8,"type_phase":"consigne","support_type":"slide","url":"https://docs.google.com/presentation/d/EXEMPLE_ID_SLIDES_S01/preview","slide_index":1,"mode_ouverture":"embed","url_secours":"local/s01_accroche.pdf","feuille_defaut":""},{"etape_id":"s01_e02","seance_id":"5e_seq03_s01","ordre":2,"titre":"Chasse aux énergies","duree_min":17,"type_phase":"tp","support_type":"site","url":"https://exemple-ressource-pedagogique.fr/formes-energie","slide_index":null,"mode_ouverture":"externe","url_secours":"local/s01_animation.pdf","feuille_defaut":""},{"etape_id":"s01_e03","seance_id":"5e_seq03_s01","ordre":3,"titre":"Carte mentale","duree_min":20,"type_phase":"tp","support_type":"feuille","url":"","slide_index":null,"mode_ouverture":"embed","url_secours":"","feuille_defaut":"pointillee"},{"etape_id":"s01_e04","seance_id":"5e_seq03_s01","ordre":4,"titre":"Synthèse « À retenir »","duree_min":10,"type_phase":"bilan","support_type":"feuille","url":"","slide_index":null,"mode_ouverture":"embed","url_secours":"","feuille_defaut":"modele"},{"etape_id":"s02_e01","seance_id":"5e_seq03_s02","ordre":1,"titre":"Accroche","duree_min":10,"type_phase":"consigne","support_type":"slide","url":"https://docs.google.com/presentation/d/EXEMPLE_ID_SLIDES_S02/preview","slide_index":3,"mode_ouverture":"embed","url_secours":"local/fiche_accroche.pdf","feuille_defaut":""},{"etape_id":"s02_e02","seance_id":"5e_seq03_s02","ordre":2,"titre":"Étude documentaire","duree_min":15,"type_phase":"tp","support_type":"doc","url":"https://docs.google.com/document/d/EXEMPLE_ID_DOC_S02/preview","slide_index":null,"mode_ouverture":"embed","url_secours":"local/fiche_sources.pdf","feuille_defaut":""},{"etape_id":"s02_e03","seance_id":"5e_seq03_s02","ordre":3,"titre":"Classer les sources","duree_min":10,"type_phase":"tp","support_type":"site","url":"https://exemple-ressource-pedagogique.fr/sources-energie","slide_index":null,"mode_ouverture":"externe","url_secours":"local/jeu_sources_offline.pdf","feuille_defaut":""},{"etape_id":"s02_e04","seance_id":"5e_seq03_s02","ordre":4,"titre":"Mise en commun","duree_min":10,"type_phase":"bilan","support_type":"feuille","url":"","slide_index":null,"mode_ouverture":"embed","url_secours":"","feuille_defaut":"quadrillee"},{"etape_id":"s02_e05","seance_id":"5e_seq03_s02","ordre":5,"titre":"Trace écrite & TAF","duree_min":10,"type_phase":"bilan","support_type":"feuille","url":"","slide_index":null,"mode_ouverture":"embed","url_secours":"","feuille_defaut":"lignee"},{"etape_id":"s03_e01","seance_id":"5e_seq03_s03","ordre":1,"titre":"Rappel & consigne","duree_min":5,"type_phase":"consigne","support_type":"slide","url":"https://docs.google.com/presentation/d/EXEMPLE_ID_SLIDES_S03/preview","slide_index":1,"mode_ouverture":"embed","url_secours":"local/s03_rappel.pdf","feuille_defaut":""},{"etape_id":"s03_e02","seance_id":"5e_seq03_s03","ordre":2,"titre":"Analyse du VAE","duree_min":20,"type_phase":"tp","support_type":"doc","url":"https://docs.google.com/document/d/EXEMPLE_ID_DOC_VAE/preview","slide_index":null,"mode_ouverture":"embed","url_secours":"local/s03_vae.pdf","feuille_defaut":""},{"etape_id":"s03_e03","seance_id":"5e_seq03_s03","ordre":3,"titre":"Schéma fonctionnel","duree_min":15,"type_phase":"tp","support_type":"feuille","url":"","slide_index":null,"mode_ouverture":"embed","url_secours":"","feuille_defaut":"quadrillee"},{"etape_id":"s03_e04","seance_id":"5e_seq03_s03","ordre":4,"titre":"Correction & devoirs","duree_min":10,"type_phase":"bilan","support_type":"slide","url":"https://docs.google.com/presentation/d/EXEMPLE_ID_SLIDES_S03/preview","slide_index":7,"mode_ouverture":"embed","url_secours":"local/s03_corrige.pdf","feuille_defaut":""}]};

      const PHASE_COLORS = { consigne: "#3b82f6", tp: "#14b8a6", bilan: "#f59e0b", correction: "#8b5cf6", evaluation: "#ef4444", autre: "#64748b" };
      const BOARD_META = {
        noir: { label: "Écran noir", bgClass: "board-noir" },
        blanc: { label: "Tableau blanc / craie", bgClass: "board-blanc" },
        quadrillee: { label: "Feuille quadrillée", bgClass: "board-quadrillee-grands" },
        lignee: { label: "Feuille lignée", bgClass: "board-lignee" },
        pointillee: { label: "Feuille pointillée", bgClass: "board-pointillee" },
        modele: { label: "Modèle de séance", bgClass: "board-modele" },
        isometrique: { label: "Feuille isométrique", bgClass: "board-isometrique" }
      };
      const COLORS_LIGHT = ["#0f172a", "#dc2626", "#0284c7", "#16a34a", "#facc15", "#9333ea"];
      const COLORS_DARK  = ["#ffffff", "#fde047", "#38bdf8", "#86efac", "#fb7185", "#c084fc"];
      const clearedUndoMap = {};
      const _lastClock = {}; // garde-fou : évite de réécrire le DOM quand le texte n'a pas changé

      /* État de l'application */
      const state = {
        config: {
          appsScriptUrl: DEFAULT_APPS_SCRIPT_URL, token: "", includeBrouillons: false,
          clockOffsetSec: 0, alertSoundEnabled: true, timerSoundEnabled: true,
          dockPinned: false, timelineCollapsed: false
        },
        data: DEMO_PAYLOAD, dataSource: "demo", lastSyncAt: null, lastSyncStatus: "demo",
        lastSyncMessage: "Données d'exemple intégrées (en attente de synchro Google Sheets)",
        dockOpen: false, focusMode: false, floatingTimerOpen: false, floatingTimerXL: false,
        tbiMenuOpen: false,
        activeSeanceId: null, activeEtapeId: null, activeEdtId: null,
        customEndTs: null, customEdtLabel: null, stepStartTs: Date.now(),
        visitedEtapeIds: [], overrideEmbedEtapeId: null, overrideEmbedUrl: null,
        lienClasseActive: null, // { url, classe, titre } — lien externe spécifique à afficher en carte de lancement
        manualBoardMode: null, boardVariants: { blanc: "clair", quadrillee: "grands" },
        drawTool: "pen", drawColorIdx: 0, drawCustomColor: null, drawSize: 6, boardsData: {},
        timer: { totalSec: 300, remainingSec: 300, running: false, endTs: null, finishedAlerted: false },
        edtAlert5mPlayedFor: null, edtAlert0mPlayedFor: null,
        semaineActive: null, // "A" | "B" | "vacances" | null — détecté automatiquement depuis Calendrier_AB au démarrage
        audioCtx: null, micStream: null, micAnalyser: null, micRaf: null,
        drawState: { listText: "", drawn: [], noRepeat: true }
      };

      /* Utilitaires DOM & helpers */
      const $ = (id) => document.getElementById(id);
      const loadJson = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } };
      const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
      const escapeHtml = (s) => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
      const safeUrl = (raw) => {
        const s = String(raw || "").trim();
        return (!s || /^(javascript|data|vbscript):/i.test(s)) ? "" : s;
      };

      function buildEmbedUrl(etape) {
        let url = safeUrl(etape.url);
        if (!url) return "";
        const sm = url.match(/^https:\/\/docs\.google\.com\/presentation\/d\/([a-zA-Z0-9_-]+)/);
        if (sm) {
          if (!/\/embed/.test(url)) url = `https://docs.google.com/presentation/d/${sm[1]}/preview`;
          if (etape.slide_index && Number(etape.slide_index) > 0 && !/#slide=/.test(url)) url += `#slide=id.p${Number(etape.slide_index)}`;
          return url;
        }
        const dm = url.match(/^https:\/\/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/);
        if (dm && !/\/(preview|pub)/.test(url)) return `https://docs.google.com/document/d/${dm[1]}/preview`;
        const xm = url.match(/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
        if (xm && !/\/(preview|pubhtml)/.test(url)) return `https://docs.google.com/spreadsheets/d/${xm[1]}/preview`;
        return url;
      }
      function buildExternalUrl(etape) {
        const raw = safeUrl(etape.url);
        if (!raw) return "";
        if (etape.support_type === "slide" && etape.slide_index && Number(etape.slide_index) > 0 && !/#slide=/.test(raw)) return `${raw}#slide=id.p${Number(etape.slide_index)}`;
        return raw;
      }
      function showToast(msg, kind = "info", ms = 3600) {
        const el = document.createElement("div");
        el.className = `toast ${kind}`; el.textContent = msg;
        $("toast-container").appendChild(el);
        setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.25s ease"; setTimeout(() => el.remove(), 260); }, ms);
      }
      function formatMMSS(sec) {
        const s = Math.max(0, Math.floor(sec));
        const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
        return h > 0 ? `${h}:${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}` : `${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}`;
      }
      function formatDateTimeShort(v) {
        if (!v) return "jamais";
        const d = new Date(v);
        return isNaN(d.getTime()) ? "inconnue" : d.toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
      }
      function playChime(type) {
        try {
          if (!state.audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; state.audioCtx = new AC(); }
          if (state.audioCtx.state === "suspended") state.audioCtx.resume();
          const ctx = state.audioCtx, now = ctx.currentTime;
          const notes = type === "5min" ? [{ f: 523.25, t: 0, d: 0.28 }, { f: 659.25, t: 0.24, d: 0.36 }]
            : type === "end" ? [{ f: 587.33, t: 0, d: 0.22 }, { f: 440, t: 0.22, d: 0.45 }]
            : [{ f: 660, t: 0, d: 0.18 }, { f: 880, t: 0.16, d: 0.25 }];
          notes.forEach((n) => {
            const osc = ctx.createOscillator(), g = ctx.createGain();
            osc.type = "sine"; osc.frequency.setValueAtTime(n.f, now + n.t);
            g.gain.setValueAtTime(0.0001, now + n.t);
            g.gain.exponentialRampToValueAtTime(0.14, now + n.t + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
            osc.connect(g); g.connect(ctx.destination);
            osc.start(now + n.t); osc.stop(now + n.t + n.d + 0.04);
          });
        } catch {}
      }

      /* Accesseurs */
      const getSeances = () => state.data.seances || [];
      const getSequences = () => state.data.sequences || [];
      const getEdts = () => state.data.edt || [];
      const getEtapesForSeance = (sid) => (state.data.etapes || []).filter((e) => e.seance_id === sid).sort((a, b) => (Number(a.ordre) || 0) - (Number(b.ordre) || 0));
      const getActiveSeance = () => getSeances().find((s) => s.seance_id === state.activeSeanceId) || getSeances()[0] || null;
      const getSequenceById = (id) => getSequences().find((q) => q.seq_id === id) || null;
      const getActiveEtape = () => {
        const sea = getActiveSeance(); if (!sea) return null;
        const et = getEtapesForSeance(sea.seance_id);
        return et.find((e) => e.etape_id === state.activeEtapeId) || et[0] || null;
      };
      const getActiveEdt = () => {
        if (state.customEndTs) return null;
        const sea = getActiveSeance();
        const id = state.activeEdtId || (sea ? sea.edt_id_defaut : null);
        return getEdts().find((x) => x.edt_id === id) || null;
      };
      const getActiveEdtClasse = () => {
        const edt = getActiveEdt();
        return edt ? String(edt.classe || "") : "";
      };
      const getLienClassePourEtape = (et) => {
        if (!et) return null;
        const classe = getActiveEdtClasse();
        return (state.data.liens_classes || []).find((l) => String(l.titre_etape || "") === String(et.titre || "") && (!classe || String(l.classe || "") === classe)) || null;
      };
      const getObjectifsDeLaSeanceActive = () => {
        const sea = getActiveSeance(); if (!sea) return [];
        const raw = String(sea.objectifs || "").trim();
        if (!raw) return [];
        return raw.split(/[;\n]/).map((o) => o.trim()).filter(Boolean);
      };
      const getClasseLienClasse = () => {
        const classe = getActiveEdtClasse();
        if (!classe) return null;
        return (state.data.liens_classes || []).find((l) => String(l.classe || "") === classe) || null;
      };
      const getActiveBoardKey = () => {
        if (state.manualBoardMode) return state.manualBoardMode;
        const et = getActiveEtape();
        return (et && et.support_type === "feuille") ? (BOARD_META[et.feuille_defaut] ? et.feuille_defaut : "blanc") : null;
      };
      const getBoardStorageKey = (bk) => `${getActiveSeance()?.seance_id || "global"}::${bk}`;
      const isDarkBoard = (bk) => bk === "noir" || (bk === "blanc" && state.boardVariants.blanc === "craie");

      /* Persistance */
      const persistConfig = () => saveJson(STORAGE_KEYS.CONFIG, state.config);
      const persistBoards = () => saveJson(STORAGE_KEYS.BOARDS, state.boardsData);
      const persistDraw = () => saveJson(STORAGE_KEYS.DRAW, state.drawState);
      const persistSession = () => saveJson(STORAGE_KEYS.SESSION, {
        activeSeanceId: state.activeSeanceId, activeEtapeId: state.activeEtapeId, activeEdtId: state.activeEdtId,
        customEndTs: state.customEndTs, customEdtLabel: state.customEdtLabel, stepStartTs: state.stepStartTs,
        visitedEtapeIds: state.visitedEtapeIds, manualBoardMode: state.manualBoardMode, boardVariants: state.boardVariants
      });

      function isValidPayload(d) {
        return Boolean(d && typeof d === "object" && d.ok !== false && Array.isArray(d.edt) && Array.isArray(d.sequences) && Array.isArray(d.seances) && Array.isArray(d.etapes));
      }
      function ensureValidSelection() {
        const seances = getSeances();
        if (!seances.length) { state.activeSeanceId = null; state.activeEtapeId = null; return; }
        let sea = seances.find((s) => s.seance_id === state.activeSeanceId);
        if (!sea) {
          sea = seances.find((s) => s.seance_id === "5e_seq03_s02") || seances[0];
          state.activeSeanceId = sea.seance_id; state.activeEdtId = sea.edt_id_defaut || null;
          state.visitedEtapeIds = []; state.stepStartTs = Date.now();
        }
        const etapes = getEtapesForSeance(sea.seance_id);
        if (!etapes.length) { state.activeEtapeId = null; return; }
        if (!etapes.find((e) => e.etape_id === state.activeEtapeId)) { state.activeEtapeId = etapes[0].etape_id; state.stepStartTs = Date.now(); }
      }
      function restoreAll() {
        const cfg = loadJson(STORAGE_KEYS.CONFIG, null);
        if (cfg && typeof cfg === "object") { state.config = { ...state.config, ...cfg }; if (!state.config.appsScriptUrl) state.config.appsScriptUrl = DEFAULT_APPS_SCRIPT_URL; }
        const cache = loadJson(STORAGE_KEYS.CACHE, null);
        if (cache && isValidPayload(cache.payload)) {
          state.data = cache.payload; state.dataSource = "cache";
          state.lastSyncAt = cache.syncedAt || cache.payload.updated_at || null;
          state.lastSyncStatus = "ok"; state.lastSyncMessage = `Cache local chargé (${formatDateTimeShort(state.lastSyncAt)})`;
        }
        const sess = loadJson(STORAGE_KEYS.SESSION, null);
        if (sess && typeof sess === "object") {
          state.activeSeanceId = sess.activeSeanceId || null; state.activeEtapeId = sess.activeEtapeId || null;
          state.activeEdtId = sess.activeEdtId || null;
          state.customEndTs = sess.customEndTs && sess.customEndTs > Date.now() ? sess.customEndTs : null;
          state.customEdtLabel = state.customEndTs ? (sess.customEdtLabel || "Créneau libre") : null;
          state.stepStartTs = sess.stepStartTs || Date.now();
          state.visitedEtapeIds = Array.isArray(sess.visitedEtapeIds) ? sess.visitedEtapeIds : [];
          state.manualBoardMode = sess.manualBoardMode || null;
          if (sess.boardVariants) state.boardVariants = { ...state.boardVariants, ...sess.boardVariants };
        }
        const bd = loadJson(STORAGE_KEYS.BOARDS, null); if (bd && typeof bd === "object") state.boardsData = bd;
        const dr = loadJson(STORAGE_KEYS.DRAW, null); if (dr && typeof dr === "object") state.drawState = { ...state.drawState, ...dr };
        ensureValidSelection();
      }

      /* Synchro Google Apps Script */
      function buildAppsScriptRequestUrl() {
        const base = String(state.config.appsScriptUrl || "").trim(); if (!base) return "";
        const u = new URL(base);
        if (state.config.token) u.searchParams.set("token", state.config.token);
        if (state.config.includeBrouillons) u.searchParams.set("include_brouillons", "1");
        u.searchParams.set("_ts", String(Date.now()));
        return u.toString();
      }
      function fetchJsonWithTimeout(url, ms) {
        const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
        return fetch(url, { method: "GET", redirect: "follow", signal: ac.signal })
          .then(async (r) => {
            const txt = await r.text();
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            if (txt.trim().startsWith("<")) throw new Error("Réponse HTML reçue (connexion Google requise)");
            return JSON.parse(txt.trim());
          }).finally(() => clearTimeout(t));
      }
      function jsonpWithTimeout(baseUrl, ms) {
        return new Promise((resolve, reject) => {
          const cb = "__cockpitTbiCb_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
          const sc = document.createElement("script"); let done = false;
          const clean = () => { clearTimeout(t); try { delete window[cb]; } catch { window[cb] = undefined; } sc.remove(); };
          const t = setTimeout(() => { if (!done) { done = true; clean(); reject(new Error("Délai dépassé (JSONP)")); } }, ms);
          window[cb] = (d) => { if (!done) { done = true; clean(); resolve(d); } };
          sc.onerror = () => { if (!done) { done = true; clean(); reject(new Error("Blocage réseau / session Google requise")); } };
          const u = new URL(baseUrl); u.searchParams.set("callback", cb); sc.src = u.toString(); document.head.appendChild(sc);
        });
      }
      let isSyncing = false;
      async function syncFromAppsScript() {
        if (isSyncing) return;
        if (!String(state.config.appsScriptUrl || "").trim()) { showToast("Aucune URL Apps Script configurée.", "warn"); return; }
        isSyncing = true; $("btn-refresh").classList.add("syncing"); $("btn-refresh").disabled = true;
        try {
          const reqUrl = buildAppsScriptRequestUrl();
          let payload = null, used = "fetch";
          try { payload = await fetchJsonWithTimeout(reqUrl, SYNC_TIMEOUT_MS); }
          catch { used = "jsonp"; payload = await jsonpWithTimeout(reqUrl, SYNC_TIMEOUT_MS); }
          if (payload && payload.ok === false) throw new Error(payload.message || payload.error || "Erreur Apps Script");
          if (!isValidPayload(payload)) throw new Error("Format JSON invalide");
          const syncedAt = new Date().toISOString();
          state.data = payload; state.dataSource = "live"; state.lastSyncAt = syncedAt; state.lastSyncStatus = "ok";
          const wc = Array.isArray(payload.warnings) ? payload.warnings.length : 0;
          state.lastSyncMessage = `Synchro OK (${formatDateTimeShort(syncedAt)} · ${used})${wc ? ` · ${wc} alerte(s)` : ""}`;
          saveJson(STORAGE_KEYS.CACHE, { syncedAt, payload });
          ensureValidSelection(); persistSession(); renderAll();
          showToast(`Synchronisé : ${payload.seances.length} séance(s), ${payload.etapes.length} étape(s)`, wc ? "warn" : "ok");
        } catch (err) {
          const msg = err?.message || String(err);
          state.lastSyncStatus = navigator.onLine ? "err" : "offline";
          state.lastSyncMessage = navigator.onLine ? `Échec (${msg}) — cache conservé` : "Hors ligne — cache conservé";
          renderSyncStatus(); showToast(`Synchro impossible : ${msg}. Cache conservé.`, "err", 4800);
        } finally {
          isSyncing = false; $("btn-refresh").classList.remove("syncing"); $("btn-refresh").disabled = false;
        }
      }

      /* Layout & Rendu */
      function applyLayoutClasses() {
        const app = $("app");
        app.classList.toggle("dock-pinned", Boolean(state.config.dockPinned));
        app.classList.toggle("tl-collapsed", Boolean(state.config.timelineCollapsed));
        app.classList.toggle("focus-mode", Boolean(state.focusMode));
        const dockOpen = state.dockOpen && !state.focusMode;
        $("dock").classList.toggle("open", dockOpen && !state.config.dockPinned);
        $("dock-backdrop").classList.toggle("hidden", !(dockOpen && !state.config.dockPinned));
        $("btn-pin-dock").classList.toggle("active", Boolean(state.config.dockPinned));
        $("btn-toggle-tl-size").textContent = state.config.timelineCollapsed ? "▴" : "▾";
        $("focus-pill").classList.toggle("hidden", !state.focusMode);
        $("floating-timer").classList.toggle("hidden", !state.floatingTimerOpen);
        $("floating-timer").classList.toggle("xl", Boolean(state.floatingTimerXL));
        $("btn-ft-size").textContent = state.floatingTimerXL ? "M" : "XL";
        requestAnimationFrame(resizeActiveCanvasAndRedraw);
      }
      function setDockOpen(open) {
        if (state.config.dockPinned && !open) { state.config.dockPinned = false; persistConfig(); }
        state.dockOpen = open; applyLayoutClasses();
      }
      function toggleFocusMode(force) {
        const next = typeof force === "boolean" ? force : !state.focusMode;
        state.focusMode = next;
        $("timer-popover").classList.add("hidden");
        $("embed-help-popover").classList.add("hidden");
        if (next) state.dockOpen = false;
        applyLayoutClasses();
        if (next) showToast("Mode Focus actif — touche Z ou Échap pour revenir.", "info", 2200);
      }
      function renderAll() {
        applyLayoutClasses(); renderSyncStatus(); renderDockSession();
        renderStage(); renderTimeline(); renderTimerDisplay(); renderAlertSoundIcon(); renderBoardToolbar();
      }
      function renderSyncStatus() {
        const sc = state.lastSyncStatus === "ok" ? "ok" : state.lastSyncStatus === "err" ? "err" : state.lastSyncStatus === "offline" ? "offline" : "demo";
        const cm = { ok: "#22c55e", demo: "#f59e0b", err: "#ef4444", offline: "#94a3b8" };
        $("sync-dot").className = "status-dot " + sc;
        $("topbar-sync-dot").style.background = cm[sc];
        $("sync-text").textContent = state.lastSyncMessage;
        $("dock-source-sub").textContent = state.dataSource === "live" ? "Google Sheets connecté" : state.dataSource === "cache" ? "Cache local actif" : "Mode démo hors ligne";
      }
      function renderDockSession() {
        const sea = getActiveSeance();
        if (!sea) { $("dock-niveau-badge").textContent = "—"; $("dock-seq-title").textContent = "Aucune séance"; $("dock-seance-title").textContent = "Actualiser"; $("dock-seance-meta").textContent = "—"; return; }
        const seq = getSequenceById(sea.seq_id), et = getEtapesForSeance(sea.seance_id);
        const dur = et.reduce((a, e) => a + (Number(e.duree_min) || 0), 0), tot = seq ? Number(seq.nb_seances_prevues) || 0 : 0;
        $("dock-niveau-badge").textContent = seq ? seq.niveau : "—";
        $("dock-seq-title").textContent = seq ? seq.titre : sea.seq_id;
        $("dock-seance-title").textContent = sea.titre;
        $("dock-seance-meta").textContent = (tot ? `Séance ${sea.rang_dans_seq}/${tot}` : `Séance ${sea.rang_dans_seq}`) + ` · ${et.length} étapes · ${dur} min`;
      }
      function renderStage() {
        const sea = getActiveSeance(), et = getActiveEtape(), seq = sea ? getSequenceById(sea.seq_id) : null;
        const bk = getActiveBoardKey(), isManual = Boolean(state.manualBoardMode);
        if (et) {
          const pill = $("stage-phase-pill");
          pill.textContent = isManual ? (BOARD_META[bk]?.label || bk) : (et.type_phase || et.support_type || "étape");
          pill.style.background = isManual ? "#334155" : (PHASE_COLORS[(et.type_phase || "").toLowerCase()] || PHASE_COLORS.autre);
          $("stage-title").textContent = isManual ? `${BOARD_META[bk]?.label || bk} — ${et.titre}` : et.titre;
          const parts = []; if (seq) parts.push(`${seq.niveau} · ${seq.titre}`); if (sea) parts.push(sea.titre); if (et.duree_min) parts.push(`${et.duree_min} min`);
          $("stage-sub").textContent = parts.join("  ›  ");
        } else {
          $("stage-phase-pill").textContent = "TBI"; $("stage-phase-pill").style.background = "#334155";
          $("stage-title").textContent = "Aucune étape"; $("stage-sub").textContent = "Vérifiez la synchro";
        }
        document.querySelectorAll(".board-chip").forEach((b) => b.classList.toggle("active", b.dataset.board === bk));
        $("btn-tool-blackout").classList.toggle("blackout-active", bk === "noir");
        $("btn-tool-boards").classList.toggle("active", Boolean(bk && bk !== "noir"));
        const canResume = Boolean(isManual && et && et.support_type !== "feuille");
        $("btn-resume-support").classList.toggle("hidden", !canResume);
        $("bt-resume").classList.toggle("hidden", !canResume);
        const backupUrl = et ? safeUrl(et.url_secours) : "", extUrl = et ? buildExternalUrl(et) : "";
        $("btn-open-backup").classList.toggle("hidden", !backupUrl);
        $("btn-help-backup").classList.toggle("hidden", !backupUrl);
        $("btn-open-external").disabled = !extUrl;
        $("btn-open-external").style.opacity = extUrl ? "1" : "0.4";

        const lienCourant = et ? getLienClassePourEtape(et) : null;
        const badge = $("btn-lien-classe"), badgeVal = $("lien-classe-val");
        if (lienCourant && lienCourant.url) { badgeVal.textContent = String(lienCourant.classe || ""); badge.classList.remove("hidden"); } else { badge.classList.add("hidden"); }

        const btnObj = $("btn-show-objectifs"), btnCl = $("btn-open-classroom");
        // Objectifs : toujours visible, désactivé si aucun objectif pour cette séance
        btnObj.classList.remove("hidden");
        const objectifs = getObjectifsDeLaSeanceActive();
        btnObj.disabled = !objectifs.length;
        btnObj.style.opacity = objectifs.length ? "1" : "0.45";
        btnObj.title = objectifs.length ? "Objectifs de la séance" : "Aucun objectif renseigné pour cette séance";
        // Classroom : toujours visible, désactivé si pas de lien pour cette classe
        const lienClasse = getClasseLienClasse();
        btnCl.classList.remove("hidden");
        btnCl.disabled = !lienClasse;
        btnCl.style.opacity = lienClasse ? "1" : "0.45";
        btnCl.title = lienClasse ? "Page Classroom de la classe " + String(lienClasse.classe || "") : "Aucune classe liée";

        $("iframe-layer").classList.add("hidden");
        $("external-layer").classList.add("hidden");
        $("board-layer").classList.add("hidden");
        $("btn-embed-help").classList.add("hidden");
        $("embed-help-popover").classList.add("hidden");

        // Lien externe spécifique à une classe (Liens_Classes, mode externe) : carte de lancement
        if (state.lienClasseActive) {
          $("external-layer").classList.remove("hidden");
          $("ext-title").textContent = state.lienClasseActive.titre || "Lien externe";
          $("ext-desc").textContent = `Lien spécifique pour la classe ${state.lienClasseActive.classe} — ouverture dans un onglet dédié.`;
          $("ext-url-box").textContent = state.lienClasseActive.url;
          $("btn-ext-launch").classList.remove("hidden");
          $("btn-ext-try-embed").classList.add("hidden");
          $("btn-ext-backup").classList.add("hidden");
          requestAnimationFrame(() => { resizeActiveCanvasAndRedraw(); renderBoardToolbar(); });
          return;
        }

        if (bk) {
          $("board-layer").classList.remove("hidden");
          applyBoardAppearance(bk);
          requestAnimationFrame(() => { resizeActiveCanvasAndRedraw(); renderBoardToolbar(); });
          return;
        }
        if (!et) {
          $("external-layer").classList.remove("hidden");
          $("ext-title").textContent = "Aucune étape à afficher";
          $("ext-desc").textContent = "Sélectionnez une séance ou synchronisez votre Google Sheet.";
          $("ext-url-box").textContent = "—";
          $("btn-ext-launch").classList.add("hidden");
          $("btn-ext-try-embed").classList.add("hidden");
          $("btn-ext-backup").classList.add("hidden");
        } else if (!state.overrideEmbedUrl && (!extUrl || (et.mode_ouverture === "externe" && state.overrideEmbedEtapeId !== et.etape_id))) {
          $("external-layer").classList.remove("hidden");
          $("ext-title").textContent = extUrl ? et.titre : "URL de support manquante";
          $("ext-desc").textContent = extUrl ? `Ce support (${et.support_type || "site"}) est paramétré en ouverture externe.` : "Aucune URL renseignée. Vous pouvez annoter ou ouvrir un fond de tableau.";
          $("ext-url-box").textContent = extUrl || "—";
          $("btn-ext-launch").classList.toggle("hidden", !extUrl);
          $("btn-ext-try-embed").classList.toggle("hidden", !extUrl);
          $("btn-ext-backup").classList.toggle("hidden", !backupUrl);
        } else {
          $("iframe-layer").classList.remove("hidden");
          $("btn-embed-help").classList.remove("hidden");
          const src = state.overrideEmbedUrl || buildEmbedUrl(et), iframe = $("support-iframe");
          if (iframe.dataset.loadedSrc !== src) { iframe.dataset.loadedSrc = src; iframe.src = src; }
        }
        requestAnimationFrame(() => { resizeActiveCanvasAndRedraw(); renderBoardToolbar(); });
      }
      function applyBoardAppearance(bk) {
        const bg = $("board-bg"), tpl = $("board-template"), hint = $("blackout-hint"), vBtn = $("bt-variant-toggle");
        bg.className = "";
        if (bk === "blanc") {
          bg.classList.add(state.boardVariants.blanc === "craie" ? "board-craie" : "board-blanc");
          vBtn.classList.remove("hidden"); vBtn.textContent = state.boardVariants.blanc === "craie" ? "Mode blanc" : "Mode craie";
        } else if (bk === "quadrillee") {
          bg.classList.add(state.boardVariants.quadrillee === "petits" ? "board-quadrillee-petits" : "board-quadrillee-grands");
          vBtn.classList.remove("hidden"); vBtn.textContent = state.boardVariants.quadrillee === "petits" ? "Grands carreaux" : "Petits carreaux";
        } else {
          bg.classList.add(BOARD_META[bk]?.bgClass || "board-blanc"); vBtn.classList.add("hidden");
        }
        if (bk === "modele") {
          tpl.classList.remove("hidden");
          const sea = getActiveSeance(), seq = sea ? getSequenceById(sea.seq_id) : null;
          $("tpl-title").textContent = sea ? `À retenir — ${sea.titre}` : "À retenir";
          $("tpl-meta").textContent = seq ? `${seq.niveau} · ${seq.titre}` : "";
          $("tpl-contenu").textContent = sea?.pronote_contenu || "Objectif de la séance…";
          $("tpl-taf").textContent = sea?.pronote_taf || "Aucun travail à faire renseigné.";
        } else { tpl.classList.add("hidden"); }
        const isBlack = bk === "noir";
        hint.classList.toggle("hidden", !isBlack);
        $("board-canvas").style.pointerEvents = isBlack ? "none" : "auto";
        renderBoardToolbar();
      }

      /* Menu TBI & Double Canvas (board + overlay transparent) */
      function getCurrentCanvasTarget() {
        const bk = getActiveBoardKey();
        if (bk) {
          if (bk === "noir") return null;
          return { mode: "board", key: getBoardStorageKey(bk), boardKey: bk, canvas: $("board-canvas"), ctx: $("board-canvas").getContext("2d"), isDark: isDarkBoard(bk) };
        }
        const sea = getActiveSeance(), et = getActiveEtape();
        return { mode: "overlay", key: `${sea?.seance_id || "global"}::overlay::${et?.etape_id || "none"}`, boardKey: null, canvas: $("overlay-canvas"), ctx: $("overlay-canvas").getContext("2d"), isDark: false };
      }
      function getActiveStrokeColor(isDark) {
        if (state.drawCustomColor) return state.drawCustomColor;
        const pal = isDark ? COLORS_DARK : COLORS_LIGHT;
        return pal[state.drawColorIdx] || pal[0];
      }
      function updateTbiInkBadge() {
        const t = getCurrentCanvasTarget();
        $("tbi-ink-dot").classList.toggle("hidden", !(t && state.boardsData[t.key]?.length));
      }
      function syncTbiUi() {
        const bk = getActiveBoardKey(), isBlack = bk === "noir", isBoard = Boolean(bk);
        const ov = $("overlay-canvas"), tb = $("tbi-toolbar");
        ov.classList.toggle("hidden", isBoard);
        if (!isBoard) {
          ov.style.pointerEvents = (state.tbiMenuOpen && state.drawTool !== "pointer") ? "auto" : "none";
          ov.style.cursor = state.drawTool === "eraser" ? "cell" : "crosshair";
        } else if (!isBlack) {
          $("board-canvas").style.pointerEvents = state.drawTool === "pointer" ? "none" : "auto";
          $("board-canvas").style.cursor = state.drawTool === "eraser" ? "cell" : "crosshair";
        }
        tb.classList.toggle("hidden", !state.tbiMenuOpen || isBlack);
        $("btn-toggle-tbi-menu").classList.toggle("active", state.tbiMenuOpen && !isBlack);
        $("bt-pointer").classList.toggle("hidden", isBoard);
        if (!isBoard) $("bt-variant-toggle").classList.add("hidden");
        updateTbiInkBadge();
      }
      function renderBoardToolbar() {
        const target = getCurrentCanvasTarget(), pal = (target && target.isDark) ? COLORS_DARK : COLORS_LIGHT;
        const wrap = $("bt-colors"); wrap.innerHTML = "";
        pal.forEach((hex, idx) => {
          const btn = document.createElement("button");
          btn.className = "color-dot" + (!state.drawCustomColor && state.drawColorIdx === idx ? " active" : "");
          btn.style.background = hex; btn.title = `Couleur ${idx + 1}`;
          btn.addEventListener("click", () => {
            state.drawCustomColor = null; state.drawColorIdx = idx;
            if (state.drawTool === "eraser" || state.drawTool === "pointer") state.drawTool = "pen";
            renderBoardToolbar();
          });
          wrap.appendChild(btn);
        });
        $("bt-color-custom-wrap").classList.toggle("active", Boolean(state.drawCustomColor));
        if (state.drawCustomColor) $("bt-color-custom").value = state.drawCustomColor;
        $("bt-pointer").classList.toggle("active", state.drawTool === "pointer");
        $("bt-pen").classList.toggle("active", state.drawTool === "pen");
        $("bt-marker").classList.toggle("active", state.drawTool === "marker");
        $("bt-highlighter").classList.toggle("active", state.drawTool === "highlighter");
        $("bt-eraser").classList.toggle("active", state.drawTool === "eraser");
        document.querySelectorAll(".size-dot-btn").forEach((b) => b.classList.toggle("active", Number(b.dataset.size) === state.drawSize));
        $("bt-size-slider").value = String(state.drawSize);
        $("bt-size-label").textContent = `${state.drawSize} px`;
        const strokes = target ? (state.boardsData[target.key] || []) : [];
        const hasBk = Boolean(target && clearedUndoMap[target.key]?.length);
        $("bt-undo").disabled = !(strokes.length > 0 || hasBk);
        $("bt-clear").disabled = strokes.length === 0;
        syncTbiUi();
      }

      let activeStroke = null, activeTargetKey = null;
      function resizeActiveCanvasAndRedraw() {
        const t = getCurrentCanvasTarget(); if (!t) return;
        const rect = (t.mode === "board" ? $("board-layer") : $("stage-viewport")).getBoundingClientRect();
        if (rect.width < 10 || rect.height < 10) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(rect.width * dpr), h = Math.round(rect.height * dpr);
        if (t.canvas.width !== w || t.canvas.height !== h) {
          t.canvas.width = w; t.canvas.height = h;
          t.canvas.style.width = rect.width + "px"; t.canvas.style.height = rect.height + "px";
        }
        t.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        redrawStrokes(t.ctx, rect.width, rect.height, t.key, false);
      }
      function redrawStrokes(ctx, w, h, key, skipClear = false) {
        if (!skipClear) ctx.clearRect(0, 0, w, h);
        if (!key) return;
        (state.boardsData[key] || []).forEach((st) => drawSingleStroke(ctx, st, w, h));
        if (activeStroke && activeTargetKey === key) drawSingleStroke(ctx, activeStroke, w, h);
      }
      function drawSingleStroke(ctx, st, w, h) {
        if (!st?.pts?.length) return;
        ctx.save(); ctx.lineJoin = "round";
        if (st.tool === "eraser") {
          ctx.globalCompositeOperation = "destination-out"; ctx.globalAlpha = 1;
          ctx.strokeStyle = "rgba(0,0,0,1)"; ctx.lineCap = "round"; ctx.lineWidth = Math.max(10, (st.size || 6) * 4);
        } else if (st.tool === "highlighter") {
          ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.34;
          ctx.strokeStyle = st.color || "#facc15"; ctx.lineCap = "square"; ctx.lineWidth = Math.max(10, (st.size || 6) * 3.4);
        } else if (st.tool === "marker") {
          ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.92;
          ctx.strokeStyle = st.color || "#0f172a"; ctx.lineCap = "round"; ctx.lineWidth = Math.max(4, (st.size || 6) * 2.1);
        } else {
          ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
          ctx.strokeStyle = st.color || "#0f172a"; ctx.lineCap = "round"; ctx.lineWidth = st.size || 6;
        }
        ctx.beginPath();
        ctx.moveTo(st.pts[0][0] * w, st.pts[0][1] * h);
        if (st.pts.length === 1) ctx.lineTo(st.pts[0][0] * w + 0.1, st.pts[0][1] * h + 0.1);
        else for (let i = 1; i < st.pts.length; i++) ctx.lineTo(st.pts[i][0] * w, st.pts[i][1] * h);
        ctx.stroke(); ctx.restore();
      }
      function bindDrawCanvas(cv) {
        cv.addEventListener("pointerdown", (e) => {
          const t = getCurrentCanvasTarget();
          if (!t || t.canvas !== cv || state.drawTool === "pointer") return;
          if (t.mode === "overlay" && !state.tbiMenuOpen) return;
          cv.setPointerCapture(e.pointerId);
          const r = cv.getBoundingClientRect();
          activeTargetKey = t.key;
          activeStroke = { tool: state.drawTool, color: getActiveStrokeColor(t.isDark), size: state.drawSize, pts: [[(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]] };
          redrawStrokes(t.ctx, r.width, r.height, t.key);
        });
        cv.addEventListener("pointermove", (e) => {
          if (!activeStroke) return;
          const t = getCurrentCanvasTarget(); if (!t || t.key !== activeTargetKey) return;
          const r = cv.getBoundingClientRect();
          activeStroke.pts.push([(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]);
          redrawStrokes(t.ctx, r.width, r.height, t.key);
        });
        const finish = () => {
          if (!activeStroke || !activeTargetKey) return;
          if (!state.boardsData[activeTargetKey]) state.boardsData[activeTargetKey] = [];
          state.boardsData[activeTargetKey].push(activeStroke);
          persistBoards(); activeStroke = null; activeTargetKey = null; renderBoardToolbar();
        };
        cv.addEventListener("pointerup", finish);
        cv.addEventListener("pointercancel", finish);
      }
      bindDrawCanvas($("board-canvas"));
      bindDrawCanvas($("overlay-canvas"));

      function undoStroke() {
        const t = getCurrentCanvasTarget(); if (!t) return;
        const arr = state.boardsData[t.key] || [];
        if (arr.length) { arr.pop(); persistBoards(); }
        else if (clearedUndoMap[t.key]?.length) {
          state.boardsData[t.key] = clearedUndoMap[t.key].slice();
          delete clearedUndoMap[t.key]; persistBoards(); showToast("Annotations restaurées.", "info");
        }
        resizeActiveCanvasAndRedraw(); renderBoardToolbar();
      }
      function clearActiveCanvas() {
        const t = getCurrentCanvasTarget(); if (!t) return;
        const arr = state.boardsData[t.key] || []; if (!arr.length) return;
        clearedUndoMap[t.key] = arr.slice(); state.boardsData[t.key] = [];
        persistBoards(); resizeActiveCanvasAndRedraw(); renderBoardToolbar();
        showToast("Annotations effacées (cliquez Annuler pour restaurer).", "info");
      }
      function wrapCanvasText(ctx, text, x, y, maxW, lh, maxL) {
        let count = 0;
        for (const para of String(text || "").split(/\r?\n/)) {
          let line = "";
          for (const w of para.split(" ")) {
            const test = line ? line + " " + w : w;
            if (ctx.measureText(test).width > maxW && line) {
              ctx.fillText(line, x, y); line = w; y += lh; if (maxL && ++count >= maxL) return;
            } else line = test;
          }
          ctx.fillText(line, x, y); y += lh; if (maxL && ++count >= maxL) return;
        }
      }
      function exportBoardPng() {
        const t = getCurrentCanvasTarget(); if (!t) return;
        const rect = (t.mode === "board" ? $("board-layer") : $("stage-viewport")).getBoundingClientRect();
        const w = Math.max(1280, Math.round(rect.width)), h = Math.max(720, Math.round(rect.height));
        const off = document.createElement("canvas"); off.width = w; off.height = h;
        const ctx = off.getContext("2d"), bk = t.boardKey;
        if (t.mode === "overlay" || bk === "blanc") {
          ctx.fillStyle = (bk === "blanc" && state.boardVariants.blanc === "craie") ? "#1c3a2b" : "#ffffff";
          ctx.fillRect(0, 0, w, h);
        } else if (bk === "quadrillee") {
          ctx.fillStyle = "#fffef9"; ctx.fillRect(0, 0, w, h);
          const step = state.boardVariants.quadrillee === "petits" ? 24 : 64;
          ctx.strokeStyle = state.boardVariants.quadrillee === "petits" ? "rgba(100,116,139,0.28)" : "rgba(37,99,235,0.24)";
          for (let x = 0; x <= w; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
          for (let y = 0; y <= h; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
        } else if (bk === "lignee") {
          ctx.fillStyle = "#fffef9"; ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(37,99,235,0.3)"; for (let y = 40; y <= h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
          ctx.strokeStyle = "rgba(220,38,38,0.55)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(80, 0); ctx.lineTo(80, h); ctx.stroke();
        } else if (bk === "pointillee") {
          ctx.fillStyle = "#fbfcfe"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(71,85,105,0.38)";
          for (let x = 14; x < w; x += 28) for (let y = 14; y < h; y += 28) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill(); }
        } else if (bk === "isometrique") {
          ctx.fillStyle = "#f0fdfa"; ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = "rgba(16, 185, 129, 0.25)";
          ctx.lineWidth = 1;
          const step = 20;
          const m = Math.tan(Math.PI / 6); // tan(30°)
          const db = step * Math.sqrt(1 + m * m); // espacement perpendiculaire projeté sur b

          // Lignes verticales (90°)
          for (let x = 0; x <= w; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
          }

          // Helper : dessine une ligne y = a*x + b dans le rectangle [0,w]x[0,h]
          const drawLine = (a, b) => {
            const pts = [];
            // bord gauche x=0
            const y0 = b; if (y0 >= 0 && y0 <= h) pts.push([0, y0]);
            // bord droit x=w
            const y1 = a * w + b; if (y1 >= 0 && y1 <= h) pts.push([w, y1]);
            // bord haut y=0
            const x0 = a !== 0 ? -b / a : null; if (x0 !== null && x0 >= 0 && x0 <= w) pts.push([x0, 0]);
            // bord bas y=h
            const x1 = a !== 0 ? (h - b) / a : null; if (x1 !== null && x1 >= 0 && x1 <= w) pts.push([x1, h]);
            // dédoublonner et prendre les 2 extrêmes
            const uniq = [];
            for (const p of pts) { if (!uniq.some((q) => Math.abs(q[0]-p[0])<0.5 && Math.abs(q[1]-p[1])<0.5)) uniq.push(p); }
            if (uniq.length >= 2) {
              ctx.beginPath();
              ctx.moveTo(uniq[0][0], uniq[0][1]);
              ctx.lineTo(uniq[uniq.length-1][0], uniq[uniq.length-1][1]);
              ctx.stroke();
            }
          };

          // Lignes à 30° (y = m*x + b, descendent vers la droite)
          for (let b = -h; b <= h + w * m; b += db) drawLine(m, b);
          // Lignes à 150° (y = -m*x + b, descendent vers la gauche)
          for (let b = -h; b <= h + w * m; b += db) drawLine(-m, b);
        } else if (bk === "modele") {
          ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, w, h);
          const sea = getActiveSeance(), seq = sea ? getSequenceById(sea.seq_id) : null;
          ctx.fillStyle = "#0f172a"; ctx.font = "bold 28px sans-serif"; ctx.fillText(sea ? `À retenir — ${sea.titre}` : "À retenir", 36, 56);
          if (seq) { ctx.fillStyle = "#0284c7"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "right"; ctx.fillText(`${seq.niveau} · ${seq.titre}`, w - 36, 56); ctx.textAlign = "left"; }
          ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(36, 72); ctx.lineTo(w - 36, 72); ctx.stroke();
          const bx = Math.round(w * 0.61), bw = w - bx - 36, bh = h - 220;
          ctx.fillStyle = "#f0f9ff"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2; ctx.fillRect(bx, 94, bw, bh); ctx.strokeRect(bx, 94, bw, bh);
          ctx.fillStyle = "#0369a1"; ctx.font = "bold 14px sans-serif"; ctx.fillText("OBJECTIF / CONTENU", bx + 18, 122);
          ctx.fillStyle = "#334155"; ctx.font = "16px sans-serif"; wrapCanvasText(ctx, sea?.pronote_contenu || "—", bx + 18, 150, bw - 36, 24, 14);
          ctx.fillStyle = "#fffbeb"; ctx.strokeStyle = "#f59e0b"; ctx.fillRect(36, h - 108, w - 72, 76); ctx.strokeRect(36, h - 108, w - 72, 76);
          ctx.fillStyle = "#b45309"; ctx.font = "bold 13px sans-serif"; ctx.fillText("TRAVAIL À FAIRE (PRONOTE)", 54, h - 84);
          ctx.fillStyle = "#1e293b"; ctx.font = "16px sans-serif"; wrapCanvasText(ctx, sea?.pronote_taf || "—", 54, h - 58, w - 108, 22, 2);
        }
        const sl = document.createElement("canvas"); sl.width = w; sl.height = h;
        redrawStrokes(sl.getContext("2d"), w, h, t.key, true);
        ctx.drawImage(sl, 0, 0);
        const now = new Date(), stamp = `${String(now.getHours()).padStart(2,"0")}h${String(now.getMinutes()).padStart(2,"0")}`;
        const fname = `cockpit_${getActiveSeance()?.seance_id || "note"}_${bk || "annot"}_${stamp}.png`;
        const a = document.createElement("a"); a.download = fname; a.href = off.toDataURL("image/png"); a.click();
        showToast(`Exporté : ${fname}`, "ok");
      }

      /* Frise & Horloge EDT */
      function renderTimeline() {
        const sea = getActiveSeance(), seq = sea ? getSequenceById(sea.seq_id) : null;
        const etapes = sea ? getEtapesForSeance(sea.seance_id) : [];
        const idx = etapes.findIndex((e) => e.etape_id === state.activeEtapeId);
        const totPrev = seq ? Number(seq.nb_seances_prevues) || 0 : 0;
        $("tl-seq-badge").textContent = sea ? (totPrev ? `S${sea.rang_dans_seq}/${totPrev}` : `S${sea.rang_dans_seq}`) : "S—";
        const activeEt = etapes[idx] || null;
        $("tl-mini-label").textContent = activeEt ? `${idx + 1}/${etapes.length} : ${activeEt.titre} (${activeEt.duree_min} min)` : "Aucune étape";
        const stepLbl = activeEt ? `${idx + 1}/${etapes.length}` : "—";
        $("fp-step-info").textContent = stepLbl;
        $("bar-step-counter").textContent = stepLbl;
        const disPrev = idx <= 0, disNext = idx < 0 || idx >= etapes.length - 1;
        ["btn-prev-step", "btn-fp-prev", "btn-bar-prev-step"].forEach((id) => { $(id).disabled = disPrev; });
        ["btn-next-step", "btn-fp-next", "btn-bar-next-step"].forEach((id) => { $(id).disabled = disNext; });

        const strip = $("timeline-strip"); strip.innerHTML = "";
        etapes.forEach((et, i) => {
          const btn = document.createElement("button");
          btn.className = "step-block" + (idx >= 0 && i < idx ? " past" : "") + (i === idx ? " active" : "");
          btn.style.flexGrow = String(Math.max(1, Number(et.duree_min) || 5)); btn.style.flexBasis = "0";
          btn.style.setProperty("--phase-color", PHASE_COLORS[(et.type_phase || "").toLowerCase()] || PHASE_COLORS.autre);
          btn.innerHTML = `<div class="step-title">${i < idx ? "✓ " : ""}${escapeHtml(et.titre)}</div><div class="step-meta"><span class="tabular">${et.duree_min}m</span><span>·</span><span>${escapeHtml(et.support_type || "")}</span></div>${i === idx ? '<div class="step-block-prog" id="active-step-prog" style="width:0%"></div>' : ""}`;
          btn.title = `${et.titre} (${et.duree_min} min)`;
          btn.addEventListener("click", () => selectEtape(et.etape_id));
          strip.appendChild(btn);
        });
        updateClockAndEdt();
      }
      const getAdjustedNow = () => new Date(Date.now() + (Number(state.config.clockOffsetSec) || 0) * 1000);
      function updateClockAndEdt() {
        const now = getAdjustedNow();
        const clockText = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
        if (_lastClock.sys !== clockText) { $("tl-sys-clock").textContent = clockText; _lastClock.sys = clockText; }
        const off = Number(state.config.clockOffsetSec) || 0;
        $("tl-offset-tag").classList.toggle("hidden", off === 0);
        if (off !== 0) $("tl-offset-tag").textContent = (off > 0 ? "+" : "") + `${off}s`;
        let endTs = null, label = "EDT —", aKey = null;
        if (state.customEndTs) {
          endTs = state.customEndTs;
          label = `${state.customEdtLabel || "Libre"} → ${new Date(endTs).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
          aKey = "custom_" + Math.floor(endTs / 60000);
        } else {
          const edt = getActiveEdt(), m = edt?.heure_fin ? String(edt.heure_fin).match(/^(\d{1,2}):(\d{2})$/) : null;
          if (m) {
            const t = new Date(now.getTime()); t.setHours(Number(m[1]), Number(m[2]), 0, 0);
            endTs = t.getTime(); label = `${edt.libelle} · ${edt.heure_fin}`; aKey = `${edt.edt_id}_${t.toDateString()}_${edt.heure_fin}`;
          }
        }
        if (_lastClock.edt !== label) { $("tl-edt-label").textContent = label; _lastClock.edt = label; }
        const bar = $("timeline-bar"), cd = $("tl-edt-countdown"), pill = $("tl-alert-pill"), drift = $("tl-drift-badge"), fp = $("focus-pill");
        bar.classList.remove("alert-5min", "alert-ended"); cd.classList.remove("warn", "ended"); pill.classList.add("hidden"); fp.classList.remove("alert-5min");
        if (endTs === null) { const empty = "--:--"; if (_lastClock.cd !== empty) { cd.textContent = empty; _lastClock.cd = empty; } if (_lastClock.fp !== empty) { $("fp-edt-info").textContent = empty; _lastClock.fp = empty; } drift.classList.add("hidden"); return; }
        const rem = Math.floor((endTs - now.getTime()) / 1000);
        if (rem > 0) {
          const f = formatMMSS(rem);
          if (_lastClock.cd !== f) { cd.textContent = f; _lastClock.cd = f; }
          if (_lastClock.fp !== f) { $("fp-edt-info").textContent = f; _lastClock.fp = f; }
          if (rem <= 300) {
            bar.classList.add("alert-5min"); cd.classList.add("warn"); pill.classList.remove("hidden"); fp.classList.add("alert-5min");
            if (state.edtAlert5mPlayedFor !== aKey) { state.edtAlert5mPlayedFor = aKey; showToast("Alerte -5 min avant la fin officielle.", "warn", 5000); if (state.config.alertSoundEnabled) playChime("5min"); }
          }
        } else {
          const over = Math.abs(rem), lbl = over < 3600 ? `+${formatMMSS(over)}` : "Passé";
          const cdText = over < 3600 ? `Fin ${lbl}` : "Passé";
          if (_lastClock.cd !== cdText) { cd.textContent = cdText; _lastClock.cd = cdText; }
          if (_lastClock.fp !== lbl) { $("fp-edt-info").textContent = lbl; _lastClock.fp = lbl; }
          cd.classList.add("ended");
          if (over < 600) { bar.classList.add("alert-ended"); if (state.edtAlert0mPlayedFor !== aKey) { state.edtAlert0mPlayedFor = aKey; if (state.config.alertSoundEnabled) playChime("end"); } }
        }
        const sea = getActiveSeance(), etapes = sea ? getEtapesForSeance(sea.seance_id) : [];
        const idx = etapes.findIndex((e) => e.etape_id === state.activeEtapeId);
        if (idx >= 0) {
          const dur = Math.max(60, (Number(etapes[idx].duree_min) || 1) * 60), el = Math.max(0, (Date.now() - state.stepStartTs) / 1000);
          const prog = $("active-step-prog"); if (prog) prog.style.width = `${Math.min(100, (el / dur) * 100)}%`;
          if (rem > 0 && rem < 14400) {
            const plan = Math.max(0, dur - el) + etapes.slice(idx + 1).reduce((a, e) => a + (Number(e.duree_min) || 0) * 60, 0);
            const dm = Math.round((rem - plan) / 60);
            drift.classList.remove("hidden", "drift-on", "drift-ahead", "drift-behind");
            if (Math.abs(dm) <= 1) { drift.classList.add("drift-on"); drift.textContent = "À l'heure"; }
            else if (dm > 1) { drift.classList.add("drift-ahead"); drift.textContent = `+${dm}m avance`; }
            else { drift.classList.add("drift-behind"); drift.textContent = `${dm}m retard`; }
          } else drift.classList.add("hidden");
        } else drift.classList.add("hidden");
      }

      /* Sélection automatique de la séance selon l'EDT courant (au démarrage seulement) */
      function chooseClosestSeanceForNow() {
      // Détecter la semaine active (A / B / vacances) dès le démarrage, indépendamment du garde-fou
      // afin qu'elle soit disponible pour le sélecteur EDT même si une séance est déjà restaurée.
      const now0 = getAdjustedNow();
      const dayStart0 = new Date(now0.getFullYear(), now0.getMonth(), now0.getDate());
      dayStart0.setHours(0, 0, 0, 0);
      const detectSemaineActive0 = () => {
        const cal = (state.data.calendrier_ab || state.data.calendrier || []);
        const today = dayStart0.getTime();
        for (const c of cal) {
          const d = new Date(c.date_debut); d.setHours(0, 0, 0, 0);
          const f = new Date(c.date_fin); f.setHours(0, 0, 0, 0);
          if (today >= d.getTime() && today <= f.getTime()) return c.semaine || null;
        }
        return null;
      };
      state.semaineActive = detectSemaineActive0();

      // Garde-fou : ne jamais écraser un choix déjà fait (restauré ou manuel)
      if (state.activeSeanceId) return;

      const now = getAdjustedNow();
      const FRENCH_DAYS = ["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
      const todayIndex = now.getDay();

      const toMinutes = (hhmm) => {
        const m = String(hhmm || "").match(/^(\d{1,2}):(\d{2})$/);
        return m ? Number(m[1]) * 60 + Number(m[2]) : null;
      };

      const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      dayStart.setHours(0, 0, 0, 0);

      if (state.semaineActive === "vacances") return; // Aucun créneau pendant les vacances

      const semaineMatch = (s) => {
        if (state.semaineActive === null) return true; // Pas de calendrier AB : comportement par défaut
        const sw = String(s.semaine || "").toUpperCase();
        if (!sw) return true; // Pas de contrainte de semaine sur ce créneau
        if (sw === "AB") return true; // Identique les deux semaines
        return sw === state.semaineActive; // A ou B
      };

      let chosenEdt = null;

      // Parcourir jusqu'à 7 jours à partir d'aujourd'hui (J compris)
      for (let offset = 0; offset < 7; offset++) {
        const dayName = FRENCH_DAYS[(todayIndex + offset) % 7];
        const dayTs = dayStart.getTime() + offset * 24 * 60 * 60 * 1000;

        const slots = (getEdts() || [])
          .filter(semaineMatch)
          .filter((s) => !s.jour || s.jour === dayName)
          .map((s) => {
            const d = toMinutes(s.heure_debut), f = toMinutes(s.heure_fin);
            return { slot: s, start: d !== null ? dayTs + d * 60000 : null, end: f !== null ? dayTs + f * 60000 : null };
          })
          .filter((s) => s.start !== null && s.end !== null)
          .sort((a, b) => a.start - b.start);

        // Créneau en cours prioritaire, sinon premier à venir ce jour
        let pick = slots.find((s) => s.start <= now.getTime() && now.getTime() < s.end);
        if (!pick) pick = slots.find((s) => s.start > now.getTime());

        if (pick) { chosenEdt = pick.slot; break; }
      }

      if (!chosenEdt) return; // Aucun créneau trouvé dans les 7 jours

      // Niveau / classe du créneau choisi (pré-filtrage intelligent des séances)
      const edtNiveau = String(chosenEdt.niveau || "").trim();
      const edtClasse = String(chosenEdt.classe || "").trim();

      const niveauDeSequence = (seqId) => {
        const seq = getSequenceById(seqId);
        return seq ? String(seq.niveau || "").trim() : "";
      };

      // Séance active associée à ce créneau, triée par rang dans la séquence
      let seances = (getSeances() || [])
        .filter((s) => (s.statut || "active") !== "archive" && s.edt_id_defaut === chosenEdt.edt_id)
        .sort((a, b) => (Number(a.rang_dans_seq) || 0) - (Number(b.rang_dans_seq) || 0));

      // Pré-filtre par niveau si le créneau en indique un (la classe reste un repère pour Liens_Classes)
      if (edtNiveau) {
        seances = seances.filter((s) => niveauDeSequence(s.seq_id) === edtNiveau);
      }

      // Si le pré-filtre est trop restrictif, on ne force rien : l’utilisateur garde la main (remplacement / interversion)
      if (!seances.length) return;

      const dm = String(chosenEdt.heure_debut || "").match(/^(\d{1,2}):(\d{2})$/);
      const fm = String(chosenEdt.heure_fin || "").match(/^(\d{1,2}):(\d{2})$/);
      const hm = dm && fm ? `${dm[1]}:${dm[2]}–${fm[1]}:${fm[2]}` : (chosenEdt.heure_debut || "");

      selectSeance(seances[0].seance_id);
      showToast(`Séance choisie automatiquement — « ${escapeHtml(seances[0].titre)} » (EDT ${escapeHtml(chosenEdt.libelle)} ${hm})`, "info", 5000);
    }

    /* Minuteur synchronisé */
      function renderTimerDisplay() {
        const fmt = formatMMSS(state.timer.remainingSec);
        const run = state.timer.running && state.timer.remainingSec > 0;
        const fin = state.timer.remainingSec === 0 && state.timer.totalSec > 0 && state.timer.finishedAlerted;
        const pct = state.timer.totalSec > 0 ? Math.min(100, (state.timer.remainingSec / state.timer.totalSec) * 100) : 0;
        const col = state.timer.remainingSec === 0 ? "#ef4444" : (state.timer.remainingSec <= 30 ? "#f59e0b" : "#38bdf8");
        [["timer-display","timer-bar-fill","timer-toggle-icon","timer-toggle-lbl"], ["pop-timer-display","pop-timer-bar-fill","pop-timer-icon","pop-timer-lbl"]].forEach(([d,b,ic,lb]) => {
          $(d).textContent = fmt; $(d).classList.toggle("running", run); $(d).classList.toggle("finished", fin);
          $(b).style.width = `${pct}%`; $(b).style.background = col;
          $(ic).textContent = state.timer.running ? "⏸" : "▶"; $(lb).textContent = state.timer.running ? "Pause" : "Start";
        });
        $("btn-timer-sound").style.opacity = state.config.timerSoundEnabled ? "1" : "0.4";
        $("topbar-timer-val").textContent = fmt;
        $("topbar-timer-group").classList.toggle("running", run);
        $("topbar-timer-group").classList.toggle("finished", fin);
        $("btn-topbar-timer-toggle").textContent = state.timer.running ? "⏸" : "▶";
        $("ft-time-val").textContent = fmt; $("ft-time-val").classList.toggle("running", run); $("ft-time-val").classList.toggle("finished", fin);
        $("floating-timer").classList.toggle("finished", fin);
        $("ft-bar-fill").style.width = `${pct}%`; $("ft-bar-fill").style.background = col;
        $("btn-ft-toggle").textContent = state.timer.running ? "⏸ Pause" : "▶ Start";
        const fpt = $("fp-timer-info"); fpt.classList.toggle("hidden", !(run || fin)); fpt.textContent = `⏱ ${fmt}`; fpt.style.color = fin ? "#fca5a5" : "#7dd3fc";
      }
      function tickTimer() {
        if (!state.timer.running || !state.timer.endTs) return;
        const r = Math.max(0, Math.ceil((state.timer.endTs - Date.now()) / 1000));
        state.timer.remainingSec = r;
        if (r === 0 && !state.timer.finishedAlerted) {
          state.timer.running = false; state.timer.endTs = null; state.timer.finishedAlerted = true;
          showToast("Minuteur d'activité terminé !", "warn", 4500);
          if (state.config.timerSoundEnabled) playChime("timer");
        }
        renderTimerDisplay();
      }
      const setTimerMinutes = (m) => { state.timer = { totalSec: m * 60, remainingSec: m * 60, running: false, endTs: null, finishedAlerted: false }; renderTimerDisplay(); };
      const addTimerMinute = () => { state.timer.remainingSec += 60; state.timer.totalSec = Math.max(state.timer.totalSec, state.timer.remainingSec); if (state.timer.running && state.timer.endTs) state.timer.endTs += 60000; state.timer.finishedAlerted = false; renderTimerDisplay(); };
      const subTimerMinute = () => { state.timer.remainingSec = Math.max(0, state.timer.remainingSec - 60); if (state.timer.running && state.timer.endTs) state.timer.endTs = Date.now() + state.timer.remainingSec * 1000; state.timer.finishedAlerted = false; renderTimerDisplay(); };
      const toggleTimer = () => {
        if (state.timer.running) { state.timer.remainingSec = Math.max(0, Math.ceil((state.timer.endTs - Date.now()) / 1000)); state.timer.running = false; state.timer.endTs = null; }
        else { if (state.timer.remainingSec <= 0) state.timer.remainingSec = state.timer.totalSec || 300; state.timer.running = true; state.timer.finishedAlerted = false; state.timer.endTs = Date.now() + state.timer.remainingSec * 1000; }
        renderTimerDisplay();
      };
      const resetTimer = () => setTimerMinutes(Math.max(1, Math.round((state.timer.totalSec || 300) / 60)));
      const toggleTimerFullscreen = () => {
        const ft = $("floating-timer");
        if (!ft) return;
        state.floatingTimerOpen = true;
        applyLayoutClasses();
        if (!document.fullscreenElement) {
          ft.requestFullscreen().catch(() => { /* plein écran non supporté ou refusé */ });
        } else {
          document.exitFullscreen();
        }
      };

      /* Navigation */
      function selectSeance(id) {
        const sea = getSeances().find((s) => s.seance_id === id); if (!sea) return;
        state.activeSeanceId = sea.seance_id; state.activeEdtId = sea.edt_id_defaut || null;
        state.customEndTs = null; state.customEdtLabel = null; state.manualBoardMode = null;
        state.overrideEmbedEtapeId = null; state.lienClasseActive = null; state.visitedEtapeIds = [];
        const et = getEtapesForSeance(sea.seance_id);
        state.activeEtapeId = et.length ? et[0].etape_id : null; state.stepStartTs = Date.now();
        persistSession(); renderAll();
      }
      function selectEtape(id) {
        const sea = getActiveSeance(); if (!sea) return;
        const etapes = getEtapesForSeance(sea.seance_id), target = etapes.find((e) => e.etape_id === id);
        if (!target) return;
        if (state.activeEtapeId && !state.visitedEtapeIds.includes(state.activeEtapeId)) state.visitedEtapeIds.push(state.activeEtapeId);
        state.activeEtapeId = id; state.stepStartTs = Date.now(); state.manualBoardMode = null; state.overrideEmbedEtapeId = null; state.overrideEmbedUrl = null;
        if (target.support_type === "feuille") { state.tbiMenuOpen = true; if (state.drawTool === "pointer") state.drawTool = "pen"; }

        const lien = getLienClassePourEtape(target);
        if (lien) {
          const mode = String(lien.mode_ouverture || "externe").toLowerCase();
          const u = safeUrl(lien.url || "");
          if (mode === "embed" && u) {
            state.overrideEmbedEtapeId = target.etape_id;
            state.overrideEmbedUrl = u;
            state.lienClasseActive = null;
          } else if (u) {
            // Externe : afficher la carte de lancement (pas d'ouverture automatique)
            state.lienClasseActive = { url: u, classe: lien.classe, titre: lien.titre_etape || target.titre };
            state.overrideEmbedUrl = null;
            state.overrideEmbedEtapeId = null;
          }
        } else {
          state.lienClasseActive = null;
        }

        persistSession(); renderStage(); renderTimeline();
      }
      function stepRelative(delta) {
        const sea = getActiveSeance(); if (!sea) return;
        const et = getEtapesForSeance(sea.seance_id), i = et.findIndex((e) => e.etape_id === state.activeEtapeId) + delta;
        if (i >= 0 && i < et.length) selectEtape(et[i].etape_id);
      }
      function toggleBoard(bk) {
        state.manualBoardMode = (state.manualBoardMode === bk) ? null : bk;
        if (state.manualBoardMode && state.manualBoardMode !== "noir") { state.tbiMenuOpen = true; if (state.drawTool === "pointer") state.drawTool = "pen"; }
        persistSession(); renderStage();
      }
      function resumeSupport() { state.manualBoardMode = null; state.lienClasseActive = null; persistSession(); renderStage(); }

      /* Modales */
      const openModal = (id) => { $("timer-popover").classList.add("hidden"); $("embed-help-popover").classList.add("hidden"); $(id).classList.remove("hidden"); };
      const closeModal = (id) => { $(id).classList.add("hidden"); if (id === "modal-noise") stopNoiseMeter(); };
      const buildPronotePlainText = (sea) => !sea ? "" : [sea.titre ? `Séance : ${sea.titre}` : "", "", "Contenu de la séance :", (sea.pronote_contenu || "—").trim(), "", "Travail à faire :", (sea.pronote_taf || "Aucun travail à faire.").trim()].join("\n").trim();
      function openPronoteDrawer() {
        const sea = getActiveSeance(), seq = sea ? getSequenceById(sea.seq_id) : null;
        $("pronote-session-info").textContent = sea ? `${seq ? seq.niveau + " · " + seq.titre + " › " : ""}${sea.titre}` : "Aucune séance";
        $("pronote-contenu-view").textContent = sea?.pronote_contenu || "—";
        $("pronote-taf-view").textContent = sea?.pronote_taf || "Aucun travail à faire.";
        $("pronote-plain-preview").textContent = buildPronotePlainText(sea);
        $("copy-pronote-lbl").textContent = "Copier pour Pronote"; $("btn-copy-pronote").classList.remove("copy-ok");
        openModal("drawer-pronote");
      }
      function openObjectifsModal() {
        const sea = getActiveSeance(); if (!sea) return;
        const seq = sea ? getSequenceById(sea.seq_id) : null;
        $("modal-objectifs-titre").textContent = `Objectifs — ${sea.titre}` + (seq ? ` (${seq.niveau} · ${seq.titre})` : "");
        const body = $("modal-objectifs-body"); const obj = getObjectifsDeLaSeanceActive();
        body.innerHTML = obj.length ? obj.map((o) => `<li>${escapeHtml(o)}</li>`).join("") : '<p style="color:var(--text-muted);text-align:center;padding:16px;">Aucun objectif renseigné pour cette séance.</p>';
        openModal("modal-objectifs");
      }
      function openClassePage() {
        const lien = getClasseLienClasse();
        if (!lien || !lien.url) { showToast("Aucun lien Classroom renseigné pour cette classe.", "info", 3500); return; }
        const u = safeUrl(lien.url);
        if (!u) { showToast("URL Classroom invalide.", "warn", 3500); return; }
        const mode = String(lien.mode_ouverture || "externe").toLowerCase();
        if (mode === "embed") { state.overrideEmbedUrl = u; state.overrideEmbedEtapeId = getActiveEtape()?.etape_id || null; renderStage(); }
        else { window.open(u, "_blank", "noopener,noreferrer"); }
      }
      async function copyTextPlain(txt) {
        try { await navigator.clipboard.writeText(txt); return true; }
        catch { const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok; }
      }
      let sessionLevelFilter = "ALL";
      function openSessionPicker() {
        const levels = ["ALL", ...new Set(getSequences().map((q) => q.niveau).filter(Boolean))];
        const pills = $("session-level-filters"); pills.innerHTML = "";
        levels.forEach((lv) => { const b = document.createElement("button"); b.className = "pill-btn" + (sessionLevelFilter === lv ? " active" : ""); b.textContent = lv === "ALL" ? "Tous les niveaux" : lv; b.onclick = () => { sessionLevelFilter = lv; openSessionPicker(); }; pills.appendChild(b); });
        const list = $("session-picker-list"); list.innerHTML = "";
        const filtered = getSeances().filter((s) => sessionLevelFilter === "ALL" || getSequenceById(s.seq_id)?.niveau === sessionLevelFilter);
        if (!filtered.length) list.innerHTML = '<div style="padding:16px;color:var(--text-muted);text-align:center;">Aucune séance.</div>';
        else filtered.forEach((s) => {
          const seq = getSequenceById(s.seq_id), et = getEtapesForSeance(s.seance_id), dur = et.reduce((a, e) => a + (Number(e.duree_min) || 0), 0);
          const b = document.createElement("button"); b.className = "picker-item" + (s.seance_id === state.activeSeanceId ? " selected" : "");
          b.innerHTML = `<div><div class="pi-title">${escapeHtml(s.titre)}</div><div class="pi-sub">${seq ? escapeHtml(seq.niveau + " · " + seq.titre) : escapeHtml(s.seq_id)} — S${s.rang_dans_seq}${seq?.nb_seances_prevues ? "/" + seq.nb_seances_prevues : ""} · ${et.length} étapes (${dur} min)</div></div><span style="font-size:11px;font-weight:700;color:${s.statut === "brouillon" ? "#fde68a" : "#86efac"};">${escapeHtml(s.statut || "active")}</span>`;
          b.onclick = () => { selectSeance(s.seance_id); closeModal("modal-sessions"); if (!state.config.dockPinned) setDockOpen(false); };
          list.appendChild(b);
        });
        openModal("modal-sessions");
      }
      let edtEtabFilter = "ALL";
      let edtNiveauFilter = "ALL";
      let edtSemaineFilter = "ALL"; // "ALL" | "A" | "B" | "AB" | "vacances"
      const FRENCH_DAYS_ORDER = ["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];
      function openEdtPicker() {
        const etabs = ["ALL", ...new Set(getEdts().map((x) => x.etablissement).filter(Boolean))];
        const niveaux = ["ALL", ...new Set(getEdts().map((x) => x.niveau).filter(Boolean))];
        const semaines = ["ALL", "A", "B", "AB", "vacances"];

        // Filtre effectif : si aucun choix utilisateur, utiliser la semaine A/B détectée au démarrage
        let semaineEffective = edtSemaineFilter;
        if (semaineEffective === "ALL" && state.semaineActive) semaineEffective = state.semaineActive;

        const etabPills = $("edt-etab-filters"); etabPills.innerHTML = "";
        etabs.forEach((et) => { const b = document.createElement("button"); b.className = "pill-btn" + (edtEtabFilter === et ? " active" : ""); b.textContent = et === "ALL" ? "Tous les établissements" : et; b.onclick = () => { edtEtabFilter = et; openEdtPicker(); }; etabPills.appendChild(b); });
        const nivPills = $("edt-niveau-filters"); nivPills.innerHTML = "";
        niveaux.forEach((nv) => { const b = document.createElement("button"); b.className = "pill-btn" + (edtNiveauFilter === nv ? " active" : ""); b.textContent = nv === "ALL" ? "Tous les niveaux" : nv; b.onclick = () => { edtNiveauFilter = nv; openEdtPicker(); }; nivPills.appendChild(b); });
        const semPills = $("edt-semaine-filters"); semPills.innerHTML = "";
        semaines.forEach((sw) => {
          const label = sw === "ALL" ? "Toutes les semaines" : (sw === "vacances" ? "Vacances" : "Semaine " + sw);
          const b = document.createElement("button"); b.className = "pill-btn" + (semaineEffective === sw ? " active" : ""); b.textContent = label; b.onclick = () => { edtSemaineFilter = sw; openEdtPicker(); }; semPills.appendChild(b);
        });

        const list = $("edt-picker-list"); list.innerHTML = ""; const act = getActiveEdt();

        // Filtrer
        let filtered = getEdts().filter((x) => edtEtabFilter === "ALL" || x.etablissement === edtEtabFilter)
                                    .filter((x) => edtNiveauFilter === "ALL" || x.niveau === edtNiveauFilter);
        if (semaineEffective !== "ALL") {
          filtered = filtered.filter((x) => {
            const sw = String(x.semaine || "").toUpperCase();
            if (!sw) return true; // pas de contrainte de semaine
            if (sw === "AB") return true; // identifié les deux semaines
            return sw === semaineEffective; // A ou B
          });
        }

        // Grouper par jour de la semaine (lundi → dimanche)
        const byDay = {}; FRENCH_DAYS_ORDER.forEach((d) => byDay[d] = []);
        filtered.forEach((slot) => {
          const j = (slot.jour || "").toLowerCase();
          if (byDay[j]) byDay[j].push(slot);
          else byDay[j] = [slot];
        });

        // Affichage en colonnes : une colonne par jour
        list.className = "picker-list edt-daily";
        FRENCH_DAYS_ORDER.forEach((d) => {
          const col = document.createElement("div"); col.className = "edt-day-column";
          const header = document.createElement("div"); header.className = "edt-day-header";
          header.textContent = d.charAt(0).toUpperCase() + d.slice(1);
          col.appendChild(header);
          const slots = byDay[d].sort((a, b) => (a.heure_debut || "").localeCompare(b.heure_debut || ""));
          if (!slots.length) { col.appendChild(Object.assign(document.createElement("div"), { className: "edt-day-empty", textContent: "—" })); }
          else {
            slots.forEach((slot) => {
              const b = document.createElement("button"); b.className = "picker-item" + (act?.edt_id === slot.edt_id ? " selected" : "");
              const extra = [slot.classe, slot.niveau].filter(Boolean).join(" · ");
              b.innerHTML = `<div><div class="pi-title">${escapeHtml(slot.libelle)} — ${escapeHtml(slot.heure_debut)} à ${escapeHtml(slot.heure_fin)}</div><div class="pi-sub">${escapeHtml(slot.etablissement)}${extra ? " · " + extra : ""}</div></div>`;
              b.onclick = () => { state.activeEdtId = slot.edt_id; state.customEndTs = null; state.customEdtLabel = null; persistSession(); updateClockAndEdt(); closeModal("modal-edt"); showToast(`Créneau EDT : ${slot.libelle}`, "ok"); };
              col.appendChild(b);
            });
          }
          list.appendChild(col);
        });
        openModal("modal-edt");
      }
      const getDrawPool = () => { const l = state.drawState.listText.split(/\r?\n/).map((x) => x.trim()).filter(Boolean); return l.length ? l : Array.from({ length: 28 }, (_, i) => `Élève n°${i + 1}`); };
      function performDraw() {
        state.drawState.listText = $("draw-list-input").value; state.drawState.noRepeat = $("chk-no-repeat").checked;
        const pool = getDrawPool(); let cands = state.drawState.noRepeat ? pool.filter((p) => !state.drawState.drawn.includes(p)) : pool;
        if (!cands.length) { showToast("Tout le monde est passé — liste réinitialisée !", "info"); state.drawState.drawn = []; cands = pool; }
        const win = cands[Math.floor(Math.random() * cands.length)], out = $("draw-result"); out.classList.add("rolling");
        let n = 0; const iv = setInterval(() => {
          out.textContent = pool[Math.floor(Math.random() * pool.length)];
          if (++n >= 10) { clearInterval(iv); out.classList.remove("rolling"); out.textContent = win; if (state.drawState.noRepeat) state.drawState.drawn.push(win); persistDraw(); $("drawn-count").textContent = String(state.drawState.drawn.length); if (state.config.timerSoundEnabled) playChime("timer"); }
        }, 55);
      }
      async function startNoiseMeter() {
        try {
          if (!navigator.mediaDevices?.getUserMedia) throw new Error("Micro non disponible.");
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const ctx = new (window.AudioContext || window.webkitAudioContext)(), an = ctx.createAnalyser();
          an.fftSize = 512; ctx.createMediaStreamSource(stream).connect(an);
          state.micStream = stream; state.micAnalyser = an; state.audioCtx = ctx;
          $("btn-noise-start").disabled = true; $("btn-noise-stop").disabled = false;
          $("noise-status-msg").textContent = "Mesure en direct active (aucun son enregistré).";
          const data = new Uint8Array(an.frequencyBinCount);
          const loop = () => {
            if (!state.micAnalyser) return;
            an.getByteFrequencyData(data);
            const pct = Math.min(100, Math.round(((data.reduce((a,b) => a + b, 0) / data.length) / 115) * 100));
            $("noise-level-val").textContent = `${pct} %`; $("noise-bar-fill").style.width = `${pct}%`;
            $("noise-meter-wrap").classList.toggle("loud", pct >= (Number($("noise-threshold").value) || 70));
            state.micRaf = requestAnimationFrame(loop);
          };
          loop();
        } catch (err) { $("noise-status-msg").textContent = "Micro inaccessible : " + (err.message || err); showToast("Micro refusé.", "warn"); }
      }
      function stopNoiseMeter() {
        if (state.micRaf) cancelAnimationFrame(state.micRaf);
        state.micRaf = null; state.micAnalyser = null;
        if (state.micStream) { state.micStream.getTracks().forEach((t) => t.stop()); state.micStream = null; }
        $("btn-noise-start").disabled = false; $("btn-noise-stop").disabled = true; $("noise-meter-wrap").classList.remove("loud");
      }
      function openSettingsModal() {
        $("cfg-url").value = state.config.appsScriptUrl; $("cfg-token").value = state.config.token || "";
        $("cfg-offset").value = String(state.config.clockOffsetSec || 0);
        $("cfg-include-brouillons").checked = Boolean(state.config.includeBrouillons);
        $("cfg-alert-sound").checked = Boolean(state.config.alertSoundEnabled);
        const p = state.data || {}, warns = Array.isArray(p.warnings) ? p.warnings : [];
        let html = `<div><strong>Source :</strong> ${escapeHtml(state.dataSource)} · <strong>Synchro :</strong> ${escapeHtml(formatDateTimeShort(state.lastSyncAt))}</div>`;
        html += `<div><strong>Objets :</strong> ${(p.edt||[]).length} EDT, ${(p.sequences||[]).length} séq., ${(p.seances||[]).length} séances, ${(p.etapes||[]).length} étapes</div>`;
        if (warns.length) html += `<ul class="warn-list">${warns.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}</ul>`;
        $("settings-diag-box").innerHTML = html;
        openModal("modal-settings");
      }
      function renderAlertSoundIcon() {
        $("btn-toggle-alert-sound").classList.toggle("muted", !state.config.alertSoundEnabled);
        $("alert-sound-icon").innerHTML = state.config.alertSoundEnabled
          ? '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>'
          : '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/>';
      }

      /* Drag & drop générique (minuteur flottant & barre TBI) */
      function makeDraggable(el, handle, inParent) {
        let drag = false, sx = 0, sy = 0, ol = 0, ot = 0;
        handle.addEventListener("pointerdown", (e) => {
          if (e.target.closest("button, input")) return;
          drag = true; handle.setPointerCapture(e.pointerId);
          const pr = inParent ? inParent.getBoundingClientRect() : { left: 0, top: 0 };
          const r = el.getBoundingClientRect();
          sx = e.clientX; sy = e.clientY; ol = r.left - pr.left; ot = r.top - pr.top;
          el.style.right = "auto"; el.style.bottom = "auto"; el.style.transform = "none";
          el.style.left = `${ol}px`; el.style.top = `${ot}px`;
        });
        handle.addEventListener("pointermove", (e) => {
          if (!drag) return;
          const pw = inParent ? inParent.clientWidth : window.innerWidth;
          const ph = inParent ? inParent.clientHeight : window.innerHeight;
          const r = el.getBoundingClientRect();
          el.style.left = `${Math.max(4, Math.min(pw - r.width - 4, ol + e.clientX - sx))}px`;
          el.style.top = `${Math.max(4, Math.min(ph - r.height - 4, ot + e.clientY - sy))}px`;
        });
        const stop = () => { drag = false; };
        handle.addEventListener("pointerup", stop); handle.addEventListener("pointercancel", stop);
      }

      /* Événements */
      function bindEvents() {
        $("btn-toggle-dock").onclick = () => {
          if (state.config.dockPinned) { state.config.dockPinned = false; state.dockOpen = false; persistConfig(); applyLayoutClasses(); }
          else setDockOpen(!state.dockOpen);
        };
        $("btn-close-dock").onclick = () => setDockOpen(false);
        $("dock-backdrop").onclick = () => setDockOpen(false);
        $("btn-pin-dock").onclick = () => { state.config.dockPinned = !state.config.dockPinned; state.dockOpen = state.config.dockPinned; persistConfig(); applyLayoutClasses(); };

        $("btn-open-session-picker").onclick = openSessionPicker;
        $("btn-topbar-session").onclick = openSessionPicker;
        $("btn-toggle-tl-size").onclick = () => { state.config.timelineCollapsed = !state.config.timelineCollapsed; persistConfig(); applyLayoutClasses(); };

        $("btn-toggle-focus").onclick = () => toggleFocusMode();
        $("btn-tool-focus").onclick = () => toggleFocusMode(true);
        $("btn-fp-exit").onclick = () => toggleFocusMode(false);
        $("btn-fp-prev").onclick = () => stepRelative(-1);
        $("btn-fp-next").onclick = () => stepRelative(1);

        $("btn-prev-step").onclick = () => stepRelative(-1);
        $("btn-next-step").onclick = () => stepRelative(1);
        $("btn-bar-prev-step").onclick = () => stepRelative(-1);
        $("btn-bar-next-step").onclick = () => stepRelative(1);

        /* Menu TBI */
        const toggleTbiMenu = () => {
          state.tbiMenuOpen = !state.tbiMenuOpen;
          if (state.tbiMenuOpen && !getActiveBoardKey() && state.drawTool === "pointer") state.drawTool = "pen";
          renderBoardToolbar(); resizeActiveCanvasAndRedraw();
        };
        $("btn-toggle-tbi-menu").onclick = toggleTbiMenu;
        $("bt-close-tbi").onclick = () => { state.tbiMenuOpen = false; renderBoardToolbar(); };
        $("bt-pointer").onclick = () => { state.drawTool = "pointer"; renderBoardToolbar(); };
        $("bt-pen").onclick = () => { state.drawTool = "pen"; renderBoardToolbar(); };
        $("bt-marker").onclick = () => { state.drawTool = "marker"; renderBoardToolbar(); };
        $("bt-highlighter").onclick = () => {
          state.drawTool = "highlighter";
          if (!state.drawCustomColor && state.drawColorIdx === 0) state.drawColorIdx = getCurrentCanvasTarget()?.isDark ? 1 : 4;
          renderBoardToolbar();
        };
        $("bt-eraser").onclick = () => { state.drawTool = "eraser"; renderBoardToolbar(); };
        $("bt-color-custom").addEventListener("input", (e) => {
          state.drawCustomColor = e.target.value;
          if (state.drawTool === "eraser" || state.drawTool === "pointer") state.drawTool = "pen";
          renderBoardToolbar();
        });
        document.querySelectorAll(".size-dot-btn").forEach((b) => { b.onclick = () => { state.drawSize = Number(b.dataset.size); renderBoardToolbar(); }; });
        $("bt-size-slider").addEventListener("input", (e) => { state.drawSize = Number(e.target.value); renderBoardToolbar(); });
        $("bt-undo").onclick = undoStroke;
        $("bt-clear").onclick = clearActiveCanvas;
        $("bt-export-png").onclick = exportBoardPng;
        $("bt-variant-toggle").onclick = () => {
          const bk = getActiveBoardKey();
          if (bk === "blanc") state.boardVariants.blanc = state.boardVariants.blanc === "craie" ? "clair" : "craie";
          else if (bk === "quadrillee") state.boardVariants.quadrillee = state.boardVariants.quadrillee === "petits" ? "grands" : "petits";
          persistSession(); applyBoardAppearance(bk); resizeActiveCanvasAndRedraw();
        };
        $("tbi-drag-handle").addEventListener("dblclick", () => {
          const tb = $("tbi-toolbar"); tb.style.top = "auto"; tb.style.right = "auto"; tb.style.bottom = "12px"; tb.style.left = "50%"; tb.style.transform = "translateX(-50%)";
        });

        /* Popovers */
        $("btn-timer-popover").onclick = (e) => { e.stopPropagation(); $("embed-help-popover").classList.add("hidden"); $("timer-popover").classList.toggle("hidden"); };
        $("btn-pop-close").onclick = () => $("timer-popover").classList.add("hidden");
        $("btn-topbar-timer-toggle").onclick = toggleTimer;
        $("btn-embed-help").onclick = (e) => { e.stopPropagation(); $("timer-popover").classList.add("hidden"); $("embed-help-popover").classList.toggle("hidden"); };
        $("btn-help-close").onclick = () => $("embed-help-popover").classList.add("hidden");
        document.addEventListener("click", (e) => {
          if (!$("timer-popover").classList.contains("hidden") && !e.target.closest("#timer-popover, #topbar-timer-group")) $("timer-popover").classList.add("hidden");
          if (!$("embed-help-popover").classList.contains("hidden") && !e.target.closest("#embed-help-popover, #btn-embed-help")) $("embed-help-popover").classList.add("hidden");
        });

        /* Minuteur */
        document.querySelectorAll(".preset-btn").forEach((b) => { b.onclick = () => setTimerMinutes(Number(b.dataset.preset)); });
        ["btn-timer-toggle", "btn-pop-timer-toggle", "btn-ft-toggle"].forEach((id) => { $(id).onclick = toggleTimer; });
        ["btn-timer-plus1", "btn-pop-timer-plus1", "btn-ft-plus1"].forEach((id) => { $(id).onclick = addTimerMinute; });
        ["btn-timer-moins1", "btn-pop-timer-moins1", "btn-ft-moins1"].forEach((id) => { $(id).onclick = subTimerMinute; });
        ["btn-timer-reset", "btn-pop-timer-reset", "btn-ft-reset"].forEach((id) => { $(id).onclick = resetTimer; });
        $("btn-timer-sound").onclick = () => { state.config.timerSoundEnabled = !state.config.timerSoundEnabled; persistConfig(); renderTimerDisplay(); };
        $("btn-detach-timer").onclick = () => { state.floatingTimerOpen = true; if (!state.config.dockPinned) state.dockOpen = false; applyLayoutClasses(); };
        $("btn-pop-detach").onclick = () => { state.floatingTimerOpen = true; $("timer-popover").classList.add("hidden"); applyLayoutClasses(); };
        $("btn-ft-close").onclick = () => { state.floatingTimerOpen = false; applyLayoutClasses(); };
        $("btn-ft-size").onclick = () => { state.floatingTimerXL = !state.floatingTimerXL; applyLayoutClasses(); };
        $("btn-ft-fullscreen").onclick = toggleTimerFullscreen;

        /* Outils & fonds */
        $("btn-tool-blackout").onclick = () => { toggleBoard("noir"); if (!state.config.dockPinned) setDockOpen(false); };
        $("btn-tool-boards").onclick = () => openModal("modal-boards");
        $("btn-tool-draw").onclick = () => { $("draw-list-input").value = state.drawState.listText; $("chk-no-repeat").checked = Boolean(state.drawState.noRepeat); $("drawn-count").textContent = String(state.drawState.drawn.length); openModal("modal-draw"); };
        $("btn-tool-noise").onclick = () => openModal("modal-noise");
        $("btn-tool-shortcuts").onclick = () => openModal("modal-shortcuts");
        $("btn-tool-correction").onclick = () => {
          const sea = getActiveSeance(), c = sea ? getEtapesForSeance(sea.seance_id).find((e) => (e.type_phase || "").toLowerCase().includes("correct")) : null;
          if (c) selectEtape(c.etape_id); else { state.manualBoardMode = "blanc"; state.tbiMenuOpen = true; persistSession(); renderStage(); }
          if (!state.config.dockPinned) setDockOpen(false);
        };
        const toggleFs = () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); else document.exitFullscreen?.().catch(() => {}); };
        $("btn-tool-fullscreen").onclick = toggleFs;
        $("btn-topbar-fullscreen").onclick = toggleFs;

        document.querySelectorAll(".board-chip").forEach((b) => { b.onclick = () => toggleBoard(b.dataset.board); });
        document.querySelectorAll("[data-pick-board]").forEach((b) => {
          b.onclick = () => {
            state.manualBoardMode = b.dataset.pickBoard;
            if (b.dataset.pickBoard !== "noir") { state.tbiMenuOpen = true; if (state.drawTool === "pointer") state.drawTool = "pen"; }
            persistSession(); closeModal("modal-boards"); if (!state.config.dockPinned) setDockOpen(false); renderStage();
          };
        });
        $("btn-modal-resume-support").onclick = () => { closeModal("modal-boards"); resumeSupport(); };
        ["btn-resume-support", "bt-resume", "blackout-hint"].forEach((id) => { $(id).onclick = resumeSupport; });

        const openExt = () => {
          if (state.lienClasseActive?.url) { window.open(state.lienClasseActive.url, "_blank", "noopener,noreferrer"); return; }
          const u = getActiveEtape() ? buildExternalUrl(getActiveEtape()) : ""; if (u) window.open(u, "_blank", "noopener,noreferrer");
        };
        ["btn-open-external", "btn-ext-launch", "btn-help-external"].forEach((id) => { $(id).onclick = openExt; });
        const openBkp = () => { const u = getActiveEtape() ? safeUrl(getActiveEtape().url_secours) : ""; if (u) window.open(u, "_blank", "noopener,noreferrer"); };
        ["btn-open-backup", "btn-ext-backup", "btn-help-backup"].forEach((id) => { $(id).onclick = openBkp; });
        $("btn-ext-try-embed").onclick = () => { const et = getActiveEtape(); if (et) { state.overrideEmbedEtapeId = et.etape_id; renderStage(); } };

        $("btn-show-objectifs").onclick = openObjectifsModal;
        $("btn-open-classroom").onclick = openClassePage;

        /* Pronote, EDT, Tirage, Bruitomètre, Réglages */
        $("btn-open-pronote").onclick = openPronoteDrawer;
        $("btn-dock-pronote").onclick = openPronoteDrawer;
        $("btn-copy-pronote").onclick = async () => {
          if (await copyTextPlain(buildPronotePlainText(getActiveSeance()))) {
            $("copy-pronote-lbl").textContent = "✓ Copié pour Pronote !"; $("btn-copy-pronote").classList.add("copy-ok");
            showToast("Copié en texte brut.", "ok");
            setTimeout(() => { $("copy-pronote-lbl").textContent = "Copier pour Pronote"; $("btn-copy-pronote").classList.remove("copy-ok"); }, 2400);
          } else showToast("Copie automatique bloquée.", "warn");
        };
        $("btn-open-edt-picker").onclick = openEdtPicker;
        $("btn-edt-now-55").onclick = () => { state.customEndTs = getAdjustedNow().getTime() + 55 * 60000; state.customEdtLabel = "Libre"; persistSession(); updateClockAndEdt(); closeModal("modal-edt"); showToast("Fin EDT : +55 min.", "ok"); };
        $("btn-edt-now-6").onclick = () => { state.customEndTs = getAdjustedNow().getTime() + 6 * 60000; state.customEdtLabel = "Test -5m"; state.edtAlert5mPlayedFor = null; persistSession(); updateClockAndEdt(); closeModal("modal-edt"); showToast("Fin EDT : +6 min.", "info"); };
        $("btn-edt-realign-step").onclick = () => { state.stepStartTs = Date.now(); persistSession(); updateClockAndEdt(); closeModal("modal-edt"); showToast("Étape recalée.", "ok"); };
        $("btn-toggle-alert-sound").onclick = () => { state.config.alertSoundEnabled = !state.config.alertSoundEnabled; persistConfig(); renderAlertSoundIcon(); };

        $("btn-do-draw").onclick = performDraw;
        $("btn-reset-draw").onclick = () => { state.drawState.drawn = []; $("draw-result").textContent = "?"; persistDraw(); $("drawn-count").textContent = "0"; };
        $("draw-list-input").onchange = () => { state.drawState.listText = $("draw-list-input").value; persistDraw(); };
        $("chk-no-repeat").onchange = () => { state.drawState.noRepeat = $("chk-no-repeat").checked; persistDraw(); };

        $("btn-noise-start").onclick = startNoiseMeter;
        $("btn-noise-stop").onclick = stopNoiseMeter;
        $("noise-threshold").oninput = (e) => { $("noise-thresh-lbl").textContent = `${e.target.value} %`; $("noise-thresh-line").style.left = `${e.target.value}%`; };

        $("btn-refresh").onclick = syncFromAppsScript;
        $("btn-open-settings").onclick = openSettingsModal;
        $("btn-test-url").onclick = () => {
          const url = $("cfg-url").value.trim() || state.config.appsScriptUrl; if (!url) return;
          const u = new URL(url); if ($("cfg-token").value.trim()) u.searchParams.set("token", $("cfg-token").value.trim());
          if ($("cfg-include-brouillons").checked) u.searchParams.set("include_brouillons", "1");
          window.open(u.toString(), "_blank", "noopener,noreferrer");
        };
        $("btn-clear-annotations").onclick = () => {
          state.boardsData = {}; Object.keys(clearedUndoMap).forEach((k) => delete clearedUndoMap[k]);
          persistBoards(); resizeActiveCanvasAndRedraw(); renderBoardToolbar(); showToast("Toutes les annotations effacées.", "info");
        };
        $("btn-save-settings").onclick = () => {
          state.config.appsScriptUrl = $("cfg-url").value.trim() || DEFAULT_APPS_SCRIPT_URL;
          state.config.token = $("cfg-token").value.trim();
          state.config.clockOffsetSec = Number($("cfg-offset").value) || 0;
          state.config.includeBrouillons = $("cfg-include-brouillons").checked;
          state.config.alertSoundEnabled = $("cfg-alert-sound").checked;
          persistConfig(); renderAlertSoundIcon(); updateClockAndEdt(); closeModal("modal-settings"); syncFromAppsScript();
        };

        document.querySelectorAll("[data-close]").forEach((b) => { b.onclick = () => closeModal(b.dataset.close); });
        document.querySelectorAll(".modal-backdrop, .drawer-backdrop").forEach((bg) => { bg.addEventListener("click", (e) => { if (e.target === bg) closeModal(bg.id); }); });

        window.addEventListener("keydown", (e) => {
          const tag = (document.activeElement?.tagName || "").toUpperCase();
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { if (getCurrentCanvasTarget()) { e.preventDefault(); undoStroke(); } return; }
          if (e.key === "Escape") {
            const ov = document.querySelector(".modal-backdrop:not(.hidden), .drawer-backdrop:not(.hidden)");
            if (ov) { closeModal(ov.id); return; }
            if (!$("timer-popover").classList.contains("hidden")) { $("timer-popover").classList.add("hidden"); return; }
            if (!$("embed-help-popover").classList.contains("hidden")) { $("embed-help-popover").classList.add("hidden"); return; }
            if (state.dockOpen && !state.config.dockPinned) { setDockOpen(false); return; }
            if (state.focusMode) { toggleFocusMode(false); return; }
            if (state.manualBoardMode) resumeSupport();
            return;
          }
          if (e.ctrlKey || e.metaKey || e.altKey) return;
          const k = e.key.toLowerCase();
          if (e.key === "ArrowRight") { e.preventDefault(); stepRelative(1); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); stepRelative(-1); }
          else if (e.key === " ") { e.preventDefault(); toggleTimer(); }
          else if (k === "a") toggleTbiMenu();
          else if (k === "c" && state.tbiMenuOpen) { state.drawTool = "pen"; renderBoardToolbar(); }
          else if (k === "m" && state.tbiMenuOpen) { state.drawTool = "marker"; renderBoardToolbar(); }
          else if (k === "s" && state.tbiMenuOpen) { state.drawTool = "highlighter"; if (!state.drawCustomColor && state.drawColorIdx === 0) state.drawColorIdx = getCurrentCanvasTarget()?.isDark ? 1 : 4; renderBoardToolbar(); }
          else if (k === "e" && state.tbiMenuOpen) { state.drawTool = "eraser"; renderBoardToolbar(); }
          else if (k === "b") toggleBoard("noir");
          else if (k === "p") openPronoteDrawer();
          else if (k === "r") syncFromAppsScript();
          else if (k === "f") toggleFs();
          else if (k === "d") { if (!state.config.dockPinned) setDockOpen(!state.dockOpen); }
          else if (k === "z") toggleFocusMode();
          else if (k === "t") { state.floatingTimerOpen = !state.floatingTimerOpen; applyLayoutClasses(); }
          else if (e.key === "0") resumeSupport();
          else if (e.key === "1") toggleBoard("noir");
          else if (e.key === "2") toggleBoard("blanc");
          else if (e.key === "3") toggleBoard("quadrillee");
          else if (e.key === "4") toggleBoard("lignee");
          else if (e.key === "5") toggleBoard("pointillee");
          else if (e.key === "6") toggleBoard("modele");
          else if (e.key === "7") toggleBoard("isometrique");
        });

        window.addEventListener("resize", resizeActiveCanvasAndRedraw);
        if (window.ResizeObserver) new ResizeObserver(resizeActiveCanvasAndRedraw).observe($("stage-viewport"));
        window.addEventListener("online", () => showToast("Réseau rétabli.", "ok"));
        window.addEventListener("offline", () => { state.lastSyncStatus = "offline"; state.lastSyncMessage = "Hors ligne — cache local actif"; renderSyncStatus(); showToast("Mode hors ligne.", "warn"); });

        makeDraggable($("floating-timer"), $("ft-drag-handle"), null);
        makeDraggable($("tbi-toolbar"), $("tbi-drag-handle"), $("stage-zone"));
      }

      restoreAll();
      bindEvents();
      renderAll();
      chooseClosestSeanceForNow();
      setInterval(() => { tickTimer(); updateClockAndEdt(); }, 500);
      if (navigator.onLine) setTimeout(syncFromAppsScript, 400);
    })();
  