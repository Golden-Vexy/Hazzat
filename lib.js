// Pure logic: no doc or window, so it can be tested out of Node

export const KEYMAP = {
    a: "ⲁ", b: "ⲃ", g: "ⲅ", d: "ⲇ", e: "ⲉ", z: "ⲍ", h: "ϩ", i: "ⲓ", k: "ⲕ",
    l: "ⲗ", m: "ⲙ", n: "ⲛ", x: "ⲝ", o: "ⲟ", p: "ⲡ", r: "ⲣ", s: "ⲥ", t: "ⲧ",
    u: "ⲩ", f: "ϥ", c: "ⲭ", w: "ⲱ", j: "ϫ",
    "`": "\u0300"   // jinkim
};

// Coptic letter already typed + next key -> combined letter
export const DIGRAPHS = {
    "ⲕh": "ϧ", "ⲥh": "ϣ", "ⲭh": "ϭ", "ⲡh": "ⲫ",
    "ⲧh": "ⲑ", "ⲧi": "ϯ", "ⲡs": "ⲯ", "ⲉe": "ⲏ"
};

export function mapKey(ch) {
    if (KEYMAP[ch]) return KEYMAP[ch];
    const lower = ch.toLowerCase();
    if (ch !== lower && KEYMAP[lower]) return KEYMAP[lower].toUpperCase();  // shift+a -> Ⲁ
    return null;
}

// Combined letter if letter before `pos` plus `ch` form a digraph
export function findDigraph(value, pos, ch) {
    if (pos === 0) return null;
    const prev = value[pos - 1];
    const combo = DIGRAPHS[prev.toLowerCase() + ch.toLowerCase()];
    if (!combo) return null;
    return prev !== prev.toLowerCase() ? combo.toUpperCase() : combo;   // keep capitals
}

// Split a line into text parts and [hazzat] parts
export function parseLine(line) {
    line = line.replace(/\]\[/g, "");   // [c][a] -> [ca]
    const parts = [];
    for (const part of line.split(/(\[[^\]]*\])/)) {
        if (!part) continue;
        if (part.startsWith("[") && part.endsWith("]")) {
            parts.push({ type: "hazzat", text: part.slice(1, -1) });
        } else {
            parts.push({ type: "text", text: part });
        }
    }

    return parts;
}

// Is position `pos` inside a [...] run on its line?
export function isInsideRun(value, pos) {
    const before = value.slice(0, pos);
    const open = before.lastIndexOf("[");
    if (open === -1 || open < before.lastIndexOf("]") || before.indexOf("\n", open) !== -1) return false;
    const close = value.indexOf("]", pos);
    const newline = value.indexOf("\n", pos);
    return close !== -1 && (newline === -1 || close < newline);
}   