# 🎨 Generador de Paletas de Sombras

Genera paletas de colores de sombra realistas basadas en teoría del color e iluminación.

## Características

- ✅ Selector de color base (HEX/HSL/RGB)
- ✅ 5 tipos de iluminación (cálida, fría, neutra, atardecer, luz de luna)
- ✅ 5 niveles de sombra por paleta
- ✅ Explicación de por qué cada color
- ✅ Exportar como CSS/SCSS/JSON

## Instalación

```bash
npm install
npm run dev
```

## Uso

1. Selecciona un color base
2. Elige el tipo de iluminación
3. Click en "Generar Paleta"
4. Copia los colores resultantes

## Algoritmo

Las sombras no son simplemente "el color más oscuro". Dependiendo de la luz:

- **Luz cálida (sol)**: Sombras tienden a azul (complementario)
- **Luz fría (cielo nublado)**: Sombras tienden a cálido
- **Atardecer**: Sombras violetas/púrpuras

## Tecnologías

- React + Vite
- Algoritmos de conversión HSL/RGB/HEX
- Teoría del color aplicada
