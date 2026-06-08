import React, { useState, useCallback } from 'react';
import ColorPicker from './components/ColorPicker/ColorPicker';
import PaletteDisplay from './components/PaletteDisplay/PaletteDisplay';
import { generateShadePalette } from './utils/shadeGenerator';
import './App.css';

/**
 * Generador de Paletas de Sombras
 *
 * Input: Color base + Tipo de luz
 * Output: 5 tonos de sombra para ese color
 */
function App() {
    const [baseColor, setBaseColor] = useState('#3498db');
    const [lightType, setLightType] = useState('neutral');
    const [palette, setPalette] = useState([]);

    const lightTypes = [
        { id: 'warm', name: 'Luz Cálida', description: 'Tonos amarillos/naranjas' },
        { id: 'cool', name: 'Luz Fría', description: 'Tonos azules' },
        { id: 'neutral', name: 'Luz Neutra', description: 'Sin tinte' },
        { id: 'sunset', name: 'Atardecer', description: 'Tonos rojizos' },
        { id: 'moonlight', name: 'Luz de Luna', description: 'Tonos azul-violeta' }
    ];

    const handleGenerate = useCallback(() => {
        const newPalette = generateShadePalette(baseColor, lightType);
        setPalette(newPalette);
    }, [baseColor, lightType]);

    return (
        <div className="app">
            <header className="header">
                <h1>🎨 Generador de Paletas de Sombras</h1>
                <p>Genera tonos de sombra realistas según el tipo de iluminación</p>
            </header>

            <main className="main">
                <section className="controls">
                    <div className="control-group">
                        <label>Color Base</label>
                        <ColorPicker
                            color={baseColor}
                            onChange={setBaseColor}
                        />
                    </div>

                    <div className="control-group">
                        <label>Tipo de Luz</label>
                        <div className="light-types">
                            {lightTypes.map(type => (
                                <button
                                    key={type.id}
                                    className={`light-type-btn ${lightType === type.id ? 'active' : ''}`}
                                    onClick={() => setLightType(type.id)}
                                    title={type.description}
                                >
                                    {type.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button className="generate-btn" onClick={handleGenerate}>
                        ✨ Generar Paleta
                    </button>
                </section>

                <section className="results">
                    <h2>Paleta Generada</h2>
                    <PaletteDisplay palette={palette} baseColor={baseColor} />

                    {palette.length > 0 && (
                        <div className="explanation">
                            <h3>¿Por qué estos colores?</h3>
                            <p>
                                Las sombras no son simplemente el color base más oscuro.
                                Dependiendo del tipo de luz, las sombras adquieren diferentes tintes:
                            </p>
                            <ul>
                                <li><strong>Luz cálida:</strong> Las sombras tienden a ser más azuladas (complementario)</li>
                                <li><strong>Luz fría:</strong> Las sombras tienden a ser más cálidas</li>
                                <li><strong>Atardecer:</strong> Sombras violetas y púrpuras</li>
                            </ul>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
