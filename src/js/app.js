// ========== i18n ==========
const I18N = {
  en: {
    localBadge: '100% Local & Private',
    record: 'Record',
    importAudio: 'Import',
    exportAll: 'Export All',
    exportAllTitle: 'Export all recordings as ZIP',
    install: 'Install',
    recording: 'Recording',
    paused: 'Paused',
    liveTranscript: 'Live Transcript',
    pause: 'Pause',
    resume: 'Resume',
    saveRecording: 'Save Recording',
    cancel: 'Cancel',
    library: 'Library',
    playlists: 'Playlists',
    newPlaylist: '+ New Playlist',
    searchPlaceholder: 'Search recordings or notes…',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortName: 'Name A–Z',
    sortDuration: 'Duration',
    nothingPlaying: 'Nothing playing',
    noLimit: '⏱ Off',
    dropFiles: 'Drop audio files to import',
    emptyLibrary: 'No recordings yet. Record a voice note or import audio files (drag & drop works too).',
    noSearchMatches: 'No recordings match your search.',
    emptyPlaylists: 'No playlists yet. Create one to organize your voice notes.',
    emptyPlaylistTracks: 'No tracks in this playlist yet.',
    tracksCount: (n) => `${n} ${n === 1 ? 'track' : 'tracks'}`,
    addToPlaylist: '+ Playlist…',
    noteBadge: '📝 Note',
    renameTrack: 'Rename Recording',
    editNotes: 'Notes & Transcript',
    notesPlaceholder: 'Write notes or edit transcript for this voice note…',
    save: 'Save',
    deleteTrackTitle: 'Delete Recording',
    deleteTrackMsg: (name) => `Delete "${name}" from your library?`,
    deletePlaylistTitle: 'Delete Playlist',
    deletePlaylistMsg: (name) => `Delete playlist "${name}"? Recordings stay in your library.`,
    delete: 'Delete',
    createPlaylistTitle: 'New Playlist',
    renamePlaylistTitle: 'Rename Playlist',
    playlistNamePlaceholder: 'Playlist name',
    recordingNameTitle: 'Save Voice Note',
    recordingNamePlaceholder: 'Recording name',
    micDenied: 'Microphone permission denied or unavailable.',
    sttUnsupported: 'Live speech-to-text is not supported in this browser.',
    importedCount: (n) => `Imported ${n} ${n === 1 ? 'file' : 'files'}.`,
    savedRecording: 'Voice note saved!',
    exportedZip: 'ZIP archive exported!',
    nothingToExport: 'No recordings to export.',
    sleepDone: 'Sleep timer finished — playback stopped.',
    addedToPlaylist: (pl) => `Added to "${pl}".`
  },
  pt: {
    localBadge: '100% Local e Privado',
    record: 'Gravar',
    importAudio: 'Importar',
    exportAll: 'Exportar Tudo',
    exportAllTitle: 'Exportar todos os áudios em ZIP',
    install: 'Instalar',
    recording: 'Gravando',
    paused: 'Pausado',
    liveTranscript: 'Transcrição ao vivo',
    pause: 'Pausar',
    resume: 'Retomar',
    saveRecording: 'Salvar Gravação',
    cancel: 'Cancelar',
    library: 'Biblioteca',
    playlists: 'Playlists',
    newPlaylist: '+ Nova Playlist',
    searchPlaceholder: 'Buscar áudios ou notas…',
    sortNewest: 'Mais recentes',
    sortOldest: 'Mais antigos',
    sortName: 'Nome A–Z',
    sortDuration: 'Duração',
    nothingPlaying: 'Nada tocando',
    noLimit: '⏱ Desligado',
    dropFiles: 'Solte arquivos de áudio para importar',
    emptyLibrary: 'Nenhum áudio ainda. Grave uma nota de voz ou importe arquivos (arrastar e soltar também funciona).',
    noSearchMatches: 'Nenhum áudio encontrado na busca.',
    emptyPlaylists: 'Nenhuma playlist ainda. Crie uma para organizar suas notas de voz.',
    emptyPlaylistTracks: 'Nenhuma faixa nesta playlist ainda.',
    tracksCount: (n) => `${n} ${n === 1 ? 'faixa' : 'faixas'}`,
    addToPlaylist: '+ Playlist…',
    noteBadge: '📝 Nota',
    renameTrack: 'Renomear Áudio',
    editNotes: 'Notas e Transcrição',
    notesPlaceholder: 'Escreva anotações ou edite a transcrição deste áudio…',
    save: 'Salvar',
    deleteTrackTitle: 'Excluir Áudio',
    deleteTrackMsg: (name) => `Excluir "${name}" da sua biblioteca?`,
    deletePlaylistTitle: 'Excluir Playlist',
    deletePlaylistMsg: (name) => `Excluir a playlist "${name}"? Os áudios continuam na biblioteca.`,
    delete: 'Excluir',
    createPlaylistTitle: 'Nova Playlist',
    renamePlaylistTitle: 'Renomear Playlist',
    playlistNamePlaceholder: 'Nome da playlist',
    recordingNameTitle: 'Salvar Nota de Voz',
    recordingNamePlaceholder: 'Nome da gravação',
    micDenied: 'Permissão de microfone negada ou indisponível.',
    sttUnsupported: 'Transcrição ao vivo não é suportada neste navegador.',
    importedCount: (n) => `${n} ${n === 1 ? 'arquivo importado' : 'arquivos importados'}.`,
    savedRecording: 'Nota de voz salva!',
    exportedZip: 'Arquivo ZIP exportado!',
    nothingToExport: 'Nenhum áudio para exportar.',
    sleepDone: 'Sleep timer finalizado — reprodução pausada.',
    addedToPlaylist: (pl) => `Adicionado a "${pl}".`
  }
};

let lang = 'en';
function t(key, ...args) {
  const val = I18N[lang]?.[key] ?? I18N.en[key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
}

function applyTranslations() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.getElementById('langBtn').textContent = lang === 'en' ? 'PT' : 'EN';
  renderLibrary();
  renderPlaylists();
}

// ========== State ==========
let library = []; // { id, name, duration, createdAt, mimeType, note, transcript }
let playlists = []; // { id, name, trackIds: [] }
let expandedPlaylists = new Set();
let current = { queue: [], index: -1, sourceLabel: '' };
let shuffle = false;
let repeat = 'off'; // 'off' | 'all' | 'one'
const SPEEDS = [0.75, 1, 1.25, 1.5, 2];
let speedIdx = 1;
let volume = 1;
let muted = false;

let limitMs = 0;
let limitRemainingMs = 0;
let limitTimer = null;

const audio = new Audio();
audio.preload = 'metadata';

// ========== Persistence (IndexedDB + localStorage) ==========
const DB_NAME = 'voicePlayer';
const STORE = 'files';

function openDB() {
  return new Promise((res, rej) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });
}

async function dbPut(rec) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(rec);
    tx.oncomplete = res;
    tx.onerror = () => rej(tx.error);
  });
}

async function dbGet(id) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).get(id);
    req.onsuccess = () => res(req.result || null);
    req.onerror = () => rej(req.error);
  });
}

async function dbGetAll() {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).getAll();
    req.onsuccess = () => res(req.result || []);
    req.onerror = () => rej(req.error);
  });
}

async function dbDel(id) {
  const db = await openDB();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).delete(id);
    tx.oncomplete = res;
    tx.onerror = () => rej(tx.error);
  });
}

async function dbUpdateMeta(id, patch) {
  const existing = await dbGet(id);
  if (!existing) return;
  await dbPut({ ...existing, ...patch });
}

function savePlaylists() {
  localStorage.setItem('vplayer_playlists', JSON.stringify(playlists));
}

function savePrefs() {
  localStorage.setItem('vplayer_prefs', JSON.stringify({
    lang,
    volume,
    muted,
    speedIdx,
    shuffle,
    repeat
  }));
}

function loadPrefs() {
  try {
    const p = JSON.parse(localStorage.getItem('vplayer_prefs') || '{}');
    if (p.lang === 'en' || p.lang === 'pt') lang = p.lang;
    else lang = navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
    if (typeof p.volume === 'number') volume = Math.min(1, Math.max(0, p.volume));
    if (typeof p.muted === 'boolean') muted = p.muted;
    if (typeof p.speedIdx === 'number' && SPEEDS[p.speedIdx]) speedIdx = p.speedIdx;
    if (typeof p.shuffle === 'boolean') shuffle = p.shuffle;
    if (['off', 'all', 'one'].includes(p.repeat)) repeat = p.repeat;
  } catch {
    lang = navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
  }
}

// ========== Utilities ==========
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function fmtDate(ts) {
  if (!ts) return '';
  try {
    return new Date(ts).toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
      month: 'short', day: 'numeric'
    });
  } catch {
    return '';
  }
}

function probeBlobDuration(blob) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(blob);
    const probe = new Audio();
    probe.preload = 'metadata';
    const cleanup = (dur) => {
      URL.revokeObjectURL(url);
      resolve(Number.isFinite(dur) ? dur : 0);
    };
    probe.onloadedmetadata = () => {
      if (probe.duration === Infinity) {
        probe.currentTime = 1e6;
        probe.ontimeupdate = () => {
          probe.ontimeupdate = null;
          cleanup(probe.duration);
        };
      } else {
        cleanup(probe.duration);
      }
    };
    probe.onerror = () => cleanup(0);
    probe.src = url;
  });
}

function extFromMime(mime) {
  if (!mime) return 'webm';
  if (mime.includes('mp4') || mime.includes('m4a')) return 'm4a';
  if (mime.includes('mpeg') || mime.includes('mp3')) return 'mp3';
  if (mime.includes('wav')) return 'wav';
  if (mime.includes('ogg')) return 'ogg';
  if (mime.includes('aac')) return 'aac';
  if (mime.includes('flac')) return 'flac';
  return 'webm';
}

function sanitizeFilename(name, mimeType) {
  const clean = name.replace(/[\\/:*?"<>|]+/g, '_').trim() || 'voice-note';
  if (/\.[a-z0-9]{2,5}$/i.test(clean)) return clean;
  return `${clean}.${extFromMime(mimeType)}`;
}

// ========== Toast & Modal ==========
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

const modalBackdrop = document.getElementById('modalBackdrop');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalFooter = document.getElementById('modalFooter');

function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalBody.innerHTML = '';
  modalFooter.innerHTML = '';
}
document.getElementById('modalClose').onclick = closeModal;
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});

function openPromptModal({ title, value = '', placeholder = '', confirmLabel = t('save') }) {
  return new Promise((resolve) => {
    modalTitle.textContent = title;
    modalBody.innerHTML = `<input id="modalPromptInput" class="modal-input" type="text" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" />`;
    modalFooter.innerHTML = `
      <button type="button" class="btn btn-ghost" id="mCancel">${escapeHtml(t('cancel'))}</button>
      <button type="button" class="btn btn-primary" id="mOk">${escapeHtml(confirmLabel)}</button>
    `;
    modalBackdrop.classList.remove('hidden');
    const input = document.getElementById('modalPromptInput');
    input.focus();
    input.select();

    const finish = (val) => { closeModal(); resolve(val); };
    document.getElementById('mCancel').onclick = () => finish(null);
    document.getElementById('mOk').onclick = () => finish(input.value.trim() || null);
    input.onkeydown = (e) => {
      if (e.key === 'Enter') finish(input.value.trim() || null);
      if (e.key === 'Escape') finish(null);
    };
  });
}

function openConfirmModal({ title, message, confirmLabel = t('delete'), danger = true }) {
  return new Promise((resolve) => {
    modalTitle.textContent = title;
    modalBody.innerHTML = `<div>${escapeHtml(message)}</div>`;
    modalFooter.innerHTML = `
      <button type="button" class="btn btn-ghost" id="mCancel">${escapeHtml(t('cancel'))}</button>
      <button type="button" class="btn ${danger ? 'btn-danger-ghost' : 'btn-primary'}" id="mOk">${escapeHtml(confirmLabel)}</button>
    `;
    modalBackdrop.classList.remove('hidden');
    const finish = (ok) => { closeModal(); resolve(ok); };
    document.getElementById('mCancel').onclick = () => finish(false);
    document.getElementById('mOk').onclick = () => finish(true);
  });
}

function openNotesModal(track) {
  return new Promise((resolve) => {
    modalTitle.textContent = `${t('editNotes')} — ${track.name}`;
    const initial = [track.note, track.transcript].filter(Boolean).join('\n\n');
    modalBody.innerHTML = `<textarea id="modalNotesArea" class="modal-textarea" placeholder="${escapeHtml(t('notesPlaceholder'))}">${escapeHtml(track.note ?? initial)}</textarea>`;
    modalFooter.innerHTML = `
      <button type="button" class="btn btn-ghost" id="mCancel">${escapeHtml(t('cancel'))}</button>
      <button type="button" class="btn btn-primary" id="mOk">${escapeHtml(t('save'))}</button>
    `;
    modalBackdrop.classList.remove('hidden');
    const area = document.getElementById('modalNotesArea');
    area.focus();
    const finish = (val) => { closeModal(); resolve(val); };
    document.getElementById('mCancel').onclick = () => finish(null);
    document.getElementById('mOk').onclick = () => finish(area.value);
  });
}

// ========== Import & Drag-and-Drop ==========
async function importFiles(fileList) {
  const files = Array.from(fileList).filter((f) => f.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg|webm|aac|flac|opus)$/i.test(f.name));
  if (!files.length) return;
  for (const file of files) {
    const id = crypto.randomUUID();
    const duration = await probeBlobDuration(file);
    const rec = {
      id,
      name: file.name,
      blob: file,
      duration,
      createdAt: Date.now(),
      mimeType: file.type || '',
      note: '',
      transcript: ''
    };
    await dbPut(rec);
    library.push({
      id,
      name: rec.name,
      duration,
      createdAt: rec.createdAt,
      mimeType: rec.mimeType,
      note: '',
      transcript: ''
    });
  }
  renderLibrary();
  renderPlaylists();
  showToast(t('importedCount', files.length), 'success');
}

document.getElementById('fileInput').addEventListener('change', async (e) => {
  await importFiles(e.target.files);
  e.target.value = '';
});

const dropOverlay = document.getElementById('dropOverlay');
let dragDepth = 0;
window.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dragDepth++;
  dropOverlay.classList.remove('hidden');
});
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (dragDepth === 0) dropOverlay.classList.add('hidden');
});
window.addEventListener('drop', async (e) => {
  e.preventDefault();
  dragDepth = 0;
  dropOverlay.classList.add('hidden');
  if (e.dataTransfer?.files?.length) {
    await importFiles(e.dataTransfer.files);
  }
});

// ========== Audio Recording + Waveform + Live STT ==========
let mediaRecorder = null;
let recStream = null;
let recChunks = [];
let recAudioCtx = null;
let recAnalyser = null;
let recAnimId = null;
let recTimerId = null;
let recElapsedMs = 0;
let recLastTick = 0;
let recPaused = false;
let speechRec = null;
let liveTranscriptText = '';

const recorderPanel = document.getElementById('recorderPanel');
const recTimerEl = document.getElementById('recTimer');
const recStatusText = document.getElementById('recStatusText');
const recIndicator = document.getElementById('recIndicator');
const recPauseBtn = document.getElementById('recPauseBtn');
const sttToggle = document.getElementById('sttToggle');
const liveTranscriptBox = document.getElementById('liveTranscriptBox');
const waveformCanvas = document.getElementById('waveformCanvas');

function getSupportedRecMime() {
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus'
  ];
  return candidates.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}

function drawWaveform() {
  const ctx = waveformCanvas.getContext('2d');
  const { width, height } = waveformCanvas;
  ctx.clearRect(0, 0, width, height);

  if (!recAnalyser || recPaused) {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
  } else {
    const bufLen = recAnalyser.frequencyBinCount;
    const data = new Uint8Array(bufLen);
    recAnalyser.getByteTimeDomainData(data);

    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, '#38bdf8');
    grad.addColorStop(1, '#6366f1');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const slice = width / bufLen;
    let x = 0;
    for (let i = 0; i < bufLen; i++) {
      const v = data[i] / 128.0;
      const y = (v * height) / 2;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      x += slice;
    }
    ctx.lineTo(width, height / 2);
    ctx.stroke();
  }
  recAnimId = requestAnimationFrame(drawWaveform);
}

function startSpeechRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showToast(t('sttUnsupported'), 'error');
    sttToggle.checked = false;
    return;
  }
  speechRec = new SR();
  speechRec.continuous = true;
  speechRec.interimResults = true;
  speechRec.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
  liveTranscriptBox.classList.remove('hidden');

  let finalBuf = liveTranscriptText;
  speechRec.onresult = (e) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const chunk = e.results[i][0].transcript;
      if (e.results[i].isFinal) finalBuf += (finalBuf ? ' ' : '') + chunk.trim();
      else interim += chunk;
    }
    liveTranscriptText = finalBuf;
    liveTranscriptBox.textContent = (finalBuf + (interim ? ' ' + interim : '')).trim();
  };
  speechRec.onerror = () => {};
  try { speechRec.start(); } catch {}
}

function stopSpeechRecognition() {
  if (speechRec) {
    try { speechRec.stop(); } catch {}
    speechRec = null;
  }
}

sttToggle.addEventListener('change', () => {
  if (!mediaRecorder) return;
  if (sttToggle.checked && !recPaused) startSpeechRecognition();
  else stopSpeechRecognition();
});

async function startRecording() {
  if (mediaRecorder) return;
  try {
    recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    showToast(t('micDenied'), 'error');
    return;
  }

  const mimeType = getSupportedRecMime();
  recChunks = [];
  liveTranscriptText = '';
  liveTranscriptBox.textContent = '';
  liveTranscriptBox.classList.add('hidden');
  recElapsedMs = 0;
  recPaused = false;
  recTimerEl.textContent = '00:00';
  recStatusText.textContent = t('recording');
  recIndicator.classList.add('pulse');
  recPauseBtn.textContent = t('pause');

  mediaRecorder = mimeType ? new MediaRecorder(recStream, { mimeType }) : new MediaRecorder(recStream);
  mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) recChunks.push(e.data);
  };
  mediaRecorder.start(250);

  recAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const source = recAudioCtx.createMediaStreamSource(recStream);
  recAnalyser = recAudioCtx.createAnalyser();
  recAnalyser.fftSize = 1024;
  source.connect(recAnalyser);

  recLastTick = Date.now();
  recTimerId = setInterval(() => {
    if (!recPaused) {
      recElapsedMs += Date.now() - recLastTick;
      recTimerEl.textContent = fmtTime(recElapsedMs / 1000).padStart(5, '0');
    }
    recLastTick = Date.now();
  }, 200);

  recorderPanel.classList.remove('hidden');
  drawWaveform();
  if (sttToggle.checked) startSpeechRecognition();
}

function cleanupRecordingResources() {
  cancelAnimationFrame(recAnimId);
  clearInterval(recTimerId);
  stopSpeechRecognition();
  if (recStream) recStream.getTracks().forEach((tr) => tr.stop());
  if (recAudioCtx) recAudioCtx.close().catch(() => {});
  mediaRecorder = null;
  recStream = null;
  recAudioCtx = null;
  recAnalyser = null;
  recorderPanel.classList.add('hidden');
}

document.getElementById('recordBtn').onclick = startRecording;

recPauseBtn.onclick = () => {
  if (!mediaRecorder) return;
  if (!recPaused) {
    mediaRecorder.pause();
    recPaused = true;
    recStatusText.textContent = t('paused');
    recIndicator.classList.remove('pulse');
    recPauseBtn.textContent = t('resume');
    stopSpeechRecognition();
  } else {
    mediaRecorder.resume();
    recPaused = false;
    recLastTick = Date.now();
    recStatusText.textContent = t('recording');
    recIndicator.classList.add('pulse');
    recPauseBtn.textContent = t('pause');
    if (sttToggle.checked) startSpeechRecognition();
  }
};

document.getElementById('recCancelBtn').onclick = () => {
  if (!mediaRecorder) return;
  mediaRecorder.onstop = null;
  try { mediaRecorder.stop(); } catch {}
  cleanupRecordingResources();
};

document.getElementById('recStopBtn').onclick = () => {
  if (!mediaRecorder) return;
  const durationSec = Math.max(1, Math.round(recElapsedMs / 1000));
  const transcript = liveTranscriptText.trim();
  const mime = mediaRecorder.mimeType || 'audio/webm';

  mediaRecorder.onstop = async () => {
    const blob = new Blob(recChunks, { type: mime });
    cleanupRecordingResources();
    const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const defaultName = `Voice Note ${stamp}`;
    const chosenName = await openPromptModal({
      title: t('recordingNameTitle'),
      value: defaultName,
      placeholder: t('recordingNamePlaceholder')
    });
    if (!chosenName) return;

    const id = crypto.randomUUID();
    const measured = await probeBlobDuration(blob);
    const duration = measured || durationSec;
    const rec = {
      id,
      name: chosenName,
      blob,
      duration,
      createdAt: Date.now(),
      mimeType: mime,
      note: transcript,
      transcript
    };
    await dbPut(rec);
    library.push({
      id,
      name: rec.name,
      duration,
      createdAt: rec.createdAt,
      mimeType: mime,
      note: transcript,
      transcript
    });
    renderLibrary();
    showToast(t('savedRecording'), 'success');
  };
  mediaRecorder.stop();
};

// ========== Export (Single File & Pure-JS ZIP) ==========
function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function exportTrack(id) {
  const rec = await dbGet(id);
  if (!rec || !rec.blob) return;
  triggerDownload(rec.blob, sanitizeFilename(rec.name, rec.mimeType || rec.blob.type));
}

const CRC_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    tbl[i] = c >>> 0;
  }
  return tbl;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipBlob(entries) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const data = entry.data;
    const crc = crc32(data);

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8
    lv.setUint16(8, 0, true); // store
    lv.setUint32(14, crc, true);
    lv.setUint32(18, data.length, true);
    lv.setUint32(22, data.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);

    localParts.push(lh, data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, data.length, true);
    cv.setUint32(24, data.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);

    centralParts.push(ch);
    offset += lh.length + data.length;
  }

  let centralSize = 0;
  for (const c of centralParts) centralSize += c.length;

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
}

async function exportIdsAsZip(ids, zipName) {
  if (!ids.length) {
    showToast(t('nothingToExport'), 'error');
    return;
  }
  const usedNames = new Set();
  const entries = [];
  for (const id of ids) {
    const rec = await dbGet(id);
    if (!rec?.blob) continue;
    let fname = sanitizeFilename(rec.name, rec.mimeType || rec.blob.type);
    if (usedNames.has(fname)) fname = `${id.slice(0, 4)}-${fname}`;
    usedNames.add(fname);
    const data = new Uint8Array(await rec.blob.arrayBuffer());
    entries.push({ name: fname, data });
    if (rec.note) {
      entries.push({ name: `${fname}.txt`, data: new TextEncoder().encode(rec.note) });
    }
  }
  if (!entries.length) {
    showToast(t('nothingToExport'), 'error');
    return;
  }
  const zipBlob = buildZipBlob(entries);
  triggerDownload(zipBlob, zipName);
  showToast(t('exportedZip'), 'success');
}

document.getElementById('exportAllBtn').onclick = () => {
  exportIdsAsZip(library.map((x) => x.id), 'voice-note-library.zip');
};

// ========== Library & Playlists Rendering ==========
const libEl = document.getElementById('library');
const plEl = document.getElementById('playlists');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

function getFilteredLibrary() {
  const q = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;
  let list = library.filter((item) => {
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.note && item.note.toLowerCase().includes(q)) ||
      (item.transcript && item.transcript.toLowerCase().includes(q))
    );
  });
  list = [...list];
  if (sort === 'newest') list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  else if (sort === 'oldest') list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'duration') list.sort((a, b) => (b.duration || 0) - (a.duration || 0));
  return list;
}

function renderLibrary() {
  const filtered = getFilteredLibrary();
  document.getElementById('libCount').textContent = library.length;
  libEl.innerHTML = '';

  if (!library.length) {
    libEl.innerHTML = `<div class="empty-state">${escapeHtml(t('emptyLibrary'))}</div>`;
    return;
  }
  if (!filtered.length) {
    libEl.innerHTML = `<div class="empty-state">${escapeHtml(t('noSearchMatches'))}</div>`;
    return;
  }

  const activeId = current.queue[current.index];
  for (const track of filtered) {
    const div = document.createElement('div');
    div.className = `track${track.id === activeId ? ' playing' : ''}`;
    const metaParts = [];
    if (track.duration) metaParts.push(fmtTime(track.duration));
    if (track.createdAt) metaParts.push(fmtDate(track.createdAt));

    div.innerHTML = `
      <div class="track-main" data-play="${track.id}">
        <div class="track-name">${track.id === activeId ? '🔊 ' : ''}${escapeHtml(track.name)}</div>
        <div class="track-meta">
          <span>${escapeHtml(metaParts.join(' · ') || 'Audio')}</span>
          ${track.note ? `<span class="note-pill">${escapeHtml(t('noteBadge'))}</span>` : ''}
        </div>
      </div>
      <div class="track-actions">
        <button class="icon-btn" type="button" data-play="${track.id}" title="Play">▶</button>
        <button class="icon-btn" type="button" data-note="${track.id}" title="${escapeHtml(t('editNotes'))}">📝</button>
        <button class="icon-btn" type="button" data-rename="${track.id}" title="${escapeHtml(t('renameTrack'))}">✎</button>
        <button class="icon-btn" type="button" data-export="${track.id}" title="Export">⬇</button>
        <select class="select-sm select-add" data-addpl="${track.id}" aria-label="Add to playlist">
          <option value="">${escapeHtml(t('addToPlaylist'))}</option>
          ${playlists.map((p) => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('')}
        </select>
        <button class="icon-btn" type="button" data-del="${track.id}" title="Delete">🗑</button>
      </div>
    `;
    libEl.appendChild(div);
  }
}

function renderPlaylists() {
  document.getElementById('plCount').textContent = playlists.length;
  plEl.innerHTML = '';

  if (!playlists.length) {
    plEl.innerHTML = `<div class="empty-state">${escapeHtml(t('emptyPlaylists'))}</div>`;
    return;
  }

  for (const p of playlists) {
    const validIds = p.trackIds.filter((id) => library.some((tr) => tr.id === id));
    if (validIds.length !== p.trackIds.length) {
      p.trackIds = validIds;
      savePlaylists();
    }
    const isExpanded = expandedPlaylists.has(p.id);
    const names = validIds.map((id) => library.find((tr) => tr.id === id)?.name).filter(Boolean);

    const card = document.createElement('div');
    card.className = 'playlist-card';
    card.innerHTML = `
      <div class="playlist-head">
        <div class="playlist-info" data-togglepl="${p.id}">
          <div class="playlist-name">${isExpanded ? '▾' : '▸'} ${escapeHtml(p.name)} <span class="muted">(${escapeHtml(t('tracksCount', names.length))})</span></div>
          <div class="playlist-sub">${escapeHtml(names.slice(0, 3).join(' · ') || t('emptyPlaylistTracks'))}${names.length > 3 ? ' …' : ''}</div>
        </div>
        <div class="track-actions">
          <button class="icon-btn" type="button" data-playpl="${p.id}" title="Play">▶</button>
          <button class="icon-btn" type="button" data-exportpl="${p.id}" title="Export ZIP">⬇</button>
          <button class="icon-btn" type="button" data-editpl="${p.id}" title="Rename">✎</button>
          <button class="icon-btn" type="button" data-delpl="${p.id}" title="Delete">🗑</button>
        </div>
      </div>
    `;

    if (isExpanded) {
      const tracksBox = document.createElement('div');
      tracksBox.className = 'playlist-tracks';
      if (!validIds.length) {
        tracksBox.innerHTML = `<div class="muted" style="padding:6px 4px;font-size:12px;">${escapeHtml(t('emptyPlaylistTracks'))}</div>`;
      } else {
        validIds.forEach((tid, idx) => {
          const tr = library.find((x) => x.id === tid);
          if (!tr) return;
          const row = document.createElement('div');
          row.className = 'pl-track-row';
          row.innerHTML = `
            <span class="pl-track-name" data-playpl-at="${p.id}:${idx}">${idx + 1}. ${escapeHtml(tr.name)}</span>
            <span class="track-actions">
              <button class="icon-btn" type="button" data-plmove="${p.id}:${idx}:-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
              <button class="icon-btn" type="button" data-plmove="${p.id}:${idx}:1" ${idx === validIds.length - 1 ? 'disabled' : ''}>↓</button>
              <button class="icon-btn" type="button" data-plrem="${p.id}:${idx}">✕</button>
            </span>
          `;
          tracksBox.appendChild(row);
        });
      }
      card.appendChild(tracksBox);
    }
    plEl.appendChild(card);
  }
}

searchInput.addEventListener('input', renderLibrary);
sortSelect.addEventListener('change', renderLibrary);

// ========== Event Delegation ==========
document.body.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-play], [data-note], [data-rename], [data-export], [data-del], [data-playpl], [data-exportpl], [data-editpl], [data-delpl], [data-togglepl], [data-playpl-at], [data-plmove], [data-plrem]');
  if (!btn) return;
  const d = btn.dataset;

  if (d.play) {
    await playLibraryTrack(d.play);
  } else if (d.note) {
    const tr = library.find((x) => x.id === d.note);
    if (!tr) return;
    const updated = await openNotesModal(tr);
    if (updated !== null) {
      tr.note = updated;
      await dbUpdateMeta(tr.id, { note: updated });
      renderLibrary();
    }
  } else if (d.rename) {
    const tr = library.find((x) => x.id === d.rename);
    if (!tr) return;
    const nextName = await openPromptModal({ title: t('renameTrack'), value: tr.name });
    if (nextName) {
      tr.name = nextName;
      await dbUpdateMeta(tr.id, { name: nextName });
      renderLibrary();
      renderPlaylists();
      updateNowPlayingUI();
    }
  } else if (d.export) {
    await exportTrack(d.export);
  } else if (d.del) {
    const tr = library.find((x) => x.id === d.del);
    if (!tr) return;
    const ok = await openConfirmModal({ title: t('deleteTrackTitle'), message: t('deleteTrackMsg', tr.name) });
    if (!ok) return;
    library = library.filter((x) => x.id !== tr.id);
    playlists.forEach((p) => { p.trackIds = p.trackIds.filter((id) => id !== tr.id); });
    await dbDel(tr.id);
    savePlaylists();
    if (current.queue[current.index] === tr.id) stopPlayback();
    renderLibrary();
    renderPlaylists();
  } else if (d.togglepl) {
    if (expandedPlaylists.has(d.togglepl)) expandedPlaylists.delete(d.togglepl);
    else expandedPlaylists.add(d.togglepl);
    renderPlaylists();
  } else if (d.playpl) {
    await playPlaylist(d.playpl, 0);
  } else if (d.playplAt) {
    const [pid, idxStr] = d.playplAt.split(':');
    await playPlaylist(pid, parseInt(idxStr, 10) || 0);
  } else if (d.exportpl) {
    const pl = playlists.find((p) => p.id === d.exportpl);
    if (pl) await exportIdsAsZip(pl.trackIds, `${sanitizeFilename(pl.name)}.zip`);
  } else if (d.editpl) {
    const pl = playlists.find((p) => p.id === d.editpl);
    if (!pl) return;
    const name = await openPromptModal({ title: t('renamePlaylistTitle'), value: pl.name, placeholder: t('playlistNamePlaceholder') });
    if (name) {
      pl.name = name;
      savePlaylists();
      renderPlaylists();
    }
  } else if (d.delpl) {
    const pl = playlists.find((p) => p.id === d.delpl);
    if (!pl) return;
    const ok = await openConfirmModal({ title: t('deletePlaylistTitle'), message: t('deletePlaylistMsg', pl.name) });
    if (!ok) return;
    playlists = playlists.filter((p) => p.id !== pl.id);
    expandedPlaylists.delete(pl.id);
    savePlaylists();
    renderPlaylists();
  } else if (d.plmove) {
    const [pid, idxStr, dirStr] = d.plmove.split(':');
    const pl = playlists.find((p) => p.id === pid);
    const idx = parseInt(idxStr, 10);
    const dir = parseInt(dirStr, 10);
    const target = idx + dir;
    if (pl && target >= 0 && target < pl.trackIds.length) {
      [pl.trackIds[idx], pl.trackIds[target]] = [pl.trackIds[target], pl.trackIds[idx]];
      savePlaylists();
      renderPlaylists();
    }
  } else if (d.plrem) {
    const [pid, idxStr] = d.plrem.split(':');
    const pl = playlists.find((p) => p.id === pid);
    const idx = parseInt(idxStr, 10);
    if (pl) {
      pl.trackIds.splice(idx, 1);
      savePlaylists();
      renderPlaylists();
    }
  }
});

document.body.addEventListener('change', (e) => {
  const select = e.target;
  if (select.dataset.addpl && select.value) {
    const pl = playlists.find((p) => p.id === select.value);
    if (pl && !pl.trackIds.includes(select.dataset.addpl)) {
      pl.trackIds.push(select.dataset.addpl);
      savePlaylists();
      renderPlaylists();
      showToast(t('addedToPlaylist', pl.name), 'success');
    }
    select.value = '';
  }
});

document.getElementById('newPlaylist').onclick = async () => {
  const name = await openPromptModal({ title: t('createPlaylistTitle'), placeholder: t('playlistNamePlaceholder') });
  if (name) {
    const id = crypto.randomUUID();
    playlists.push({ id, name, trackIds: [] });
    expandedPlaylists.add(id);
    savePlaylists();
    renderPlaylists();
  }
};

// ========== Playback, Queue, & MediaSession ==========
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function playLibraryTrack(id) {
  const visibleIds = getFilteredLibrary().map((x) => x.id);
  const startList = visibleIds.includes(id) ? visibleIds : library.map((x) => x.id);
  let queue = startList;
  if (shuffle) {
    queue = [id, ...shuffleArray(startList.filter((x) => x !== id))];
  }
  current = {
    queue,
    index: queue.indexOf(id),
    sourceLabel: t('library')
  };
  await loadAndPlay();
}

async function playPlaylist(pid, startIdx = 0) {
  const pl = playlists.find((p) => p.id === pid);
  if (!pl || !pl.trackIds.length) {
    showToast(t('emptyPlaylistTracks'), 'error');
    return;
  }
  let queue = [...pl.trackIds];
  let index = Math.min(Math.max(0, startIdx), queue.length - 1);
  if (shuffle) {
    const chosen = queue[index];
    queue = [chosen, ...shuffleArray(queue.filter((_, i) => i !== index))];
    index = 0;
  }
  current = { queue, index, sourceLabel: pl.name };
  await loadAndPlay();
}

function updateNowPlayingUI() {
  const id = current.queue[current.index];
  const rec = library.find((x) => x.id === id);
  const nowEl = document.getElementById('now');
  const nowSubEl = document.getElementById('nowSub');
  if (!rec) {
    nowEl.textContent = t('nothingPlaying');
    nowSubEl.textContent = '';
    return;
  }
  nowEl.textContent = rec.name;
  nowSubEl.textContent = current.sourceLabel ? `${current.sourceLabel} · ${current.index + 1}/${current.queue.length}` : '';

  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: rec.name,
      artist: 'Voice-Note',
      album: current.sourceLabel || 'Library'
    });
  }
}

async function loadAndPlay() {
  if (current.index < 0 || current.index >= current.queue.length) {
    stopPlayback();
    return;
  }
  const id = current.queue[current.index];
  const rec = await dbGet(id);
  if (!rec?.blob) {
    await nextTrack();
    return;
  }

  if (audio.dataset.url) URL.revokeObjectURL(audio.dataset.url);
  const url = URL.createObjectURL(rec.blob);
  audio.dataset.url = url;
  audio.src = url;
  audio.playbackRate = SPEEDS[speedIdx];
  audio.volume = muted ? 0 : volume;

  updateNowPlayingUI();
  renderLibrary();
  await audio.play().catch(() => {});
  startLimitTimer();
}

function stopPlayback() {
  audio.pause();
  audio.currentTime = 0;
  current.index = -1;
  document.getElementById('playPause').textContent = '▶';
  document.getElementById('seek').value = 0;
  document.getElementById('timeCur').textContent = '0:00';
  document.getElementById('timeDur').textContent = '0:00';
  updateNowPlayingUI();
  renderLibrary();
  stopLimitTimer();
}

async function nextTrack() {
  if (!current.queue.length) return;
  if (repeat === 'one') {
    audio.currentTime = 0;
    await audio.play().catch(() => {});
    return;
  }
  if (current.index + 1 < current.queue.length) {
    current.index++;
    await loadAndPlay();
  } else if (repeat === 'all') {
    current.index = 0;
    await loadAndPlay();
  } else {
    stopPlayback();
  }
}

async function prevTrack() {
  if (!current.queue.length) return;
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  if (current.index > 0) {
    current.index--;
    await loadAndPlay();
  } else {
    audio.currentTime = 0;
  }
}

// ========== Player Controls ==========
const playPauseBtn = document.getElementById('playPause');
const seekSlider = document.getElementById('seek');
const speedBtn = document.getElementById('speedBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const limitSelect = document.getElementById('limitSelect');
const sleepBadge = document.getElementById('sleepBadge');

playPauseBtn.onclick = () => {
  if (!audio.src) {
    if (library.length) playLibraryTrack(getFilteredLibrary()[0]?.id || library[0].id);
    return;
  }
  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
};

document.getElementById('next').onclick = nextTrack;
document.getElementById('prev').onclick = prevTrack;
document.getElementById('rew15').onclick = () => {
  if (audio.src) audio.currentTime = Math.max(0, audio.currentTime - 15);
};
document.getElementById('fwd15').onclick = () => {
  if (audio.src && audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 15);
};

audio.onplay = () => { playPauseBtn.textContent = '⏸'; };
audio.onpause = () => { playPauseBtn.textContent = '▶'; };
audio.onended = nextTrack;

audio.onloadedmetadata = async () => {
  const id = current.queue[current.index];
  const item = library.find((x) => x.id === id);
  if (item && !item.duration && Number.isFinite(audio.duration)) {
    item.duration = audio.duration;
    await dbUpdateMeta(id, { duration: audio.duration });
    renderLibrary();
  }
  document.getElementById('timeDur').textContent = fmtTime(audio.duration);
};

audio.ontimeupdate = () => {
  if (audio.duration) {
    seekSlider.value = (audio.currentTime / audio.duration) * 1000;
  }
  document.getElementById('timeCur').textContent = fmtTime(audio.currentTime);
  if (audio.duration) {
    document.getElementById('timeDur').textContent = fmtTime(audio.duration);
  }
};

seekSlider.oninput = () => {
  if (audio.duration) audio.currentTime = (seekSlider.value / 1000) * audio.duration;
};

function applySpeedUI() {
  const spd = SPEEDS[speedIdx];
  audio.playbackRate = spd;
  speedBtn.textContent = `${spd}x`;
}

speedBtn.onclick = () => {
  speedIdx = (speedIdx + 1) % SPEEDS.length;
  applySpeedUI();
  savePrefs();
};

function applyVolumeUI() {
  audio.volume = muted ? 0 : volume;
  volumeSlider.value = volume;
  muteBtn.textContent = muted || volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊';
}

volumeSlider.oninput = () => {
  volume = parseFloat(volumeSlider.value);
  muted = volume === 0;
  applyVolumeUI();
  savePrefs();
};

muteBtn.onclick = () => {
  muted = !muted;
  applyVolumeUI();
  savePrefs();
};

function applyShuffleRepeatUI() {
  shuffleBtn.classList.toggle('active', shuffle);
  repeatBtn.textContent = repeat === 'one' ? '🔂' : '🔁';
  repeatBtn.classList.toggle('active', repeat !== 'off');
}

shuffleBtn.onclick = () => {
  shuffle = !shuffle;
  applyShuffleRepeatUI();
  savePrefs();
};

const REPEAT_STATES = ['off', 'all', 'one'];
repeatBtn.onclick = () => {
  repeat = REPEAT_STATES[(REPEAT_STATES.indexOf(repeat) + 1) % 3];
  applyShuffleRepeatUI();
  savePrefs();
};

// ========== Sleep Timer ==========
function updateSleepBadge() {
  if (!limitMs || limitRemainingMs <= 0) {
    sleepBadge.classList.add('hidden');
    return;
  }
  sleepBadge.classList.remove('hidden');
  sleepBadge.textContent = `⏱ ${fmtTime(Math.ceil(limitRemainingMs / 1000))}`;
}

function stopLimitTimer() {
  if (limitTimer) clearInterval(limitTimer);
  limitTimer = null;
  updateSleepBadge();
}

function startLimitTimer() {
  stopLimitTimer();
  if (!limitMs) return;
  if (limitRemainingMs <= 0) limitRemainingMs = limitMs;
  updateSleepBadge();
  limitTimer = setInterval(() => {
    if (audio.paused) return;
    limitRemainingMs -= 1000;
    updateSleepBadge();
    if (limitRemainingMs <= 0) {
      stopPlayback();
      limitMs = 0;
      limitRemainingMs = 0;
      limitSelect.value = '0';
      updateSleepBadge();
      showToast(t('sleepDone'), 'info');
    }
  }, 1000);
}

limitSelect.onchange = () => {
  limitMs = parseInt(limitSelect.value, 10) * 60 * 1000;
  limitRemainingMs = limitMs;
  if (limitMs && !audio.paused) startLimitTimer();
  else {
    stopLimitTimer();
    updateSleepBadge();
  }
};

// ========== Keyboard Shortcuts & MediaSession ==========
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.code === 'Space') {
    e.preventDefault();
    playPauseBtn.click();
  } else if (e.code === 'ArrowLeft') {
    if (audio.src) audio.currentTime = Math.max(0, audio.currentTime - 5);
  } else if (e.code === 'ArrowRight') {
    if (audio.src && audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);
  } else if (e.key === 'm' || e.key === 'M') {
    muteBtn.click();
  }
});

if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => audio.play().catch(() => {}));
  navigator.mediaSession.setActionHandler('pause', () => audio.pause());
  navigator.mediaSession.setActionHandler('previoustrack', prevTrack);
  navigator.mediaSession.setActionHandler('nexttrack', nextTrack);
  navigator.mediaSession.setActionHandler('seekbackward', () => {
    if (audio.src) audio.currentTime = Math.max(0, audio.currentTime - 15);
  });
  navigator.mediaSession.setActionHandler('seekforward', () => {
    if (audio.src && audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 15);
  });
  navigator.mediaSession.setActionHandler('seekto', (details) => {
    if (audio.src && typeof details.seekTime === 'number') audio.currentTime = details.seekTime;
  });
}

// ========== PWA Install & Service Worker ==========
let deferredPrompt = null;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove('hidden');
});
installBtn.onclick = async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add('hidden');
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

document.getElementById('langBtn').onclick = () => {
  lang = lang === 'en' ? 'pt' : 'en';
  savePrefs();
  applyTranslations();
  updateNowPlayingUI();
};

// ========== Boot ==========
(async function init() {
  loadPrefs();
  applySpeedUI();
  applyVolumeUI();
  applyShuffleRepeatUI();

  try {
    playlists = JSON.parse(localStorage.getItem('vplayer_playlists') || '[]');
  } catch {
    playlists = [];
  }

  const recs = await dbGetAll();
  library = recs.map((r) => ({
    id: r.id,
    name: r.name,
    duration: r.duration || 0,
    createdAt: r.createdAt || 0,
    mimeType: r.mimeType || '',
    note: r.note || '',
    transcript: r.transcript || ''
  }));

  applyTranslations();
})();
