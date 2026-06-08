/**
 * Funciones de Conversión de Colores
 *
 * Conversiones entre:
 * - HEX (#RRGGBB)
 * - RGB {r, g, b}
 * - HSL {h, s, l}
 */

/**
 * HEX a RGB
 * @param {string} hex - Color en formato #RRGGBB o #RGB
 * @returns {Object} {r, g, b} valores 0-255
 */
export function hexToRgb(hex) {
    // Eliminar # si existe
    hex = hex.replace(/^#/, '');

    // Expandir formato corto (#RGB → #RRGGBB)
    if (hex.length === 3) {
        hex = hex.split('').map(char => char + char).join('');
    }

    const num = parseInt(hex, 16);

    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
    };
}

/**
 * RGB a HEX
 * @param {number} r - Rojo 0-255
 * @param {number} g - Verde 0-255
 * @param {number} b - Azul 0-255
 * @returns {string} Color en formato #RRGGBB
 */
export function rgbToHex(r, g, b) {
    // Si se pasa un objeto
    if (typeof r === 'object') {
        ({ r, g, b } = r);
    }

    const toHex = (n) => {
        const hex = Math.round(Math.max(0, Math.min(255, n))).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * RGB a HSL
 * @param {number} r - Rojo 0-255
 * @param {number} g - Verde 0-255
 * @param {number} b - Azul 0-255
 * @returns {Object} {h, s, l} donde h: 0-360, s: 0-100, l: 0-100
 */
export function rgbToHsl(r, g, b) {
    // Normalizar a 0-1
    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;

    let h = 0;
    let s = 0;
    let l = (max + min) / 2;

    if (diff !== 0) {
        s = l > 0.5
            ? diff / (2 - max - min)
            : diff / (max + min);

        switch (max) {
            case r:
                h = ((g - b) / diff + (g < b ? 6 : 0)) / 6;
                break;
            case g:
                h = ((b - r) / diff + 2) / 6;
                break;
            case b:
                h = ((r - g) / diff + 4) / 6;
                break;
        }
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

/**
 * HSL a RGB
 * @param {number} h - Hue 0-360
 * @param {number} s - Saturation 0-100
 * @param {number} l - Lightness 0-100
 * @returns {Object} {r, g, b} valores 0-255
 */
export function hslToRgb(h, s, l) {
    // Normalizar
    h /= 360;
    s /= 100;
    l /= 100;

    let r, g, b;

    if (s === 0) {
        r = g = b = l;
    } else {
        const hue2rgb = (p, q, t) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1/6) return p + (q - p) * 6 * t;
            if (t < 1/2) return q;
            if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
            return p;
        };

        const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        const p = 2 * l - q;

        r = hue2rgb(p, q, h + 1/3);
        g = hue2rgb(p, q, h);
        b = hue2rgb(p, q, h - 1/3);
    }

    return {
        r: Math.round(r * 255),
        g: Math.round(g * 255),
        b: Math.round(b * 255)
    };
}

/**
 * HEX a HSL
 * @param {string} hex
 * @returns {Object} {h, s, l}
 */
export function hexToHsl(hex) {
    const rgb = hexToRgb(hex);
    return rgbToHsl(rgb.r, rgb.g, rgb.b);
}

/**
 * HSL a HEX
 * @param {number} h
 * @param {number} s
 * @param {number} l
 * @returns {string}
 */
export function hslToHex(h, s, l) {
    const rgb = hslToRgb(h, s, l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
}

/**
 * Obtener color complementario
 * @param {string} hex
 * @returns {string}
 */
export function getComplementary(hex) {
    const hsl = hexToHsl(hex);
    hsl.h = (hsl.h + 180) % 360;
    return hslToHex(hsl.h, hsl.s, hsl.l);
}

/**
 * Oscurecer color
 * @param {string} hex
 * @param {number} amount - 0-100
 * @returns {string}
 */
export function darken(hex, amount) {
    const hsl = hexToHsl(hex);
    hsl.l = Math.max(0, hsl.l - amount);
    return hslToHex(hsl.h, hsl.s, hsl.l);
}

/**
 * Aclarar color
 * @param {string} hex
 * @param {number} amount - 0-100
 * @returns {string}
 */
export function lighten(hex, amount) {
    const hsl = hexToHsl(hex);
    hsl.l = Math.min(100, hsl.l + amount);
    return hslToHex(hsl.h, hsl.s, hsl.l);
}

/**
 * Saturar color
 * @param {string} hex
 * @param {number} amount - 0-100
 * @returns {string}
 */
export function saturate(hex, amount) {
    const hsl = hexToHsl(hex);
    hsl.s = Math.min(100, hsl.s + amount);
    return hslToHex(hsl.h, hsl.s, hsl.l);
}

/**
 * Desaturar color
 * @param {string} hex
 * @param {number} amount - 0-100
 * @returns {string}
 */
export function desaturate(hex, amount) {
    const hsl = hexToHsl(hex);
    hsl.s = Math.max(0, hsl.s - amount);
    return hslToHex(hsl.h, hsl.s, hsl.l);
}

export default {
    hexToRgb,
    rgbToHex,
    rgbToHsl,
    hslToRgb,
    hexToHsl,
    hslToHex,
    getComplementary,
    darken,
    lighten,
    saturate,
    desaturate
};
