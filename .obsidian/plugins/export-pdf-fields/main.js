/*
 * Export PDF Fields
 * Agrega dos campos a la ventana de Better Export PDF (motor v2):
 *   - Título: el que aparece centrado en la primera página.
 *   - Header: el texto de arriba a la izquierda en todas las páginas, con una
 *     línea abajo. Si está vacío queda solo el logo, sin texto ni línea.
 *
 * No modifica las notas ni el código de Better Export PDF. Se engancha en:
 *   1. Modal.open, para sumar los campos cuando se abre esa ventana.
 *   2. El pedido "print-to-pdf" que ella le manda a Obsidian, para cambiar el
 *      header justo antes de imprimir (tanto en la vista previa como al exportar).
 */
const { Plugin, Modal, Setting, TFolder, Notice } = require("obsidian");

const TARGET = "better-export-pdf";

// Diseño del header (medidas desde el borde superior de la hoja, en mm)
const HEADER = {
  fontSize: "8.5pt",
  // SF Pro se separa más en tamaños chicos: esto la iguala a la del texto (11 pt)
  letterSpacing: "-0.018em",
  textTop: 13.4, // el texto apoya donde termina el logo
  lineTop: 21,
  lineStyle: "0.75pt solid #666",
  logoSpace: 30, // ancho reservado a la derecha para que el texto no pise el logo
  extraTopMargin: 3, // aire extra entre la línea y el contenido
  chromePadding: 5.5, // espacio que Chromium deja arriba del header
};
const VIEW_PADDING_MM = (32 * 25.4) / 96; // padding lateral de la vista de Obsidian

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const mm = (n) => `${Math.round(n * 100) / 100}mm`;

module.exports = class ExportPdfFields extends Plugin {
  async onload() {
    const saved = (await this.loadData()) ?? {};
    // materias: { "carpeta de la materia": "nombre corto" }
    this.settings = { materias: {}, ...saved };
    this.session = null;

    const plugin = this;
    const originalOpen = Modal.prototype.open;
    const patchedOpen = function (...args) {
      const result = originalOpen.apply(this, args);
      if (plugin.active && this.plugin?.manifest?.id === TARGET) {
        try {
          plugin.startSession(this);
        } catch (e) {
          console.error("Export PDF Fields:", e);
          new Notice("Export PDF Fields: no se pudieron agregar los campos a la ventana.");
        }
      }
      return result;
    };
    this.active = true;
    Modal.prototype.open = patchedOpen;
    this.register(() => {
      this.active = false;
      if (Modal.prototype.open === patchedOpen) Modal.prototype.open = originalOpen;
      this.session?.end();
    });
  }

  // ---------- Valores iniciales ----------

  // "05. Quinto Año/72.20 - Redes de Información/Teoría/x.md" → carpeta y nombre de la materia
  findSubject(path) {
    const parts = path.split("/");
    for (let i = 0; i < parts.length; i++) {
      const match = /^\d{2}\.\d{2} - (.+)$/.exec(parts[i]);
      if (match) return { key: parts.slice(0, i + 1).join("/"), name: match[1].trim() };
    }
    return null;
  }

  defaultTitle(file) {
    if (file instanceof TFolder) return file.name;
    const title = this.app.metadataCache.getFileCache(file)?.frontmatter?.title;
    return title != null && String(title).trim() ? String(title) : file.basename;
  }

  defaultHeader(file) {
    const subject = this.findSubject(file.path);
    if (!subject) return "";
    const name = this.settings.materias[subject.key] ?? subject.name;
    const note = this.defaultTitle(file);
    const isSubject = note === subject.name || note === name || file.path === subject.key;
    return isSubject ? name : `${name} - ${note}`;
  }

  // Si se exportó "Redes - Resumen", recordar "Redes" para las demás notas de la materia
  async rememberSubject(file, header, title) {
    const subject = this.findSubject(file.path);
    if (!subject) return;
    const note = this.defaultTitle(file);
    const value = header.trim();
    let name = null;
    for (const end of [note, title.trim()]) {
      if (end && value.endsWith(` - ${end}`)) {
        name = value.slice(0, -` - ${end}`.length).trim();
        break;
      }
    }
    if (name === null && (note === subject.name || file.path === subject.key)) name = value;
    if (!name) return;
    const current = this.settings.materias[subject.key] ?? subject.name;
    if (name === current) return;
    if (name === subject.name) delete this.settings.materias[subject.key];
    else this.settings.materias[subject.key] = name;
    await this.saveData(this.settings);
  }

  // ---------- Header del PDF ----------

  decorate(options, baseTemplate, header) {
    const text = header.trim();
    // Con "Display Header" apagado el plugin manda otro template: no tocar nada
    if (!text || options.headerTemplate !== baseTemplate) return options;

    const custom = options.margins?.marginType === "custom";
    const side = (inches) =>
      (custom ? (inches ?? 0) * 25.4 : 10) + VIEW_PADDING_MM * (options.scale ?? 1);
    const left = side(options.margins?.left);
    const right = side(options.margins?.right);
    const top = (n) => mm(n - HEADER.chromePadding);

    const headerTemplate =
      `<div style="position:relative; width:100vw;">${baseTemplate}` +
      `<div style="position:absolute; left:${mm(left)}; right:${mm(right + HEADER.logoSpace)}; top:${top(HEADER.textTop)}; ` +
      `font-family:system-ui; font-size:${HEADER.fontSize}; letter-spacing:${HEADER.letterSpacing}; line-height:1.2; color:#000; ` +
      `white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(text)}</div>` +
      `<div style="position:absolute; left:${mm(left)}; right:${mm(right)}; top:${top(HEADER.lineTop)}; ` +
      `border-top:${HEADER.lineStyle};"></div></div>`;

    const margins = custom
      ? { ...options.margins, top: (options.margins.top ?? 0) + HEADER.extraTopMargin / 25.4 }
      : options.margins;
    return { ...options, headerTemplate, margins };
  }

  // ---------- Ventana ----------

  startSession(modal) {
    this.session?.end();
    const target = modal.plugin;
    if (String(target.settings?.version) !== "2") {
      new Notice("Export PDF Fields: los campos Título y Header solo funcionan con el motor v2.");
      return;
    }

    const file = modal.file;
    const single = !(file instanceof TFolder);
    const state = { title: single ? this.defaultTitle(file) : "", header: this.defaultHeader(file) };

    // --- Campos
    const box = createDiv({ cls: "export-pdf-fields" });
    const addField = (name, key, placeholder) =>
      new Setting(box).setName(name).addText((t) => {
        t.setPlaceholder(placeholder).setValue(state[key]);
        t.onChange((value) => {
          state[key] = value;
          if (key === "title") applyTitle();
          scheduleRefresh();
        });
        // Al salir del campo, actualizar enseguida (por ejemplo al tocar el botón PDF)
        t.inputEl.addEventListener("change", flushRefresh);
      });

    // --- Título: se cambia en lo que se imprime y en la vista previa
    let hiddenByUs = false;
    const applyTitle = () => {
      if (!single) return;
      const text = state.title.trim();
      // Lo que se imprime está en la ventana principal; la vista previa, donde se haya
      // abierto el diálogo (puede ser otra ventana, por ejemplo la de ajustes)
      const roots = [
        ...document.querySelectorAll("body > .print"),
        ...modal.contentEl.querySelectorAll(".print"),
      ];
      roots.forEach((root) => {
        const h1 = root.querySelector("h1.__title__");
        if (!h1) return;
        // Conservar el ancla que usa Better Export PDF para el índice del PDF
        let node = Array.from(h1.childNodes).find((n) => n.nodeType === Node.TEXT_NODE);
        if (!node) {
          node = document.createTextNode("");
          h1.prepend(node);
        }
        if (text && node.data !== text) node.data = text;
        if (!text) h1.style.display = "none";
        else if (hiddenByUs) h1.style.display = "block";
      });
      hiddenByUs = !text;
    };

    // --- Vista previa en PDF: Better Export PDF la guarda según su configuración y no
    // se entera de estos campos. Un espacio al final del margen superior (que no cambia
    // su valor) alcanza para que la genere de nuevo.
    let timer = null;
    let nudges = 0;
    const refresh = () => {
      timer = null;
      const input = modal.contentEl.querySelector('input[placeholder="margin top"]');
      if (!input) return;
      input.value = input.value.trim() + " ".repeat(++nudges);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const scheduleRefresh = () => {
      clearTimeout(timer);
      timer = setTimeout(refresh, 600);
    };
    const flushRefresh = () => {
      if (timer === null) return;
      clearTimeout(timer);
      refresh();
    };

    if (single) addField("Título", "title", "Sin título");
    addField("Header", "header", "Solo el logo");
    const panel = modal.contentEl.querySelector(".setting-wrapper");
    const engine = panel?.querySelector(".bep-engine");
    if (engine) engine.after(box);
    else (panel ?? modal.contentEl).prepend(box);

    const observer = new MutationObserver(applyTitle);
    observer.observe(document.body, { childList: true });
    observer.observe(modal.contentEl, { childList: true, subtree: true });
    applyTitle();

    // --- Impresión
    const ipc = window.electron.ipcRenderer;
    const originalSend = ipc.send;
    const plugin = this;
    const patchedSend = function (channel, options, ...rest) {
      if (channel === "print-to-pdf" && plugin.session === session && options) {
        try {
          applyTitle();
          if (single && state.title.trim()) document.title = state.title.trim();
          options = plugin.decorate(options, target.settings.headerTemplate, state.header);
          const isPreview = /[\\/]obsidian-temp-[^\\/]*$/.test(options.filepath ?? "");
          if (!isPreview) {
            plugin.rememberSubject(file, state.header, state.title).catch(console.error);
          }
        } catch (e) {
          console.error("Export PDF Fields:", e);
          new Notice("Export PDF Fields: el PDF salió sin el título o el header que elegiste.");
        }
      }
      return originalSend.call(this, channel, options, ...rest);
    };
    ipc.send = patchedSend;

    // --- Cierre
    const session = {
      end: () => {
        if (this.session !== session) return;
        this.session = null;
        clearTimeout(timer);
        observer.disconnect();
        if (ipc.send === patchedSend) ipc.send = originalSend;
        box.remove();
        // Sacar los espacios que se hayan guardado en el margen
        const config = target.settings.prevConfig;
        if (typeof config?.marginTop === "string" && config.marginTop !== config.marginTop.trim()) {
          config.marginTop = config.marginTop.trim();
          target.saveSettings();
        }
      },
    };
    this.session = session;

    const originalOnClose = modal.onClose;
    modal.onClose = function (...args) {
      session.end();
      return originalOnClose.apply(this, args);
    };
  }
};
