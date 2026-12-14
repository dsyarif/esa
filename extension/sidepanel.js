(() => {
  const MAX_BYTES = 500 * 1024;
  const MENIT_PER_POIN = 60;
  const ALLOWED_EXTS = new Set(['jpg', 'jpeg', 'png', 'webp', 'pdf']);
  const DB_NAME = 'esaPamomongDB';
  const STORE_NAME = 'handles';
  const FOLDER_KEY = 'buktiDir';
  const THEME_KEY = 'esaBridgeTheme';

  const MONTH_NAMES_ID = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const MONTH_SHORT_ID = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];

  const THEME_ICON_SUN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const THEME_ICON_MOON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const IMG_PLACEHOLDER_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';

  function pdfDocIconSvg(w = 24, h = 22) {
    return `<svg width="${w}" height="${h}" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M6 2h16l7 7v20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.4"/><path d="M22 2v6a1 1 0 0 0 1 1h6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2" stroke-linejoin="round"/><line x1="8" y1="24" x2="22" y2="24" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round"/><line x1="8" y1="27.5" x2="18" y2="27.5" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round"/><rect x="2" y="10.5" width="23.5" height="10" rx="2.5" fill="#dc2626"/><text x="13.75" y="17.8" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="6.8" font-weight="800" letter-spacing="0.4">PDF</text></svg>`;
  }

  const els = {
    btnRefreshTab: document.getElementById('btnRefreshTab'),
    btnFolderSettings: document.getElementById('btnFolderSettings'),
    hdrFolderDot: document.getElementById('hdrFolderDot'),
    btnThemeToggle: document.getElementById('btnThemeToggle'),
    connBadge: document.getElementById('connBadge'),
    connMessage: document.getElementById('connMessage'),
    modalAlert: document.getElementById('modalAlert'),
    folderBanner: document.getElementById('folderBanner'),
    btnQuickConnect: document.getElementById('btnQuickConnect'),
    btnBannerSettings: document.getElementById('btnBannerSettings'),
    folderActiveBar: document.getElementById('folderActiveBar'),
    btnOpenFolderBar: document.getElementById('btnOpenFolderBar'),
    activeFolderLabel: document.getElementById('activeFolderLabel'),
    btnQuickMonth: document.getElementById('btnQuickMonth'),
    quickMonthLabel: document.getElementById('quickMonthLabel'),
    btnQuickRefresh: document.getElementById('btnQuickRefresh'),
    quickMonthPicker: document.getElementById('quickMonthPicker'),
    quickMonthGrid: document.getElementById('quickMonthGrid'),
    progressStrip: document.getElementById('progressStrip'),
    totalPointsText: document.getElementById('totalPointsText'),
    fileCountBadge: document.getElementById('fileCountBadge'),
    doneCountText: document.getElementById('doneCountText'),
    syncProgressFill: document.getElementById('syncProgressFill'),
    defaultsSummary: document.getElementById('defaultsSummary'),
    btnToggleDefaults: document.getElementById('btnToggleDefaults'),
    defaultsBody: document.getElementById('defaultsBody'),
    defaultRhk: document.getElementById('defaultRhk'),
    defaultAktivitas: document.getElementById('defaultAktivitas'),
    defaultLokasi: document.getElementById('defaultLokasi'),
    defaultPj: document.getElementById('defaultPj'),
    searchInput: document.getElementById('searchInput'),
    btnClearSearch: document.getElementById('btnClearSearch'),
    dayFilterSelect: document.getElementById('dayFilterSelect'),
    emptyState: document.getElementById('emptyState'),
    loadingState: document.getElementById('loadingState'),
    entryList: document.getElementById('entryList'),
    folderModal: document.getElementById('folderModal'),
    btnCloseFolderModal: document.getElementById('btnCloseFolderModal'),
    btnDoneFolderModal: document.getElementById('btnDoneFolderModal'),
    folderStatusBox: document.getElementById('folderStatusBox'),
    btnChooseFolder: document.getElementById('btnChooseFolder'),
    btnPickNewFolder: document.getElementById('btnPickNewFolder'),
    btnRefreshFolder: document.getElementById('btnRefreshFolder'),
    btnClearFolder: document.getElementById('btnClearFolder'),
    folderInput: document.getElementById('folderInput'),
    folderModeSection: document.getElementById('folderModeSection'),
    folderModeBadge: document.getElementById('folderModeBadge'),
    modalMonthWrap: document.getElementById('modalMonthWrap'),
    modalMonthGrid: document.getElementById('modalMonthGrid'),
    monthYearInput: document.getElementById('monthYearInput'),
    previewModal: document.getElementById('previewModal'),
    previewTitle: document.getElementById('previewTitle'),
    btnClosePreview: document.getElementById('btnClosePreview'),
    previewImg: document.getElementById('previewImg'),
    previewPdfWrap: document.getElementById('previewPdfWrap'),
    previewPdf: document.getElementById('previewPdf'),
    previewCaption: document.getElementById('previewCaption'),
    previewOpenTab: document.getElementById('previewOpenTab')
  };

  let entries = [];
  let entryThumbUrls = [];
  let previewTempUrl = null;
  let activeTabId = null;
  let activeDirHandle = null;
  let pendingDirHandle = null;
  let folderMode = 'flat'; // 'yearly' | 'flat'
  let subdirMap = new Map(); // monthNum (1..12) -> { name, handle }
  let fallbackMonthFiles = new Map(); // monthNum -> File[]
  let activeYear = new Date().getFullYear();
  let activeMonth = new Date().getMonth() + 1;
  let quickFilter = 'all'; // 'all' | 'todo' | 'pdf'
  let searchQuery = '';
  let quickMonthOpen = false;
  let monthYearManuallyEdited = false;

  let modalState = {
    found: false,
    visible: false,
    existingRows: []
  };

  // --- Tema Terang / Gelap ---
  function getCurrentTheme() {
    return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme, persist = true) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    if (els.btnThemeToggle) {
      els.btnThemeToggle.innerHTML = next === 'light' ? THEME_ICON_MOON : THEME_ICON_SUN;
      els.btnThemeToggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
      els.btnThemeToggle.title = next === 'light' ? 'Beralih ke tema Gelap' : 'Beralih ke tema Terang';
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, next); } catch (_e) {}
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ [THEME_KEY]: next }).catch(() => {});
      }
    }
  }

  async function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_e) {}
    if (!saved && typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      try {
        const res = await chrome.storage.local.get(THEME_KEY);
        if (res && res[THEME_KEY]) saved = res[THEME_KEY];
      } catch (_e) {}
    }
    applyTheme(saved || 'dark', false);
  }

  // --- IndexedDB untuk DirectoryHandle ---
  function idbOpen() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbSet(key, val) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGet(key) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDel(key) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  // --- Helper Tanggal, Bulan, Durasi & Nama File ---
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function getCurrentMonthYear() {
    const now = new Date();
    return `${pad2(now.getMonth() + 1)}-${now.getFullYear()}`;
  }

  function canonicalMonthFolderName(m) {
    return `${m}. ${MONTH_NAMES_ID[m - 1]}`;
  }

  function parseMonthFolderName(name) {
    const m = String(name || '').trim().match(/^(\d{1,2})\s*[.\-_)]\s*(.+)$/);
    if (!m) return null;
    const num = parseInt(m[1], 10);
    if (num < 1 || num > 12) return null;
    const label = m[2].trim().toLowerCase();
    const expectedFull = MONTH_NAMES_ID[num - 1].toLowerCase();
    const expectedShort = MONTH_SHORT_ID[num - 1].toLowerCase();
    if (label === expectedFull || label.startsWith(expectedShort)) {
      return num;
    }
    return null;
  }

  function extractYearFromFolderName(name) {
    const m = String(name || '').match(/(20\d{2})/);
    return m ? parseInt(m[1], 10) : null;
  }

  function minutesOf(hhmm) {
    if (!hhmm || !/^\d{1,2}:\d{2}$/.test(hhmm)) return null;
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  }

  function durationMinutes(start, end) {
    const s = minutesOf(start);
    const e = minutesOf(end);
    if (s === null || e === null || e <= s) return null;
    return e - s;
  }

  function fmtPoint(mins) {
    if (!mins) return '0';
    return (mins / MENIT_PER_POIN).toLocaleString('id-ID', { maximumFractionDigits: 2 });
  }

  function parseFilename(name) {
    const rNewDot = /^(\d+)\.(\d+)\s*·\s*(\d{2}\.\d{2}|--\.--)-(\d{2}\.\d{2}|--\.--)\s*·\s*(.+)\.([^.]+)$/;
    const rNewDash = /^(\d+)\.(\d+)\s*-\s*(\d{2}\.\d{2}|--\.--)-(\d{2}\.\d{2}|--\.--)\s*-\s*(.+)\.([^.]+)$/;
    const rOld = /^(\d+)\.(\d+)\s*-\s*(.+)\.([^.]+)$/;
    let m = name.match(rNewDot) || name.match(rNewDash);
    if (m) {
      return {
        day: parseInt(m[1], 10),
        seq: parseInt(m[2], 10),
        start: m[3] === '--.--' ? '' : m[3].replace('.', ':'),
        end: m[4] === '--.--' ? '' : m[4].replace('.', ':'),
        title: m[5].trim(),
        ext: m[6].toLowerCase()
      };
    }
    m = name.match(rOld);
    if (m) {
      return {
        day: parseInt(m[1], 10),
        seq: parseInt(m[2], 10),
        start: '',
        end: '',
        title: m[3].trim(),
        ext: m[4].toLowerCase()
      };
    }
    const dot = name.lastIndexOf('.');
    return {
      day: null,
      seq: 0,
      start: '',
      end: '',
      title: dot > -1 ? name.slice(0, dot).trim() : name,
      ext: dot > -1 ? name.slice(dot + 1).toLowerCase() : ''
    };
  }

  function formatSizeKB(bytes) {
    return `${Math.round(bytes / 1024)} KB`;
  }

  function buildFullDate(day) {
    const raw = (els.monthYearInput.value || '').trim();
    const my = /^\d{2}-\d{4}$/.test(raw) ? raw : getCurrentMonthYear();
    const dd = day ? String(day).padStart(2, '0') : '01';
    return `${dd}-${my}`;
  }

  // --- Alert & Status ---
  function showModalAlert(message, type = 'warn') {
    els.modalAlert.textContent = message;
    els.modalAlert.className = `alert alert-${type}`;
  }

  function clearModalAlert() {
    els.modalAlert.textContent = '';
    els.modalAlert.className = 'alert hidden';
  }

  function setConnectionStatus(badgeText, badgeKind, message) {
    els.connBadge.textContent = badgeText;
    els.connBadge.className = `badge badge-${badgeKind}`;
    els.connMessage.textContent = message;
  }

  // --- Thumbnails & Modal Preview ---
  function revokeEntryThumbs() {
    entryThumbUrls.forEach((u) => URL.revokeObjectURL(u));
    entryThumbUrls = [];
  }

  function closePreviewModal() {
    els.previewModal.classList.add('hidden');
    els.previewModal.setAttribute('aria-hidden', 'true');
    els.previewImg.classList.add('hidden');
    els.previewImg.removeAttribute('src');
    els.previewPdfWrap.classList.add('hidden');
    els.previewPdf.removeAttribute('src');
    els.previewOpenTab.classList.add('hidden');
    els.previewOpenTab.removeAttribute('href');
    if (previewTempUrl) {
      URL.revokeObjectURL(previewTempUrl);
      previewTempUrl = null;
    }
  }

  async function openEntryPreview(entry) {
    if (!entry || !entry.file) return;
    if (previewTempUrl) {
      URL.revokeObjectURL(previewTempUrl);
      previewTempUrl = null;
    }

    const isPdf = entry.ext === 'pdf';
    const seqTxt = entry.day !== null ? `${entry.day}.${entry.seq}` : 'Berkas';
    const jamTxt = entry.start && entry.end ? ` · ${entry.start}-${entry.end}` : '';
    els.previewTitle.textContent = `${seqTxt}${jamTxt}`;
    els.previewCaption.textContent = `${entry.resumeText || entry.file.name} (${formatSizeKB(entry.file.size)})`;

    if (isPdf) {
      const pdfBlob = entry.file.type === 'application/pdf'
        ? entry.file
        : new Blob([await entry.file.arrayBuffer()], { type: 'application/pdf' });
      previewTempUrl = URL.createObjectURL(pdfBlob);
      els.previewImg.classList.add('hidden');
      els.previewImg.removeAttribute('src');
      els.previewPdfWrap.classList.remove('hidden');
      els.previewPdf.src = `${previewTempUrl}#view=FitH`;
      els.previewOpenTab.href = previewTempUrl;
      els.previewOpenTab.classList.remove('hidden');
    } else {
      previewTempUrl = URL.createObjectURL(entry.file);
      els.previewPdfWrap.classList.add('hidden');
      els.previewPdf.removeAttribute('src');
      els.previewOpenTab.classList.add('hidden');
      els.previewImg.src = previewTempUrl;
      els.previewImg.classList.remove('hidden');
    }

    els.previewModal.classList.remove('hidden');
    els.previewModal.setAttribute('aria-hidden', 'false');
    els.btnClosePreview.focus();
  }

  // --- Modal Pengaturan Folder ---
  function openFolderModal() {
    updateFolderUI();
    els.folderModal.classList.remove('hidden');
    els.folderModal.setAttribute('aria-hidden', 'false');
    els.btnCloseFolderModal.focus();
  }

  function closeFolderModal() {
    els.folderModal.classList.add('hidden');
    els.folderModal.setAttribute('aria-hidden', 'true');
  }

  function renderMonthPickers() {
    const isYearly = folderMode === 'yearly';
    const buildButtons = (container) => {
      if (!container) return;
      container.innerHTML = MONTH_SHORT_ID.map((shortName, idx) => {
        const m = idx + 1;
        const isAct = m === activeMonth;
        const hasDir = isYearly && (subdirMap.has(m) || fallbackMonthFiles.has(m));
        const cls = ['month-pill', isAct ? 'active' : '', hasDir ? 'has-dir' : ''].filter(Boolean).join(' ');
        return `<button type="button" class="${cls}" data-month="${m}" role="tab" aria-selected="${isAct ? 'true' : 'false'}" title="${canonicalMonthFolderName(m)}"><span>${m}. ${shortName}</span><span class="mp-dot" aria-hidden="true"></span></button>`;
      }).join('');
    };

    buildButtons(els.quickMonthGrid);
    buildButtons(els.modalMonthGrid);
    if (els.quickMonthLabel) {
      els.quickMonthLabel.textContent = `${activeMonth}. ${MONTH_SHORT_ID[activeMonth - 1]}`;
    }
  }

  function setQuickMonthOpen(open) {
    quickMonthOpen = !!open;
    els.quickMonthPicker.classList.toggle('hidden', !quickMonthOpen);
    els.btnQuickMonth.classList.toggle('open', quickMonthOpen);
    els.btnQuickMonth.setAttribute('aria-expanded', quickMonthOpen ? 'true' : 'false');
    if (quickMonthOpen) renderMonthPickers();
  }

  function updateFolderUI() {
    const hasActive = !!activeDirHandle;
    const hasPending = !!pendingDirHandle;
    const hasFallback = !hasActive && !hasPending && (entries.length > 0 || fallbackMonthFiles.size > 0);
    const isYearly = folderMode === 'yearly';

    els.hdrFolderDot.className = 'status-dot' + ((hasActive || hasFallback) ? ' is-set' : (hasPending ? ' is-pending' : ''));

    if (hasActive || hasFallback) {
      const folderName = hasActive ? activeDirHandle.name : 'Folder Lokal';
      const subText = isYearly ? canonicalMonthFolderName(activeMonth) : '';
      const displayLabel = isYearly ? `${folderName} › ${subText}` : folderName;

      els.folderBanner.classList.add('hidden');
      els.folderActiveBar.classList.remove('hidden');
      els.activeFolderLabel.textContent = displayLabel;
      els.btnQuickMonth.classList.toggle('hidden', !isYearly);
      els.btnQuickRefresh.classList.toggle('hidden', !hasActive);
      if (!isYearly) setQuickMonthOpen(false);

      els.folderStatusBox.textContent = `Folder aktif: ${displayLabel}`;
      els.folderStatusBox.className = 'folder-label set';
      els.btnChooseFolder.textContent = 'Ganti Folder';
      els.btnPickNewFolder.classList.add('hidden');
      els.btnRefreshFolder.classList.toggle('hidden', !hasActive);
      els.btnClearFolder.classList.remove('hidden');

      els.folderModeSection.classList.remove('hidden');
      els.folderModeBadge.textContent = isYearly ? 'Folder Induk (Per Bulan)' : 'Folder Langsung';
      els.folderModeBadge.className = isYearly ? 'badge badge-good' : 'badge badge-neutral';
      els.modalMonthWrap.classList.toggle('hidden', !isYearly);
      if (isYearly) renderMonthPickers();
    } else if (hasPending) {
      els.folderBanner.classList.remove('hidden');
      els.btnQuickConnect.textContent = `Aktifkan: ${pendingDirHandle.name}`;
      els.folderActiveBar.classList.add('hidden');
      setQuickMonthOpen(false);

      els.folderStatusBox.textContent = `${pendingDirHandle.name} (perlu konfirmasi izin sesi ini)`;
      els.folderStatusBox.className = 'folder-label pending';
      els.btnChooseFolder.textContent = 'Aktifkan Folder';
      els.btnPickNewFolder.classList.remove('hidden');
      els.btnRefreshFolder.classList.add('hidden');
      els.btnClearFolder.classList.remove('hidden');
      els.folderModeSection.classList.add('hidden');
    } else {
      els.folderBanner.classList.remove('hidden');
      els.btnQuickConnect.textContent = 'Pilih Folder Bukti';
      els.folderActiveBar.classList.add('hidden');
      setQuickMonthOpen(false);

      els.folderStatusBox.textContent = 'Belum ada folder dipilih';
      els.folderStatusBox.className = 'folder-label';
      els.btnChooseFolder.textContent = 'Pilih Folder Bukti';
      els.btnPickNewFolder.classList.add('hidden');
      els.btnRefreshFolder.classList.add('hidden');
      els.btnClearFolder.classList.add('hidden');
      els.folderModeSection.classList.add('hidden');
    }
  }

  function updateDefaultsSummary() {
    const parts = [];
    const lok = (els.defaultLokasi.value || '').trim();
    const pj = (els.defaultPj.value || '').trim();
    if (els.defaultRhk.value) parts.push('SKP aktif');
    if (els.defaultAktivitas.value) parts.push('Kegiatan aktif');
    if (lok) parts.push(lok);
    if (pj) parts.push(`PJ: ${pj}`);
    els.defaultsSummary.textContent = parts.length ? parts.join(' · ') : 'Belum diatur';
  }

  // --- Membaca & Mengelola Berkas Folder (Yearly & Flat) ---
  function populateSelect(selectEl, options, previousVal) {
    selectEl.innerHTML = '<option value="">Ikuti pilihan di modal</option>';
    options.forEach((opt) => {
      const o = document.createElement('option');
      o.value = opt.value;
      o.textContent = opt.text;
      selectEl.appendChild(o);
    });
    if (previousVal && options.some((o) => o.value === previousVal)) {
      selectEl.value = previousVal;
    }
  }

  function updateDayFilterOptions() {
    const prev = els.dayFilterSelect.value;
    const days = Array.from(
      new Set(entries.map((e) => e.day).filter((d) => d !== null))
    ).sort((a, b) => a - b);

    els.dayFilterSelect.innerHTML = '<option value="all">Semua tgl</option>';
    days.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = String(d);
      opt.textContent = `Tgl ${String(d).padStart(2, '0')}`;
      els.dayFilterSelect.appendChild(opt);
    });

    if (prev && (prev === 'all' || days.includes(Number(prev)))) {
      els.dayFilterSelect.value = prev;
    }
  }

  function applyFileList(fileObjects) {
    revokeEntryThumbs();
    const parsed = [];
    fileObjects.forEach((file, idx) => {
      if (file.name.startsWith('.')) return;
      const info = parseFilename(file.name);
      if (!ALLOWED_EXTS.has(info.ext)) return;

      const thumbUrl = info.ext === 'pdf' ? null : URL.createObjectURL(file);
      if (thumbUrl) entryThumbUrls.push(thumbUrl);

      parsed.push({
        id: `${Date.now()}-${idx}`,
        file,
        thumbUrl,
        day: info.day,
        seq: info.seq,
        start: info.start,
        end: info.end,
        mins: durationMinutes(info.start, info.end) || 0,
        resumeText: info.title,
        ext: info.ext,
        filledInSession: false
      });
    });

    parsed.sort((a, b) => {
      const dayDiff = (a.day ?? 99) - (b.day ?? 99);
      if (dayDiff !== 0) return dayDiff;
      return a.seq - b.seq;
    });

    entries = parsed;
    updateDayFilterOptions();
    updateFolderUI();
    renderEntries();
  }

  async function readFilesFromDirectory(dirHandle) {
    const files = [];
    for await (const [name, entryHandle] of dirHandle.entries()) {
      if (!entryHandle || entryHandle.kind !== 'file' || name.startsWith('.')) continue;
      const info = parseFilename(name);
      if (!ALLOWED_EXTS.has(info.ext)) continue;
      files.push(await entryHandle.getFile());
    }
    return files;
  }

  async function loadFilesFromDirHandle(handle, opts = {}) {
    els.loadingState.classList.remove('hidden');
    els.emptyState.classList.add('hidden');
    try {
      const detectedSubdirs = new Map();
      for await (const [name, entryHandle] of handle.entries()) {
        if (!entryHandle || entryHandle.kind !== 'directory') continue;
        const mNum = parseMonthFolderName(name);
        if (mNum) detectedSubdirs.set(mNum, { name, handle: entryHandle });
      }

      subdirMap = detectedSubdirs;
      fallbackMonthFiles = new Map();

      if (detectedSubdirs.size > 0) {
        folderMode = 'yearly';
        const folderYr = extractYearFromFolderName(handle.name);
        if (folderYr) activeYear = folderYr;

        if (!opts.keepMonth) {
          const curM = new Date().getMonth() + 1;
          if (detectedSubdirs.has(curM)) {
            activeMonth = curM;
          } else {
            const avail = Array.from(detectedSubdirs.keys()).sort((a, b) => b - a);
            activeMonth = avail[0] || curM;
          }
        }
        if (!monthYearManuallyEdited) {
          els.monthYearInput.value = `${pad2(activeMonth)}-${activeYear}`;
        }

        const sub = detectedSubdirs.get(activeMonth);
        const files = sub ? await readFilesFromDirectory(sub.handle) : [];
        applyFileList(files);
      } else {
        folderMode = 'flat';
        const files = await readFilesFromDirectory(handle);
        applyFileList(files);
      }
    } finally {
      els.loadingState.classList.add('hidden');
    }
  }

  async function switchActiveMonth(monthNum) {
    if (monthNum < 1 || monthNum > 12) return;
    activeMonth = monthNum;
    setQuickMonthOpen(false);
    els.dayFilterSelect.value = 'all';
    if (!monthYearManuallyEdited) {
      els.monthYearInput.value = `${pad2(activeMonth)}-${activeYear}`;
      saveDefaults();
    }

    if (activeDirHandle && folderMode === 'yearly') {
      els.loadingState.classList.remove('hidden');
      try {
        const sub = subdirMap.get(activeMonth);
        const files = sub ? await readFilesFromDirectory(sub.handle) : [];
        applyFileList(files);
      } finally {
        els.loadingState.classList.add('hidden');
      }
    } else if (fallbackMonthFiles.size > 0) {
      applyFileList(fallbackMonthFiles.get(activeMonth) || []);
    }
  }

  async function ensureDirReadPermission(handle) {
    let perm = await handle.queryPermission({ mode: 'read' });
    if (perm !== 'granted') {
      perm = await handle.requestPermission({ mode: 'read' });
    }
    if (perm !== 'granted') {
      throw new Error('Izin baca folder ditolak oleh pengguna.');
    }
  }

  async function handleChooseFolderClick(forcePicker = false) {
    clearModalAlert();

    if (!forcePicker && pendingDirHandle) {
      try {
        await ensureDirReadPermission(pendingDirHandle);
        activeDirHandle = pendingDirHandle;
        pendingDirHandle = null;
        await loadFilesFromDirHandle(activeDirHandle);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        pendingDirHandle = null;
        try { await idbDel(FOLDER_KEY); } catch (_e) {}
      }
    }

    if (typeof window.showDirectoryPicker === 'function') {
      try {
        const handle = await window.showDirectoryPicker({ mode: 'read' });
        await ensureDirReadPermission(handle);
        activeDirHandle = handle;
        pendingDirHandle = null;
        try {
          await idbSet(FOLDER_KEY, handle);
        } catch (err) {
          console.warn('Gagal menyimpan handle folder ke IndexedDB:', err);
        }
        await loadFilesFromDirHandle(handle);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        console.warn('showDirectoryPicker gagal, beralih ke pemilih folder cadangan:', err);
      }
    }

    els.folderInput.click();
  }

  async function handleRefreshFolderClick() {
    clearModalAlert();
    if (!activeDirHandle) return;
    try {
      await ensureDirReadPermission(activeDirHandle);
      await loadFilesFromDirHandle(activeDirHandle, { keepMonth: true });
    } catch (err) {
      showModalAlert(String(err && err.message ? err.message : err), 'warn');
    }
  }

  async function handleClearFolderClick() {
    clearModalAlert();
    activeDirHandle = null;
    pendingDirHandle = null;
    subdirMap = new Map();
    fallbackMonthFiles = new Map();
    folderMode = 'flat';
    revokeEntryThumbs();
    entries = [];
    els.folderInput.value = '';
    try {
      await idbDel(FOLDER_KEY);
    } catch (err) {
      console.warn('Gagal menghapus folder tersimpan:', err);
    }
    updateDayFilterOptions();
    updateFolderUI();
    renderEntries();
  }

  async function initSavedFolder() {
    if (!('indexedDB' in window) || typeof window.showDirectoryPicker !== 'function') {
      updateFolderUI();
      return;
    }
    try {
      const handle = await idbGet(FOLDER_KEY);
      if (handle) {
        const perm = await handle.queryPermission({ mode: 'read' });
        if (perm === 'granted') {
          activeDirHandle = handle;
          await loadFilesFromDirHandle(handle);
          return;
        }
        pendingDirHandle = handle;
      }
    } catch (err) {
      console.warn('Folder tersimpan tidak dapat dipulihkan:', err);
    }
    updateFolderUI();
  }

  // --- Integrasi Tab & Modal Pamomong ---
  async function getActiveTab() {
    if (typeof chrome === 'undefined' || !chrome.tabs) return null;
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs && tabs.length ? tabs[0] : null;
  }

  async function syncSelect2InPage(rhkVal, aktivitasVal) {
    if (!activeTabId || typeof chrome === 'undefined' || !chrome.scripting) return;
    try {
      await chrome.scripting.executeScript({
        target: { tabId: activeTabId },
        world: 'MAIN',
        func: (rhk, akt) => {
          const $ = window.jQuery || window.$;
          if (!$) return;
          if (rhk) {
            $('#rhk').val(rhk).trigger('change');
          }
          if (akt) {
            setTimeout(() => {
              $('#aktivitas').val(akt).trigger('change');
            }, 350);
          }
        },
        args: [rhkVal || '', aktivitasVal || '']
      });
    } catch (err) {
      console.warn('Sinkronisasi Select2 gagal:', err);
    }
  }

  async function inspectActiveTab() {
    clearModalAlert();
    const tab = await getActiveTab();
    if (!tab || !tab.id) {
      activeTabId = null;
      modalState = { found: false, visible: false, existingRows: [] };
      setConnectionStatus('Tidak ada tab', 'bad', 'Tab aktif tidak ditemukan.');
      renderEntries();
      return;
    }

    activeTabId = tab.id;
    const isPamomong = (tab.url || '').startsWith('https://kinerja.pekalongankota.go.id/');
    if (!isPamomong) {
      modalState = { found: false, visible: false, existingRows: [] };
      setConnectionStatus('Bukan Pamomong', 'warn', 'Buka kinerja.pekalongankota.go.id');
      renderEntries();
      return;
    }

    try {
      const response = await chrome.tabs.sendMessage(tab.id, { type: 'INSPECT_MODAL' });
      if (!response || !response.found) {
        modalState = { found: false, visible: false, existingRows: [] };
        setConnectionStatus('Belum di form', 'warn', 'Buka modal Form Resume Kegiatan.');
        renderEntries();
        return;
      }

      modalState = response;
      if (response.visible) {
        setConnectionStatus('Modal siap', 'good', 'Siap diisi ke form Pamomong.');
      } else {
        setConnectionStatus('Modal tertutup', 'warn', 'Buka modal form sebelum klik Isi.');
      }

      if (response.currentTanggal && /^\d{1,2}-\d{2}-\d{4}$/.test(response.currentTanggal)) {
        const parts = response.currentTanggal.split('-');
        if (!els.monthYearInput.value) {
          els.monthYearInput.value = `${parts[1]}-${parts[2]}`;
        }
      }

      const savedRhk = els.defaultRhk.value || response.selectedRhk;
      const savedAkt = els.defaultAktivitas.value || response.selectedAktivitas;
      populateSelect(els.defaultRhk, response.rhkOptions || [], savedRhk);
      populateSelect(els.defaultAktivitas, response.aktivitasOptions || [], savedAkt);
      updateDefaultsSummary();

      renderEntries();
    } catch (_err) {
      modalState = { found: false, visible: false, existingRows: [] };
      setConnectionStatus('Muat ulang', 'bad', 'Tekan F5 di tab Pamomong lalu Periksa.');
      renderEntries();
    }
  }

  async function compressImageToJpegLimit(file, maxBytes) {
    const imgUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Gagal membaca gambar untuk kompresi.'));
        image.src = imgUrl;
      });

      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      let quality = 0.86;
      let blob = null;

      for (let attempt = 0; attempt < 8; attempt++) {
        canvas.width = Math.max(1, Math.round(width));
        canvas.height = Math.max(1, Math.round(height));
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
        if (blob && blob.size <= maxBytes) break;
        if (quality > 0.5) {
          quality -= 0.12;
        } else {
          width *= 0.8;
          height *= 0.8;
        }
      }

      if (!blob) throw new Error('Kompresi gambar menghasilkan berkas kosong.');

      const baseName = file.name.replace(/\.[^.]+$/, '');
      return { name: `${baseName}.jpg`, type: 'image/jpeg', blob };
    } finally {
      URL.revokeObjectURL(imgUrl);
    }
  }

  async function prepareFilePayload(file, ext) {
    if (ext === 'pdf') {
      if (file.size > MAX_BYTES) {
        throw new Error(`Berkas PDF "${file.name}" berukuran ${formatSizeKB(file.size)} (melebihi batas 500 KB Pamomong).`);
      }
      const buffer = await file.arrayBuffer();
      return {
        name: file.name,
        type: 'application/pdf',
        bytes: Array.from(new Uint8Array(buffer))
      };
    }

    const needsConvert = ext === 'png' || ext === 'webp' || file.size > MAX_BYTES;
    let finalName = file.name;
    let finalType = file.type || 'image/jpeg';
    let targetBlob = file;

    if (needsConvert) {
      const compressed = await compressImageToJpegLimit(file, MAX_BYTES);
      finalName = compressed.name;
      finalType = compressed.type;
      targetBlob = compressed.blob;
    }

    if (targetBlob.size > MAX_BYTES) {
      throw new Error(`Gambar tetap ${formatSizeKB(targetBlob.size)} setelah kompresi (batas 500 KB).`);
    }

    const buffer = await targetBlob.arrayBuffer();
    return {
      name: finalName,
      type: finalType,
      bytes: Array.from(new Uint8Array(buffer))
    };
  }

  function isAlreadyInModalTable(entry) {
    if (!modalState.existingRows || !modalState.existingRows.length) return false;
    const normTitle = entry.resumeText.trim().toLowerCase();
    return modalState.existingRows.some((row) => {
      const sameTime = entry.start && entry.end && row.mulai === entry.start && row.selesai === entry.end;
      const sameResume = row.resume.toLowerCase() === normTitle;
      return sameTime || sameResume;
    });
  }

  async function handleFillEntry(entry, btnEl) {
    clearModalAlert();
    if (!activeTabId || !modalState.found) {
      await inspectActiveTab();
      if (!activeTabId || !modalState.found) {
        showModalAlert('Buka tab e-Kinerja Pamomong dan tampilkan modal Form Resume Kegiatan ASN terlebih dahulu.', 'bad');
        return;
      }
    }

    if (!entry.start || !entry.end) {
      showModalAlert(`Jam mulai/selesai pada "${entry.file.name}" kosong. Pastikan nama file ESA memuat jam (contoh: 12.1 - 08.00-09.30 - Judul.jpg).`, 'warn');
      return;
    }

    btnEl.disabled = true;
    const originalText = btnEl.textContent;
    btnEl.textContent = 'Mengisi...';

    try {
      const filePayload = await prepareFilePayload(entry.file, entry.ext);
      const rhkVal = els.defaultRhk.value;
      const aktVal = els.defaultAktivitas.value;

      const res = await chrome.tabs.sendMessage(activeTabId, {
        type: 'FILL_MODAL',
        payload: {
          tanggal: buildFullDate(entry.day),
          mulai: entry.start,
          selesai: entry.end,
          lokasi: els.defaultLokasi.value.trim(),
          penanggungjawab: els.defaultPj.value.trim(),
          rhk: rhkVal,
          aktivitas: aktVal,
          output: entry.resumeText.trim(),
          fileData: filePayload
        }
      });

      if (!res || !res.ok) {
        showModalAlert((res && res.error) || 'Gagal mengisi form modal.', 'bad');
        return;
      }

      if (rhkVal || aktVal) {
        await syncSelect2InPage(rhkVal, aktVal);
      }

      entry.filledInSession = true;
      showModalAlert(
        `Terisi (${entry.start}-${entry.end}, ${res.attachedName}). Periksa form lalu klik SIMPAN.`,
        'good'
      );
      renderEntries();
    } catch (err) {
      showModalAlert(String(err && err.message ? err.message : err), 'bad');
    } finally {
      btnEl.disabled = false;
      btnEl.textContent = originalText;
    }
  }

  // --- Render Daftar Bukti & Progres ---
  function renderEntries() {
    els.entryList.innerHTML = '';

    if (entries.length === 0) {
      els.emptyState.classList.remove('hidden');
      els.progressStrip.classList.add('hidden');
      els.emptyState.querySelector('p').textContent = (activeDirHandle && folderMode === 'yearly')
        ? `Belum ada berkas bukti pada bulan ${MONTH_NAMES_ID[activeMonth - 1]}.`
        : 'Pilih folder bukti ESA (induk tahunan atau folder bulanan) untuk memuat daftar kegiatan.';
      return;
    }

    const totalMinsAll = entries.reduce((sum, e) => sum + (e.mins || 0), 0);
    const syncedAll = entries.filter((e) => e.filledInSession || isAlreadyInModalTable(e)).length;
    const pct = entries.length > 0 ? Math.round((syncedAll / entries.length) * 100) : 0;

    els.progressStrip.classList.remove('hidden');
    els.totalPointsText.textContent = `${fmtPoint(totalMinsAll)} poin`;
    els.fileCountBadge.textContent = `${entries.length} berkas`;
    els.doneCountText.textContent = `${syncedAll}/${entries.length} di Pamomong`;
    els.syncProgressFill.style.width = `${pct}%`;

    const selectedDay = els.dayFilterSelect.value;
    const q = searchQuery.trim().toLowerCase();

    const visibleEntries = entries.filter((entry) => {
      if (selectedDay !== 'all' && String(entry.day) !== selectedDay) return false;
      const synced = entry.filledInSession || isAlreadyInModalTable(entry);
      if (quickFilter === 'todo' && synced) return false;
      if (quickFilter === 'pdf' && entry.ext !== 'pdf') return false;
      if (q) {
        const hay = `${entry.resumeText} ${entry.start}-${entry.end} ${entry.day}.${entry.seq} ${entry.file.name}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (visibleEntries.length === 0) {
      els.emptyState.classList.remove('hidden');
      els.emptyState.querySelector('p').textContent = 'Tidak ada bukti yang cocok dengan filter atau pencarian.';
      return;
    }

    els.emptyState.classList.add('hidden');

    visibleEntries.forEach((entry) => {
      const inTable = isAlreadyInModalTable(entry);
      const isSynced = entry.filledInSession || inTable;

      const li = document.createElement('li');
      li.className = `entry-card${isSynced ? ' is-synced' : ''}`;

      const head = document.createElement('div');
      head.className = 'entry-head';

      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = `entry-thumb${entry.ext === 'pdf' ? ' is-pdf' : ''}`;
      thumbBtn.title = entry.ext === 'pdf' ? 'Pratinjau dokumen PDF' : 'Pratinjau gambar bukti';
      thumbBtn.setAttribute('aria-label', `Pratinjau ${entry.file.name}`);
      if (entry.ext === 'pdf') {
        thumbBtn.innerHTML = pdfDocIconSvg(26, 24);
      } else if (entry.thumbUrl) {
        const img = document.createElement('img');
        img.src = entry.thumbUrl;
        img.alt = '';
        thumbBtn.appendChild(img);
      } else {
        thumbBtn.innerHTML = IMG_PLACEHOLDER_SVG;
      }
      thumbBtn.addEventListener('click', () => openEntryPreview(entry));

      const headInfo = document.createElement('div');
      headInfo.className = 'entry-head-info';

      const top = document.createElement('div');
      top.className = 'entry-top';

      const meta = document.createElement('div');
      meta.className = 'entry-meta';

      const seqBadge = document.createElement('span');
      seqBadge.className = 'entry-seq';
      seqBadge.textContent = entry.day !== null ? `${entry.day}.${entry.seq}` : 'File';

      const dateSpan = document.createElement('span');
      dateSpan.className = 'entry-date';
      dateSpan.textContent = buildFullDate(entry.day);

      const timeSpan = document.createElement('span');
      timeSpan.className = 'entry-time';
      timeSpan.textContent = entry.start && entry.end ? `${entry.start}-${entry.end}` : 'Jam kosong';

      meta.append(seqBadge, dateSpan, timeSpan);
      top.appendChild(meta);

      if (inTable) {
        const statusBadge = document.createElement('span');
        statusBadge.className = 'badge badge-good';
        statusBadge.textContent = 'Di tabel';
        top.appendChild(statusBadge);
      } else if (entry.filledInSession) {
        const statusBadge = document.createElement('span');
        statusBadge.className = 'badge badge-good';
        statusBadge.textContent = 'Terisi';
        top.appendChild(statusBadge);
      }

      const submeta = document.createElement('div');
      submeta.className = 'entry-submeta';

      if (entry.mins > 0) {
        const ptsSpan = document.createElement('span');
        ptsSpan.className = 'entry-pts';
        ptsSpan.textContent = `${fmtPoint(entry.mins)} poin`;
        submeta.appendChild(ptsSpan);
      }

      const sizeSpan = document.createElement('span');
      sizeSpan.className = `entry-size${entry.file.size > MAX_BYTES ? ' over-limit' : ''}`;
      sizeSpan.textContent = entry.file.size > MAX_BYTES
        ? `${formatSizeKB(entry.file.size)} (kompres)`
        : formatSizeKB(entry.file.size);
      submeta.appendChild(sizeSpan);

      headInfo.append(top, submeta);
      head.append(thumbBtn, headInfo);

      const resumeInput = document.createElement('textarea');
      resumeInput.rows = 2;
      resumeInput.setAttribute('aria-label', 'Resume kegiatan');
      resumeInput.placeholder = 'Resume kegiatan...';
      resumeInput.value = entry.resumeText;
      resumeInput.addEventListener('input', (ev) => {
        entry.resumeText = ev.target.value;
      });

      const actions = document.createElement('div');
      actions.className = 'entry-actions';

      const fileMeta = document.createElement('div');
      fileMeta.className = 'entry-file-meta';

      const extPill = document.createElement('span');
      extPill.className = `ext-pill${entry.ext === 'pdf' ? ' is-pdf' : ''}`;
      extPill.textContent = entry.ext || 'file';

      const filenameEl = document.createElement('span');
      filenameEl.className = 'entry-filename';
      filenameEl.title = entry.file.name;
      filenameEl.textContent = entry.file.name;

      fileMeta.append(extPill, filenameEl);

      const fillBtn = document.createElement('button');
      fillBtn.type = 'button';
      fillBtn.className = isSynced ? 'btn btn-ghost btn-sm' : 'btn btn-primary btn-sm';
      fillBtn.textContent = isSynced ? 'Isi Ulang' : 'Isi ke Modal';
      fillBtn.disabled = !modalState.found;
      fillBtn.addEventListener('click', () => handleFillEntry(entry, fillBtn));

      actions.append(fileMeta, fillBtn);
      li.append(head, resumeInput, actions);
      els.entryList.appendChild(li);
    });
  }

  function handleFolderInputFallback(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    activeDirHandle = null;
    pendingDirHandle = null;
    subdirMap = new Map();
    fallbackMonthFiles = new Map();

    const grouped = new Map();
    let yrFound = null;
    files.forEach((f) => {
      const rel = f.webkitRelativePath || '';
      const segs = rel.split('/').filter(Boolean);
      if (segs.length >= 3) {
        const y = extractYearFromFolderName(segs[0]);
        if (y && !yrFound) yrFound = y;
        const mNum = parseMonthFolderName(segs[1]);
        if (mNum) {
          if (!grouped.has(mNum)) grouped.set(mNum, []);
          grouped.get(mNum).push(f);
        }
      }
    });

    if (grouped.size > 0) {
      folderMode = 'yearly';
      fallbackMonthFiles = grouped;
      if (yrFound) activeYear = yrFound;
      const curM = new Date().getMonth() + 1;
      activeMonth = grouped.has(curM) ? curM : Array.from(grouped.keys()).sort((a, b) => b - a)[0];
      if (!monthYearManuallyEdited) {
        els.monthYearInput.value = `${pad2(activeMonth)}-${activeYear}`;
      }
      applyFileList(grouped.get(activeMonth) || []);
    } else {
      folderMode = 'flat';
      applyFileList(files);
    }
  }

  function saveDefaults() {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
    chrome.storage.local.set({
      esaPamomongDefaults: {
        monthYear: els.monthYearInput.value.trim(),
        lokasi: els.defaultLokasi.value,
        pj: els.defaultPj.value,
        rhk: els.defaultRhk.value
      }
    });
  }

  async function loadDefaults() {
    let saved = {};
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      try {
        const data = await chrome.storage.local.get('esaPamomongDefaults');
        if (data && data.esaPamomongDefaults) saved = data.esaPamomongDefaults;
      } catch (_e) {}
    }
    els.monthYearInput.value = saved.monthYear || getCurrentMonthYear();
    els.defaultLokasi.value = saved.lokasi || '';
    els.defaultPj.value = saved.pj || '';
    if (saved.rhk) {
      const opt = document.createElement('option');
      opt.value = saved.rhk;
      opt.textContent = 'SKP tersimpan (sinkronkan modal)';
      els.defaultRhk.appendChild(opt);
      els.defaultRhk.value = saved.rhk;
    }
    updateDefaultsSummary();
  }

  // --- Event Listeners ---
  els.btnRefreshTab.addEventListener('click', inspectActiveTab);
  els.btnThemeToggle.addEventListener('click', () => {
    applyTheme(getCurrentTheme() === 'light' ? 'dark' : 'light');
  });

  els.btnFolderSettings.addEventListener('click', openFolderModal);
  els.btnBannerSettings.addEventListener('click', openFolderModal);
  els.btnOpenFolderBar.addEventListener('click', openFolderModal);
  els.btnCloseFolderModal.addEventListener('click', closeFolderModal);
  els.btnDoneFolderModal.addEventListener('click', closeFolderModal);
  els.folderModal.addEventListener('click', (e) => {
    if (e.target === els.folderModal) closeFolderModal();
  });

  els.btnQuickConnect.addEventListener('click', () => handleChooseFolderClick(false));
  els.btnQuickRefresh.addEventListener('click', handleRefreshFolderClick);

  els.btnQuickMonth.addEventListener('click', () => setQuickMonthOpen(!quickMonthOpen));
  els.quickMonthGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.month-pill[data-month]');
    if (btn) switchActiveMonth(Number(btn.dataset.month));
  });
  els.modalMonthGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.month-pill[data-month]');
    if (btn) switchActiveMonth(Number(btn.dataset.month));
  });

  document.addEventListener('click', (e) => {
    if (quickMonthOpen && !e.target.closest('#quickMonthPicker') && !e.target.closest('#btnQuickMonth')) {
      setQuickMonthOpen(false);
    }
  });

  els.btnClosePreview.addEventListener('click', closePreviewModal);
  els.previewModal.addEventListener('click', (e) => {
    if (e.target === els.previewModal) closePreviewModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!els.previewModal.classList.contains('hidden')) {
      closePreviewModal();
    } else if (!els.folderModal.classList.contains('hidden')) {
      closeFolderModal();
    } else if (quickMonthOpen) {
      setQuickMonthOpen(false);
    }
  });

  els.btnChooseFolder.addEventListener('click', () => handleChooseFolderClick(false));
  els.btnPickNewFolder.addEventListener('click', async () => {
    pendingDirHandle = null;
    try { await idbDel(FOLDER_KEY); } catch (_e) {}
    await handleChooseFolderClick(true);
  });
  els.btnRefreshFolder.addEventListener('click', handleRefreshFolderClick);
  els.btnClearFolder.addEventListener('click', handleClearFolderClick);
  els.folderInput.addEventListener('change', handleFolderInputFallback);

  els.dayFilterSelect.addEventListener('change', renderEntries);
  els.searchInput.addEventListener('input', () => {
    searchQuery = els.searchInput.value;
    els.btnClearSearch.classList.toggle('hidden', !searchQuery);
    renderEntries();
  });
  els.btnClearSearch.addEventListener('click', () => {
    searchQuery = '';
    els.searchInput.value = '';
    els.btnClearSearch.classList.add('hidden');
    renderEntries();
  });

  document.querySelectorAll('.qf-btn[data-qf]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quickFilter = btn.dataset.qf || 'all';
      document.querySelectorAll('.qf-btn[data-qf]').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      renderEntries();
    });
  });

  els.monthYearInput.addEventListener('input', () => {
    monthYearManuallyEdited = true;
    saveDefaults();
    renderEntries();
  });
  els.defaultLokasi.addEventListener('input', () => {
    updateDefaultsSummary();
    saveDefaults();
  });
  els.defaultPj.addEventListener('input', () => {
    updateDefaultsSummary();
    saveDefaults();
  });
  els.defaultAktivitas.addEventListener('change', () => {
    updateDefaultsSummary();
    saveDefaults();
  });

  els.defaultRhk.addEventListener('change', async () => {
    updateDefaultsSummary();
    saveDefaults();
    if (activeTabId && modalState.found && els.defaultRhk.value) {
      await syncSelect2InPage(els.defaultRhk.value, '');
      setTimeout(inspectActiveTab, 600);
    }
  });

  els.btnToggleDefaults.addEventListener('click', () => {
    const collapsed = els.defaultsBody.classList.toggle('hidden');
    els.btnToggleDefaults.textContent = collapsed ? 'Atur' : 'Tutup';
    els.btnToggleDefaults.setAttribute('aria-expanded', String(!collapsed));
  });

  if (typeof chrome !== 'undefined' && chrome.tabs) {
    chrome.tabs.onActivated.addListener(inspectActiveTab);
    chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
      if (tabId === activeTabId && changeInfo.status === 'complete') {
        inspectActiveTab();
      }
    });
  }

  Promise.all([initTheme(), loadDefaults(), initSavedFolder()]).then(inspectActiveTab);
})();
