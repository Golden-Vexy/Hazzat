// Set to change when Hazzat fonts 2.0 is available
const HAS_VERTICAL_FONT = false;

const toggle = document.getElementById("themeToggle");
const root = document.documentElement; // the <html> element

function updateButton() {
    toggle.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
}

toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;              // sets <html data-theme="...">
    localStorage.setItem("theme", next);    // remembered next visit
    updateButton();
});

updateButton();

const input = document.getElementById("hymnInput");
const output = document.getElementById("hymnOutput");

// Load saved text when the page opens
input.value = localStorage.getItem("hymntext") || "";


function render() {
    output.innerHTML = "";  // clear the old output
    const lines = input.value.split("\n");

    for (const line of lines) {
        const p = document.createElement("p");
        if (line) renderLine(line, p);
        else p.textContent = "\u00A0";  // a blank line still takes up space
        output.appendChild(p);
    }
}

// Split a line into normal text and [hazzat runs]
function renderLine(line, p) {
    line = line.replace(/\]\[/g, "");   //[c][a] -> [ca]
    const parts = line.split(/(\[[^\]]*\])/);   // keeps the [..] parts in the result
    for (const part of parts) {
        if (!part) continue;
        if (part.startsWith("[") && part.endsWith("]")) {
            const span = document.createElement("span");
            span.className = "hazzat";
            span.textContent = part.slice(1, -1);   // the marks, without the bracket
            p.appendChild(span);
        } else {
            p.appendChild(document.createTextNode(part));
        }
    }
}

// runs on every keystroke
input.addEventListener("input", () => {
    lastCombo = null;
    localStorage.setItem("hymntext", input.value);  // save on every change
    render();
});
render();

const COPTIC = [
    "ⲁ", "ⲃ", "ⲅ", "ⲇ", "ⲉ", "ⲋ", "ⲍ", "ⲏ", "ⲑ", "ⲓ", "ⲕ", "ⲗ", "ⲙ", "ⲛ", "ⲝ", "ⲟ",
    "ⲡ", "ⲣ", "ⲥ", "ⲧ", "ⲩ", "ⲫ", "ⲭ", "ⲯ", "ⲱ", "ϣ", "ϥ", "ϧ", "ϩ", "ϫ", "ϭ", "ϯ"
];

const KEYMAP = {
    a: "ⲁ", b: "ⲃ", g: "ⲅ", d: "ⲇ", e: "ⲉ", z: "ⲍ", h: "ϩ", i: "ⲓ", k: "ⲕ",
    l: "ⲗ", m: "ⲙ", n: "ⲛ", x: "ⲝ", o: "ⲟ", p: "ⲡ", r: "ⲣ", s: "ⲥ", t: "ⲧ",
    u: "ⲩ", f: "ϥ", c: "ⲭ", w: "ⲱ", j: "ϫ",
    "`": "\u0300"   // jinkim
};

// Coptic letter already typed + next key → combined letter
const DIGRAPHS = {
    "ⲕh": "ϧ",  // k + h
    "ⲥh": "ϣ",  // s + h
    "ⲭh": "ϭ",  // c + h
    "ⲡh": "ⲫ",  // p + h
    "ⲧh": "ⲑ",  // t + h
    "ⲧi": "ϯ",  // t + i
    "ⲡs": "ⲯ",  // p + s
    "ⲉe": "ⲏ",  // e + e
};

// Returns the combined letter if the previous letter + this key form a digraph
function findDigraph(ch) {
    const pos = input.selectionStart;
    if (pos !== input.selectionEnd || pos === 0) return null;   // nothing highlighted

    const prev = input.value[pos - 1];
    const combo = DIGRAPHS[prev.toLowerCase() + ch.toLowerCase()];
    if (!combo) return null;

    // Keep capitals
    return prev !== prev.toLowerCase() ? combo.toUpperCase() : combo;
}

// Shifted versions of the punctuation keys, so Shift gives capitals there too

function mapKey(ch) {
    if (KEYMAP[ch]) return KEYMAP[ch];
    const lower = ch.toLowerCase();
    if (ch !== lower && KEYMAP[lower]) return KEYMAP[lower].toUpperCase();  // Shift+a → Ⲁ
    return null;   // not a Coptic key, so type it normally
}

const keyboard = document.getElementById("copticKeyboard");
let shift = "off";   // "off" | "once" | "lock"
let lastShiftTap = 0;
let copticMode = localStorage.getItem("copticMode") === "on";
let lastCombo = null;   // the most recent digraph, so backspace can split it

function toggleCopticMode() {
    copticMode = !copticMode;
    localStorage.setItem("copticMode", copticMode ? "on" : "off");
    lastCombo = null;   // don't split a combination across a mode switch
    buildKeyboard();
    input.focus();
}

function buildKeyboard() {
    keyboard.innerHTML = "";

    // Shift key
    const shiftKey = document.createElement("button");
    shiftKey.className = "key special";
    if (shift === "once") shiftKey.classList.add("shift-on");
    if (shift === "lock") shiftKey.classList.add("shift-lock");
    shiftKey.textContent = "⇧";
    shiftKey.addEventListener("click", onShift);
    keyboard.appendChild(shiftKey);

    const modeKey = document.createElement("button");
    modeKey.className = "key special";
    if (copticMode) modeKey.classList.add("shift-on");
    modeKey.textContent = copticMode ? "Coptic typing: ON" : "Coptic typing: OFF";
    modeKey.title = "Shortcut: Alt+C";          // shows when you hover
    modeKey.addEventListener("click", toggleCopticMode);
    keyboard.appendChild(modeKey);

    // Letter keys
    for (const letter of COPTIC) {
        const key = document.createElement("button");
        key.className = "key";
        const shown = shift === "off" ? letter : letter.toUpperCase();
        key.innerHTML = `${shown}<small>${KEY_FOR[letter] || ""}</small>`;
        key.addEventListener("click", () => {
            insertAtCursor(shown);
            if (shift === "once") { shift = "off"; buildKeyboard(); }  // one capital only
        });
        keyboard.appendChild(key);
    }

    // Jinkim (the accent mark above a letter) and space
    addSpecialKey("◌̀", "\u0300");
    addSpecialKey("space", " ");
}

function addSpecialKey(label, text) {
    const key = document.createElement("button");
    key.className = "key special";
    key.textContent = label;
    key.addEventListener("click", () => insertAtCursor(text));
    keyboard.appendChild(key);
}

function onShift() {
    const now = Date.now();
    if (now - lastShiftTap < 300) shift = "lock";              // double tap
    else shift = shift === "off" ? "once" : "off";
    lastShiftTap = now;
    buildKeyboard();
}

function insertAtCursor(text) {
    input.focus();

    // Inserts like real typing, so it goes into undo history
    const ok = document.execCommand("insertText", false, text);

    // Fallback if the browser ever drops execCommand (undo won't work then)
    if (!ok) {
        input.setRangeText(text, input.selectionStart, input.selectionEnd, "end");
        render();
    }
}

// Stop the buttons from taking focus away from the textarea,
// so the cursor stays where it was when you tap a letter
keyboard.addEventListener("mousedown", (e) => e.preventDefault());

const KEY_FOR = Object.fromEntries(Object.entries(KEYMAP).map(([k, v]) => [v, k]));
Object.assign(KEY_FOR, { "ϧ": "kh", "ϣ": "sh", "ϭ": "ch", "ⲫ": "ph", "ⲑ": "th", "ϯ": "ti", "ⲯ": "ps", "ⲏ": "ee", });
buildKeyboard();

// Combining marks: jinkim (\u0300) and the other accents in that range
const COMBINING = /[\u0300-\u036F]/;

input.addEventListener("mousedown", () => { lastCombo = null; });

input.addEventListener("keydown", (e) => {
    if (e.key !== "Backspace") return;

    const start = input.selectionStart;
    const end = input.selectionEnd;

    // Only change Backspace when nothing is highlighted;
    // with a highlight, let it delete the selection normally
    if (start !== end || start === 0) return;

    const charBefore = input.value[start - 1];

    // split the combination user just typed
    if (lastCombo && start === lastCombo.index + 1 && charBefore === lastCombo.char) {
        e.preventDefault();
        const letters = lastCombo.letters;
        lastCombo = null;
        input.setSelectionRange(start - 1, start);
        insertAtCursor(letters);
        return;
    }

    if (COMBINING.test(charBefore)) {
        e.preventDefault();                                  // stop the normal delete
        input.setSelectionRange(start - 1, start);           // select just the jinkim

        // delete the selection, undoable
        if (!document.execCommand("delete")) {
            input.setRangeText("", start - 1, start, "end");
            render();
        }
    }
});

input.addEventListener("beforeinput", (e) => {
    if (!copticMode || e.isComposing) return;
    if (e.inputType !== "insertText" || !e.data) return;
    if (insideRun()) return;

    // 1. Digraph: replace previous letter with the combined one
    if (e.data.length === 1) {
        const combo = findDigraph(e.data);
        if (combo) {
            e.preventDefault();
            const pos = input.selectionStart;
            const prev = input.value[pos - 1];
            const second = mapKey(e.data) || e.data;

            input.setSelectionRange(pos - 1, pos);  // select previous letter
            insertAtCursor(combo);  // replace it (still undoable)

            // Remember where the combined letter is and what it was made from
            lastCombo = { index: pos - 1, char: combo, letters: prev + second };
            return;
        }
    }


    // 2. Normal single-key mapping
    const mapped = [...e.data].map(ch => mapKey(ch) || ch).join("");
    if (mapped === e.data) return;      // nothing to change, so let it through

    e.preventDefault();                 // block the Latin letter...
    insertAtCursor(mapped);             // ...and insert the Coptic one instead
});

// ALT + C turn Coptic typing on and off, from anywhere on the page
document.addEventListener("keydown", (e) => {
    if (e.altKey && !e.shiftKey && e.code === "KeyC") {
        e.preventDefault();
        toggleCopticMode();
    }
});

// ----------Hazzat Toolbar----------

// Groups follow the official Hazzat 2.0 keyboard map
// Each mark is [characters to insert, label]

const HAZZAT_GROUPS = [
    {
        name: "Regular", full: "Horizontal regular", color: "#3b82d6", marks: [
            ["z", "1 note"], ["x", "2 notes"], ["c", "3 notes"], ["v", "4 notes"],
            ["b", "5 notes"], ["n", "6 notes"], ["m", "7 notes"]]
    },
    {
        name: "Short", full: "Horizontal short", color: "#14a3b8", marks: [
            ["q", "1 short"], ["w", "2 short"], ["e", "3 short"], ["r", "4 short"],
            ["t", "5 short"], ["y", "6 short"], ["u", "7 short"]]
    },
    {
        name: "High", full: "Horizontal high", color: "#e8794a", marks: [
            ["Z", "1 high"], ["X", "2 high"], ["C", "3 high"], ["V", "4 high"],
            ["B", "5 high"], ["N", "6 high"], ["m", "7 high"]]
    },
    {
        name: "Vibrated", full: "Horizontal vibrated", color: "#e0679a", marks: [
            ["A", "Vibrate 2"], ["S", "Vibrate 3"], ["D", "Vibrate 4"], ["F", "Vibrate 5"], ["G", "Vibrate 6"]]
    },
    {
        name: "Extenders", full: "Extenders", color: "#9b6fd3", marks: [
            ["z", "Extend 1"], ["s", "Extend 2"], ["d", "Extend 3"], ["f", "Extend 4"],
            ["g", "Extend 5"], ["h", "Extend 6"], ["Z", "Extend 7"]]
    },
    {
        name: "Vertical", full: "Vertical straight", color: "#3ba55c", vertical: true, marks: [
            ["i", "Short"], ["o", "Normal"], ["p", "Long"], ["pk", "Very long"]]
    },
    {
        name: "Wavy", full: "Vertical wavy", color: "#2f9e8f", vertical: true, marks: [
            ["I", "Short wavy"], ["O", "Normal wavy"], ["P", "Long wavy"], ["Pk", "Very long wavy"]]
    },
    {
        name: "Tone", full: "Tone modifiers", color: "#d4a017", marks: [
            ["+", "Higher tone"], ["-", "Lower tone"]]
    },
    {
        name: "Other", full: "Other marks", color: "#8a8a8a", marks: [
            ["a", "Abrupt change"], ["j", "Fast underline"], ["J", "Fast arrow"],
            [".", "Breath / pause"], [" ", "Space"]]
    },
    {
        name: "Repeats", full: "Repeats and section marks", color: "#5b6b8c", marks: [
            ["(", "Open"], [")", "Close"],
            ["1", "×1"], ["2", "×2"], ["3", "×3"], ["4", "×4"], ["5", "×5"],
            ["6", "×6"], ["7", "×7"], ["8", "×8"], ["9", "×9"], ["0", "0"],
            ["!", "Mark 1"], ["@", "Mark 2"], ["#", "Mark 3"], ["$", "Mark 4"],
            ["%", "Mark 5"], ["^", "Mark 6"], ["&", "Mark 7"]]
    },
];

const hazzatTabs = document.getElementById("hazzatTabs");
const hazzatMarks = document.getElementById("hazzatMarks");
let activeGroup = localStorage.getItem("hazzatGroup") || HAZZAT_GROUPS[0].name

function buildToolbar() {
    const groups = HAZZAT_GROUPS.filter(g => HAS_VERTICAL_FONT || !g.vertical);

    // Tabs
    hazzatTabs.innerHTML = "";
    for (const group of groups) {
        const tab = document.createElement("button");
        tab.className = "hazzat-tab";
        tab.textContent = group.name;
        tab.title = group.full;
        tab.style.setProperty("--tint", group.color);
        if (group.name === activeGroup) tab.classList.add("active");
        tab.addEventListener("click", () => {
            activeGroup = group.name;
            localStorage.setItem("hazzatGroup", activeGroup);
            buildToolbar();
        });
        hazzatTabs.appendChild(tab);
    }

    // Mark buttons for the active tab
    hazzatMarks.innerHTML = "";
    const group = groups.find(g => g.name === activeGroup) || groups[0];
    for (const [chars, label] of group.marks) {
        const btn = document.createElement("button");
        btn.className = "key mark-key";
        btn.style.setProperty("--tint", group.color);
        btn.title = `${label}   (key: ${chars === " " ? "space" : chars})`;

        const glyph = document.createElement("span");
        glyph.className = "hazzat";
        glyph.textContent = chars === " " ? "␣" : chars;
        btn.appendChild(glyph);

        const small = document.createElement("small");
        small.textContent = label;
        btn.appendChild(small);

        btn.addEventListener("click", () => insertMark(chars));
        hazzatMarks.appendChild(btn);
    }
}

// Is the cursor inside a [ ... ] run on the current line?
function insideRun() {
    const pos = input.selectionStart;
    const before = input.value.slice(0, pos);
    const open = before.lastIndexOf("[");
    if (open === -1 || open < before.lastIndexOf("]") || before.indexOf("\n", open) !== -1) return false;
    const close = input.value.indexOf("]", pos);
    const newline = input.value.indexOf("\n", pos);
    return close !== -1 && (newline === -1 || close < newline);
}

// Add marks to the current run, or start a new run
function insertMark(chars) {
    const pos = input.selectionStart;

    // Cursor right after "]": add to the end of that run instead of starting a new one
    if (pos === input.selectionEnd && input.value[pos - 1] === "]") {
        input.setSelectionRange(pos - 1, pos - 1);
        insertAtCursor(chars);
        return;
    }

    if (insideRun()) {
        insertAtCursor(chars);
    } else {
        insertAtCursor("[" + chars + "]");
        const p = input.selectionStart - 1;
        input.setSelectionRange(p, p);  // cursor stays inside, ready for the next mark
    }
}

// Keep text cursor where it is when tapping the toolbar
document.getElementById("hazzatToolbar").addEventListener("mousedown", (e) => e.preventDefault());

buildToolbar();