/**
 * Generador de Paletas de Sombras
 *
 * Algoritmo basado en teoría del color:
 * 1. Convertir color base a HSL
 * 2. Ajustar según tipo de luz
 * 3. Generar variaciones de sombra
 */

import { hexToHsl, hslToHex, hexToRgb, rgbToHex } from './colorConverters';

/**
 * Configuración de ajustes por tipo de luz
 *
 * Las sombras no son simplemente "más oscuras".
 * Dependiendo de la luz ambiental, tienen diferentes tintes.
 */
const LIGHT_CONFIGS = {
    warm: {
        name: 'Luz Cálida',
        hueShift: 10,          // Hacia azul (complementario del amarillo)
        saturationBoost: 5,
        shadowHueShift: 240,   // Sombras azuladas
    },
    cool: {
        name: 'Luz Fría',
        hueShift: -10,         // Hacia naranja (complementario del azul)
        saturationBoost: 0,
        shadowHueShift: 30,    // Sombras cálidas
    },
    neutral: {
        name: 'Luz Neutra',
        hueShift: 0,
        saturationBoost: 0,
        shadowHueShift: 0,     // Sin tinte adicional
    },
    sunset: {
        name: 'Atardecer',
        hueShift: -20,         // Hacia rojo
        saturationBoost: 10,
        shadowHueShift: 270,   // Sombras violetas
    },
    moonlight: {
        name: 'Luz de Luna',
        hueShift: 15,
        saturationBoost: -10,
        shadowHueShift: 250,   // Sombras azul-violeta
    }
};

/**
 * Generar paleta de sombras
 *
 * @param {string} baseColor - Color en formato hex (#RRGGBB)
 * @param {string} lightType - Tipo de luz (warm, cool, neutral, sunset, moonlight)
 * @returns {Array} Array de 5 colores de sombra
 */
export function generateShadePalette(baseColor, lightType = 'neutral') {
    const config = LIGHT_CONFIGS[lightType] || LIGHT_CONFIGS.neutral;
    const baseHsl = hexToHsl(baseColor);

    const palette = [];

    // Generar 5 niveles de sombra (de más claro a más oscuro)
    for (let i = 0; i < 5; i++) {
        // Factor de oscurecimiento (0.2 a 1.0)
        const shadowFactor = 0.2 + (i * 0.2);

        // Calcular nuevo color
        const shade = calculateShade(baseHsl, config, shadowFactor, i);

        palette.push({
            hex: hslToHex(shade.h, shade.s, shade.l),
            hsl: shade,
            level: i + 1,
            name: getShadeName(i),
            usage: getShadeUsage(i)
        });
    }

    return palette;
}

/**
 * Calcular un tono de sombra específico
 */
function calculateShade(baseHsl, config, shadowFactor, level) {
    // Hue: mezclar con el tinte de sombra según el tipo de luz
    let h = baseHsl.h;
    if (config.shadowHueShift !== 0) {
        // Interpolar hacia el hue de sombra según la profundidad
        const hueInfluence = shadowFactor * 0.15; // Máximo 15% de influencia
        h = interpolateHue(baseHsl.h, config.shadowHueShift, hueInfluence);
    }
    h = (h + config.hueShift + 360) % 360;

    // Saturation: las sombras suelen ser menos saturadas
    // pero la luz cálida puede aumentar saturación
    let s = baseHsl.s + config.saturationBoost;
    s = Math.max(0, Math.min(100, s - (shadowFactor * 15)));

    // Lightness: reducir según el nivel de sombra
    let l = baseHsl.l * (1 - shadowFactor * 0.7);
    l = Math.max(5, l); // Mínimo 5% para no ser negro puro

    return { h, s, l };
}

/**
 * Interpolar entre dos hues
 */
function interpolateHue(hue1, hue2, factor) {
    // Encontrar la ruta más corta en el círculo de color
    let diff = hue2 - hue1;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    return (hue1 + diff * factor + 360) % 360;
}

/**
 * Obtener nombre del nivel de sombra
 */
function getShadeName(level) {
    const names = [
        'Sombra Ligera',
        'Sombra Media-Ligera',
        'Sombra Media',
        'Sombra Profunda',
        'Sombra Muy Profunda'
    ];
    return names[level] || `Sombra ${level + 1}`;
}

/**
 * Obtener uso sugerido para cada nivel
 */
function getShadeUsage(level) {
    const usages = [
        'Bordes suaves, transiciones',
        'Pliegues de tela, volumen sutil',
        'Sombras principales',
        'Áreas sin luz directa',
        'Grietas, huecos, oclusión'
    ];
    return usages[level] || '';
}

/**
 * Analizar el color base
 */
export function analyzeColor(hex) {
    const hsl = hexToHsl(hex);
    const rgb = hexToRgb(hex);

    return {
        hex,
        rgb,
        hsl,
        temperature: getColorTemperature(hsl.h),
        brightness: getLuminance(rgb),
        suggestions: getColorSuggestions(hsl)
    };
}

/**
 * Determinar si el color es cálido o frío
 */
function getColorTemperature(hue) {
    // Colores cálidos: 0-60 y 300-360 (rojos, naranjas, amarillos)
    // Colores fríos: 150-270 (verdes azulados, azules, violetas)
    if ((hue >= 0 && hue <= 60) || (hue >= 300 && hue <= 360)) {
        return 'cálido';
    } else if (hue >= 150 && hue <= 270) {
        return 'frío';
    }
    return 'neutro';
}

/**
 * Calcular luminancia relativa
 */
function getLuminance(rgb) {
    // Fórmula de luminancia percibida
    return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
}

/**
 * Sugerencias basadas en el color
 */
function getColorSuggestions(hsl) {
    const suggestions = [];

    if (hsl.s < 20) {
        suggestions.push('Color muy desaturado. Las sombras serán sutiles.');
    }
    if (hsl.l > 80) {
        suggestions.push('Color muy claro. Considera usar sombras con más contraste.');
    }
    if (hsl.l < 20) {
        suggestions.push('Color muy oscuro. Las sombras pueden no ser visibles.');
    }

    return suggestions;
}

export default {
    generateShadePalette,
    analyzeColor,
    LIGHT_CONFIGS
};
