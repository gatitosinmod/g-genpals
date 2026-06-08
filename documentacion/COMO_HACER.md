# 📚 Guía: Generador de Paletas de Sombras

## Teoría del Color para Sombras

### Concepto Clave

Las sombras NO son simplemente el color base más oscuro.
Las sombras adquieren el color COMPLEMENTARIO de la fuente de luz.

```
Luz amarilla (sol) → Sombras azuladas
Luz azul (cielo) → Sombras anaranjadas
Luz roja (atardecer) → Sombras verdes/cyan
```

### Modelo HSL

Usamos HSL porque es más intuitivo para manipular colores:

- **H** (Hue): El tono (0-360°, círculo cromático)
- **S** (Saturation): Qué tan vivo es el color (0-100%)
- **L** (Lightness): Qué tan claro/oscuro (0-100%)

### Algoritmo de Sombras

```javascript
function generateShade(baseColor, lightType, depth) {
    // 1. Convertir a HSL
    let hsl = hexToHsl(baseColor);

    // 2. Ajustar Hue según tipo de luz
    if (lightType === 'warm') {
        hsl.h = (hsl.h + 10) % 360;  // Mover hacia azul
    }

    // 3. Reducir Lightness según profundidad
    hsl.l = hsl.l * (1 - depth * 0.7);

    // 4. Reducir Saturation ligeramente
    hsl.s = hsl.s - (depth * 15);

    return hslToHex(hsl);
}
```

## Implementación React

### Componente Principal

```jsx
function App() {
    const [baseColor, setBaseColor] = useState('#3498db');
    const [lightType, setLightType] = useState('neutral');
    const [palette, setPalette] = useState([]);

    const handleGenerate = () => {
        const newPalette = generateShadePalette(baseColor, lightType);
        setPalette(newPalette);
    };

    return (
        <div>
            <ColorPicker value={baseColor} onChange={setBaseColor} />
            <LightTypeSelector value={lightType} onChange={setLightType} />
            <button onClick={handleGenerate}>Generar</button>
            <PaletteDisplay palette={palette} />
        </div>
    );
}
```

### Conversión de Colores

```javascript
// HEX a RGB
function hexToRgb(hex) {
    const num = parseInt(hex.slice(1), 16);
    return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
    };
}

// RGB a HSL
function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
}
```

## Tips

1. **Nunca usar negro puro** para sombras, siempre tiene algo de color
2. **Las sombras más profundas** tienen menos saturación
3. **El borde de la sombra** (penumbra) es más suave que el centro
4. **Considera el ambiente**: no solo la luz directa afecta las sombras
