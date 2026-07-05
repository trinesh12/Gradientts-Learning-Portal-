/**
 * Gradientts Learning Portal - LMS Dynamic Visualization Mapper
 * Centrally maps all 119 course lessons to their respective visualizations.
 * For lessons with notebook/README/asset drawings, it references the PNG files.
 * For other conceptual lessons, it generates highly polished, responsive SVG diagrams.
 */

// Helper to generate a unique Figure Number based on Lesson ID
function getFigureNumber(lessonId) {
    const match = lessonId.match(/lesson-(\d+)-(\d+)/);
    return match ? `${match[1]}.${match[2]}` : '0.0';
}

// ==========================================
// SVG DIAGRAM GENERATORS (Premium & Responsive)
// ==========================================

function makeFeatureGridSVG() {
    return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <defs>
            <linearGradient id="gridGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.15"/>
                <stop offset="100%" stop-color="var(--secondary)" stop-opacity="0.05"/>
            </linearGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
            </marker>
        </defs>
        
        <!-- Table Representation -->
        <text x="50" y="40" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-heading)">Raw Observation Table</text>
        <rect x="50" y="55" width="200" height="130" rx="6" fill="url(#gridGrad)" stroke="var(--border-color)" stroke-width="1.5"/>
        
        <line x1="50" y1="85" x2="250" y2="85" stroke="var(--border-color)" stroke-width="1.5"/>
        <line x1="116" y1="55" x2="116" y2="185" stroke="var(--border-color)"/>
        <line x1="183" y1="55" x2="183" y2="185" stroke="var(--border-color)"/>
        
        <text x="83" y="75" fill="var(--text-muted)" font-size="11" font-weight="600" text-anchor="middle">Bedrooms</text>
        <text x="149" y="75" fill="var(--text-muted)" font-size="11" font-weight="600" text-anchor="middle">Sq Ft</text>
        <text x="216" y="75" fill="var(--text-muted)" font-size="11" font-weight="600" text-anchor="middle">Age (Yrs)</text>
        
        <text x="83" y="110" fill="var(--text-primary)" font-size="12" text-anchor="middle">3</text>
        <text x="149" y="110" fill="var(--text-primary)" font-size="12" text-anchor="middle">1,500</text>
        <text x="216" y="110" fill="var(--text-primary)" font-size="12" text-anchor="middle">10</text>
        
        <text x="83" y="140" fill="var(--text-primary)" font-size="12" text-anchor="middle">4</text>
        <text x="149" y="140" fill="var(--text-primary)" font-size="12" text-anchor="middle">2,200</text>
        <text x="216" y="140" fill="var(--text-primary)" font-size="12" text-anchor="middle">5</text>

        <text x="83" y="170" fill="var(--text-primary)" font-size="12" text-anchor="middle">2</text>
        <text x="149" y="170" fill="var(--text-primary)" font-size="12" text-anchor="middle">950</text>
        <text x="216" y="170" fill="var(--text-primary)" font-size="12" text-anchor="middle">18</text>

        <!-- Mapping Arrow -->
        <path d="M 280 120 L 330 120" stroke="var(--primary)" stroke-width="2.5" marker-end="url(#arrow)" stroke-dasharray="2"/>
        <text x="305" y="105" fill="var(--primary)" font-size="11" font-weight="700" text-anchor="middle">Vectorize</text>

        <!-- Feature Vector -->
        <text x="360" y="40" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-heading)">Numeric Feature Matrix</text>
        
        <text x="375" y="90" fill="var(--text-muted)" font-size="12" font-family="var(--font-mono)">Row 1 Vector (x₁):</text>
        <rect x="375" y="105" width="170" height="40" rx="6" fill="var(--primary)" fill-opacity="0.1" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="460" y="130" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-mono)" text-anchor="middle">[ 3, 1500, 10 ]ᵀ</text>
        
        <text x="460" y="180" fill="var(--text-muted)" font-size="12" font-weight="600" text-anchor="middle">X ∈ ℝ^(n × d)   (3 × 3 Matrix)</text>
    </svg>`;
}

function makeCoordinateAxesSVG(dim) {
    if (dim === 1) {
        return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
            <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
                </marker>
            </defs>
            <text x="50" y="40" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-heading)">1-Dimensional Coordinate Space (Line)</text>
            <line x1="80" y1="120" x2="520" y2="120" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow)"/>
            
            <!-- Ticks -->
            <line x1="150" y1="110" x2="150" y2="130" stroke="var(--border-color)" stroke-width="1.5"/>
            <text x="150" y="150" fill="var(--text-muted)" font-size="11" text-anchor="middle">-5</text>
            
            <line x1="300" y1="105" x2="300" y2="135" stroke="var(--text-primary)" stroke-width="2"/>
            <text x="300" y="150" fill="var(--text-primary)" font-size="12" font-weight="700" text-anchor="middle">0 (Origin)</text>
            
            <line x1="450" y1="110" x2="450" y2="130" stroke="var(--border-color)" stroke-width="1.5"/>
            <text x="450" y="150" fill="var(--text-muted)" font-size="11" text-anchor="middle">5</text>

            <!-- Point -->
            <circle cx="390" cy="120" r="7" fill="var(--primary)" stroke="var(--text-primary)" stroke-width="2"/>
            <text x="390" y="95" fill="var(--primary)" font-size="13" font-weight="700" text-anchor="middle">Point x = 3</text>
        </svg>`;
    } else if (dim === 2) {
        return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
            <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
                </marker>
            </defs>
            <text x="50" y="35" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-heading)">2-Dimensional Coordinate Space (Plane)</text>
            
            <!-- Axes -->
            <line x1="120" y1="190" x2="480" y2="190" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow)"/>
            <text x="495" y="195" fill="var(--text-muted)" font-size="12" font-weight="600">Feature X₁</text>
            
            <line x1="150" y1="210" x2="150" y2="55" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow)"/>
            <text x="150" y="40" fill="var(--text-muted)" font-size="12" font-weight="600" text-anchor="middle">Feature X₂</text>
            
            <!-- Grid Lines -->
            <line x1="250" y1="190" x2="250" y2="60" stroke="var(--border-color)" stroke-dasharray="3"/>
            <line x1="150" y1="100" x2="380" y2="100" stroke="var(--border-color)" stroke-dasharray="3"/>

            <!-- Origin -->
            <circle cx="150" cy="190" r="4" fill="var(--text-primary)"/>
            <text x="135" y="205" fill="var(--text-muted)" font-size="11">0</text>

            <!-- Point -->
            <circle cx="250" cy="100" r="7" fill="var(--primary)" stroke="var(--text-primary)" stroke-width="2"/>
            <text x="260" y="85" fill="var(--primary)" font-size="13" font-weight="700">Point x = (3, 4)</text>
            
            <text x="250" y="205" fill="var(--text-muted)" font-size="11" text-anchor="middle">3</text>
            <text x="130" y="104" fill="var(--text-muted)" font-size="11" text-anchor="right">4</text>
        </svg>`;
    } else {
        // 3D Coordinate Grid
        return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
            <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
                </marker>
            </defs>
            <text x="50" y="30" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-heading)">3-Dimensional Coordinate Space (Volume)</text>
            
            <!-- Axes (Isometric layout) -->
            <!-- Z Axis -->
            <line x1="300" y1="130" x2="300" y2="40" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow)"/>
            <text x="300" y="28" fill="var(--text-muted)" font-size="12" font-weight="600" text-anchor="middle">X₃ (Height)</text>
            
            <!-- X Axis -->
            <line x1="300" y1="130" x2="450" y2="200" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow)"/>
            <text x="465" y="212" fill="var(--text-muted)" font-size="12" font-weight="600">X₁ (Width)</text>
            
            <!-- Y Axis -->
            <line x1="300" y1="130" x2="160" y2="195" stroke="var(--text-muted)" stroke-width="2" marker-end="url(#arrow)"/>
            <text x="145" y="208" fill="var(--text-muted)" font-size="12" font-weight="600" text-anchor="middle">X₂ (Depth)</text>
            
            <!-- Point and projection lines -->
            <line x1="380" y1="167" x2="380" y2="97" stroke="var(--border-color)" stroke-dasharray="3"/>
            <line x1="300" y1="130" x2="380" y2="167" stroke="var(--border-color)" stroke-dasharray="3"/>
            <line x1="380" y1="97" x2="300" y2="60" stroke="var(--border-color)" stroke-dasharray="3"/>

            <circle cx="380" cy="97" r="7" fill="var(--primary)" stroke="var(--text-primary)" stroke-width="2"/>
            <text x="390" y="93" fill="var(--primary)" font-size="13" font-weight="700">Point x = (x₁, x₂, x₃)</text>
        </svg>`;
    }
}

function makeClusterPlotSVG(type) {
    const isSupervised = (type === 'supervised');
    return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
            </marker>
        </defs>
        <text x="40" y="30" fill="var(--text-primary)" font-size="14" font-weight="700" font-family="var(--font-heading)">
            ${isSupervised ? 'Supervised LDA (Maximize Class Separation)' : 'Unsupervised PCA (Maximize Global Variance)'}
        </text>
        
        <!-- Y Axis -->
        <line x1="80" y1="200" x2="80" y2="50" stroke="var(--text-muted)" stroke-dasharray="2"/>
        <!-- X Axis -->
        <line x1="80" y1="200" x2="520" y2="200" stroke="var(--text-muted)" stroke-dasharray="2"/>

        <!-- Cluster 1 (Red/Primary-like dots) -->
        <circle cx="160" cy="100" r="5" fill="#EF4444" opacity="0.8"/>
        <circle cx="180" cy="90" r="5" fill="#EF4444" opacity="0.8"/>
        <circle cx="170" cy="115" r="5" fill="#EF4444" opacity="0.8"/>
        <circle cx="150" cy="120" r="5" fill="#EF4444" opacity="0.8"/>
        <circle cx="190" cy="105" r="5" fill="#EF4444" opacity="0.8"/>
        
        <!-- Cluster 2 (Blue/Secondary-like dots) -->
        <circle cx="340" cy="140" r="5" fill="#3B82F6" opacity="0.8"/>
        <circle cx="360" cy="150" r="5" fill="#3B82F6" opacity="0.8"/>
        <circle cx="330" cy="160" r="5" fill="#3B82F6" opacity="0.8"/>
        <circle cx="350" cy="125" r="5" fill="#3B82F6" opacity="0.8"/>
        <circle cx="370" cy="135" r="5" fill="#3B82F6" opacity="0.8"/>

        <!-- Cluster 3 (Green/Success-like dots) -->
        <circle cx="430" cy="85" r="5" fill="#22C55E" opacity="0.8"/>
        <circle cx="450" cy="95" r="5" fill="#22C55E" opacity="0.8"/>
        <circle cx="420" cy="105" r="5" fill="#22C55E" opacity="0.8"/>
        <circle cx="460" cy="75" r="5" fill="#22C55E" opacity="0.8"/>
        <circle cx="440" cy="110" r="5" fill="#22C55E" opacity="0.8"/>

        ${isSupervised ? `
            <!-- LDA Separating Boundaries (Linear Discriminants) -->
            <line x1="260" y1="50" x2="260" y2="200" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4"/>
            <line x1="395" y1="50" x2="395" y2="200" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4"/>
            <text x="265" y="65" fill="#F59E0B" font-size="10" font-weight="700">LD Boundary 1</text>
            <text x="400" y="65" fill="#F59E0B" font-size="10" font-weight="700">LD Boundary 2</text>
            
            <text x="500" y="160" fill="var(--text-muted)" font-size="11" text-anchor="end">LDA uses class labels y</text>
            <text x="500" y="175" fill="var(--text-muted)" font-size="11" text-anchor="end">to ensure clean separability</text>
        ` : `
            <!-- PCA Projection Line (Direction of Max Variance) -->
            <line x1="100" y1="125" x2="490" y2="125" stroke="var(--primary)" stroke-width="2.5"/>
            <text x="480" y="115" fill="var(--primary)" font-size="11" font-weight="700" text-anchor="end">PC1 (Direction of Max Variance)</text>
            
            <text x="500" y="160" fill="var(--text-muted)" font-size="11" text-anchor="end">PCA ignores class labels y</text>
            <text x="500" y="175" fill="var(--text-muted)" font-size="11" text-anchor="end">Focuses purely on data spread</text>
        `}
    </svg>`;
}

function makeCurseOfDimSVG() {
    return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <!-- 2D Space Density -->
        <g transform="translate(60, 50)">
            <rect x="0" y="0" width="130" height="130" fill="var(--primary)" fill-opacity="0.05" stroke="var(--border-color)" stroke-width="1.5"/>
            <!-- Points evenly distributed -->
            <circle cx="20" cy="20" r="4" fill="var(--primary)"/>
            <circle cx="40" cy="50" r="4" fill="var(--primary)"/>
            <circle cx="30" cy="80" r="4" fill="var(--primary)"/>
            <circle cx="90" cy="30" r="4" fill="var(--primary)"/>
            <circle cx="110" cy="70" r="4" fill="var(--primary)"/>
            <circle cx="70" cy="110" r="4" fill="var(--primary)"/>
            <circle cx="10" cy="110" r="4" fill="var(--primary)"/>
            <circle cx="50" cy="20" r="4" fill="var(--primary)"/>
            <circle cx="80" cy="80" r="4" fill="var(--primary)"/>
            
            <text x="65" y="150" fill="var(--text-primary)" font-size="12" font-weight="700" text-anchor="middle">Low Dimensions (Dense)</text>
            <text x="65" y="165" fill="var(--text-muted)" font-size="10" text-anchor="middle">Points are close, patterns clear</text>
        </g>

        <!-- Dimensionality scaling arrow -->
        <path d="M 270 115 L 330 115" stroke="var(--warning)" stroke-width="2.5" marker-end="url(#arrow)" stroke-dasharray="2"/>
        <text x="300" y="100" fill="var(--warning)" font-size="10" font-weight="700" text-anchor="middle">Dimension Scaling</text>

        <!-- High 3D+ Space Sparsity representation -->
        <g transform="translate(380, 50)">
            <rect x="0" y="0" width="130" height="130" fill="var(--primary)" fill-opacity="0.05" stroke="var(--border-color)" stroke-width="1.5"/>
            <!-- Points pushed to the border/corners -->
            <circle cx="5" cy="5" r="4" fill="var(--primary)"/>
            <circle cx="125" cy="5" r="4" fill="var(--primary)"/>
            <circle cx="5" cy="125" r="4" fill="var(--primary)"/>
            <circle cx="125" cy="125" r="4" fill="var(--primary)"/>
            <circle cx="10" cy="65" r="4" fill="var(--primary)"/>
            <circle cx="120" cy="65" r="4" fill="var(--primary)"/>
            <circle cx="65" cy="10" r="4" fill="var(--primary)"/>
            <circle cx="65" cy="120" r="4" fill="var(--primary)"/>
            
            <!-- Empty center representation -->
            <circle cx="65" cy="65" r="30" stroke="var(--danger)" stroke-width="1" stroke-dasharray="3" fill="var(--danger)" fill-opacity="0.05"/>
            <text x="65" y="69" fill="var(--danger)" font-size="8" font-weight="700" text-anchor="middle">Empty Center</text>

            <text x="65" y="150" fill="var(--text-primary)" font-size="12" font-weight="700" text-anchor="middle">High Dimensions (Sparse)</text>
            <text x="65" y="165" fill="var(--text-muted)" font-size="10" text-anchor="middle">Points isolate at corners/crust</text>
        </g>
    </svg>`;
}

function makeFlowchartSVG(steps) {
    const width = 600;
    const height = 130;
    const boxWidth = 90;
    const boxHeight = 50;
    const startY = (height - boxHeight) / 2;
    const gap = (width - boxWidth * steps.length) / (steps.length + 1);
    
    let svg = `<svg viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 10px;">
        <defs>
            <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.2"/>
                <stop offset="100%" stop-color="var(--secondary)" stop-opacity="0.05"/>
            </linearGradient>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-muted)"/>
            </marker>
        </defs>`;
        
    steps.forEach((step, i) => {
        const x = gap + i * (boxWidth + gap);
        // Draw Box
        svg += `
        <rect x="${x}" y="${startY}" width="${boxWidth}" height="${boxHeight}" rx="6" fill="url(#boxGrad)" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="${x + boxWidth/2}" y="${startY + boxHeight/2 + 4}" fill="var(--text-primary)" font-size="10" font-weight="700" font-family="var(--font-heading)" text-anchor="middle">${step}</text>`;
        
        // Draw Arrow if not last
        if (i < steps.length - 1) {
            const arrowX1 = x + boxWidth;
            const arrowX2 = gap + (i + 1) * (boxWidth + gap);
            const arrowY = startY + boxHeight / 2;
            svg += `
            <line x1="${arrowX1}" y1="${arrowY}" x2="${arrowX2}" y2="${arrowY}" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="3" marker-end="url(#arrow)"/>`;
        }
    });
    
    svg += `</svg>`;
    return svg;
}

function makeNetworkSVG(layers) {
    const width = 600;
    const height = 240;
    const layerGap = width / (layers.length + 1);
    const nodeRadius = 9;
    
    let svg = `<svg viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">`;
    
    // Compute positions
    const positions = [];
    layers.forEach((nodesCount, layerIdx) => {
        const x = layerGap * (layerIdx + 1);
        const yGap = height / (nodesCount + 1);
        const layerNodes = [];
        for (let i = 0; i < nodesCount; i++) {
            layerNodes.push({ x, y: yGap * (i + 1) });
        }
        positions.push(layerNodes);
    });
    
    // Draw Connections (weights)
    for (let l = 0; l < positions.length - 1; l++) {
        const currLayer = positions[l];
        const nextLayer = positions[l+1];
        currLayer.forEach(n1 => {
            nextLayer.forEach(n2 => {
                svg += `<line x1="${n1.x}" y1="${n1.y}" x2="${n2.x}" y2="${n2.y}" stroke="var(--border-color)" stroke-width="0.8" stroke-opacity="0.5" />`;
            });
        });
    }
    
    // Draw Nodes
    positions.forEach((layerNodes, l) => {
        let fillColor = "var(--primary)";
        let label = "";
        
        if (l === 0) {
            fillColor = "var(--secondary)"; // Input
            label = "Input Layer";
        } else if (l === positions.length - 1) {
            fillColor = "var(--accent)"; // Output
            label = "Output Layer";
        } else if (layerNodes.length === Math.min(...layers.slice(1, -1))) {
            fillColor = "var(--success)"; // Bottleneck/Latent
            label = "Latent (z)";
        } else {
            label = `Hidden L${l}`;
        }
        
        // Layer Label
        svg += `<text x="${layerNodes[0].x}" y="30" fill="var(--text-muted)" font-size="10" font-weight="700" text-anchor="middle">${label}</text>`;
        
        layerNodes.forEach(node => {
            svg += `<circle cx="${node.x}" cy="${node.y}" r="${nodeRadius}" fill="${fillColor}" stroke="var(--text-primary)" stroke-width="1.5" />`;
        });
    });
    
    svg += `</svg>`;
    return svg;
}

function makeSVDMatrixSVG() {
    return `<svg viewBox="0 0 600 220" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <defs>
            <linearGradient id="mGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.15"/>
                <stop offset="100%" stop-color="var(--secondary)" stop-opacity="0.05"/>
            </linearGradient>
        </defs>
        
        <!-- X Matrix -->
        <rect x="50" y="60" width="80" height="100" rx="4" fill="url(#mGrad)" stroke="var(--border-color)" stroke-width="1.5"/>
        <text x="90" y="115" fill="var(--text-primary)" font-size="16" font-weight="700" text-anchor="middle">X</text>
        <text x="90" y="180" fill="var(--text-muted)" font-size="11" text-anchor="middle">n × d</text>

        <!-- Equals -->
        <text x="160" y="118" fill="var(--text-primary)" font-size="24" font-weight="700" text-anchor="middle">=</text>

        <!-- U Matrix -->
        <rect x="190" y="60" width="80" height="100" rx="4" fill="var(--primary)" fill-opacity="0.08" stroke="var(--primary)" stroke-width="1.5"/>
        <text x="230" y="115" fill="var(--primary)" font-size="16" font-weight="700" text-anchor="middle">U</text>
        <text x="230" y="180" fill="var(--text-muted)" font-size="11" text-anchor="middle">n × n</text>

        <!-- Sigma Matrix -->
        <rect x="290" y="60" width="80" height="80" rx="4" fill="var(--success)" fill-opacity="0.08" stroke="var(--success)" stroke-width="1.5"/>
        <!-- Diagonal line representing eigenvalues -->
        <line x1="290" y1="60" x2="370" y2="140" stroke="var(--success)" stroke-width="2" stroke-dasharray="2"/>
        <text x="330" y="105" fill="var(--success)" font-size="18" font-weight="700" text-anchor="middle">Σ</text>
        <text x="330" y="180" fill="var(--text-muted)" font-size="11" text-anchor="middle">n × d</text>

        <!-- V^T Matrix -->
        <rect x="390" y="60" width="100" height="60" rx="4" fill="var(--accent)" fill-opacity="0.08" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="440" y="95" fill="var(--accent)" font-size="16" font-weight="700" text-anchor="middle">Vᵀ</text>
        <text x="440" y="180" fill="var(--text-muted)" font-size="11" text-anchor="middle">d × d</text>

        <!-- Explanatory math legends -->
        <text x="50" y="35" fill="var(--text-primary)" font-size="13" font-weight="700">Singular Value Decomposition Factorization</text>
    </svg>`;
}

function makeRadarChartSVG() {
    return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <!-- Radar Grid -->
        <circle cx="300" cy="120" r="30" stroke="var(--border-color)" stroke-width="0.75"/>
        <circle cx="300" cy="120" r="60" stroke="var(--border-color)" stroke-width="0.75"/>
        <circle cx="300" cy="120" r="90" stroke="var(--border-color)" stroke-width="0.75"/>
        
        <!-- Axis lines -->
        <!-- Speed -->
        <line x1="300" y1="120" x2="300" y2="20" stroke="var(--border-color)" stroke-width="0.75"/>
        <text x="300" y="15" fill="var(--text-primary)" font-size="10" font-weight="700" text-anchor="middle">Training Speed</text>
        
        <!-- Global Structure -->
        <line x1="300" y1="120" x2="395" y2="175" stroke="var(--border-color)" stroke-width="0.75"/>
        <text x="405" y="185" fill="var(--text-primary)" font-size="10" font-weight="700">Global Structure</text>
        
        <!-- Local Structure -->
        <line x1="300" y1="120" x2="205" y2="175" stroke="var(--border-color)" stroke-width="0.75"/>
        <text x="195" y="185" fill="var(--text-primary)" font-size="10" font-weight="700" text-anchor="end">Local Structure</text>

        <!-- PCA Polygon (Fast, Global-focused) -->
        <polygon points="300,30 380,166 220,130" fill="var(--primary)" fill-opacity="0.25" stroke="var(--primary)" stroke-width="2"/>
        <text x="240" y="85" fill="var(--primary)" font-size="10" font-weight="700">PCA</text>

        <!-- UMAP Polygon (Balanced, Local & Global) -->
        <polygon points="300,60 365,158 200,165" fill="var(--success)" fill-opacity="0.25" stroke="var(--success)" stroke-width="2"/>
        <text x="220" y="155" fill="var(--success)" font-size="10" font-weight="700">UMAP</text>
        
        <!-- t-SNE Polygon (Slow, Local-focused) -->
        <polygon points="300,105 315,128 120,215" fill="var(--accent)" fill-opacity="0.15" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="2"/>
    </svg>`;
}

function makedecisionBoundarySVG() {
    return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <!-- Chart frame -->
        <rect x="80" y="40" width="440" height="150" fill="var(--bg-primary)" stroke="var(--border-color)" stroke-width="1.5"/>
        
        <!-- Non-linear boundaries (nested curved regions) -->
        <!-- Class A Region (Left) -->
        <path d="M 80 40 Q 200 120 80 190 Z" fill="var(--primary)" fill-opacity="0.1"/>
        <circle cx="120" cy="80" r="5" fill="var(--primary)"/>
        <circle cx="110" cy="120" r="5" fill="var(--primary)"/>
        <circle cx="140" cy="100" r="5" fill="var(--primary)"/>
        
        <!-- Class B Region (Middle) -->
        <path d="M 220 40 Q 320 180 420 40 Z" fill="var(--secondary)" fill-opacity="0.1"/>
        <circle cx="320" cy="80" r="5" fill="var(--secondary)"/>
        <circle cx="300" cy="110" r="5" fill="var(--secondary)"/>
        <circle cx="340" cy="110" r="5" fill="var(--secondary)"/>

        <!-- LDA Linear boundaries overlay (showing how it cuts through them poorly) -->
        <line x1="210" y1="40" x2="210" y2="190" stroke="var(--danger)" stroke-width="2"/>
        <line x1="390" y1="40" x2="390" y2="190" stroke="var(--danger)" stroke-width="2"/>
        
        <text x="215" y="55" fill="var(--danger)" font-size="9" font-weight="700">LDA Boundary 1</text>
        <text x="395" y="55" fill="var(--danger)" font-size="9" font-weight="700">LDA Boundary 2</text>
        
        <text x="50" y="30" fill="var(--text-primary)" font-size="13" font-weight="700">Linear Decision Boundary Limits (Concentric Classes)</text>
    </svg>`;
}

function makeCurvedManifoldSVG() {
    return `<svg viewBox="0 0 600 240" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:auto; border: 1px solid var(--border-color); border-radius: var(--border-radius-sm); background: var(--bg-secondary); padding: 15px;">
        <!-- Left: Curved coordinate space -->
        <text x="40" y="35" fill="var(--text-primary)" font-size="13" font-weight="700">Curved High-Dim Manifold</text>
        <path d="M 60 160 Q 150 60 240 160" stroke="var(--primary)" stroke-width="3" fill="none"/>
        <circle cx="95" cy="120" r="5" fill="var(--secondary)"/>
        <circle cx="150" cy="110" r="5" fill="var(--secondary)"/>
        <circle cx="205" cy="120" r="5" fill="var(--secondary)"/>

        <!-- Flattening Transform arrow -->
        <path d="M 270 120 L 330 120" stroke="var(--success)" stroke-width="2" marker-end="url(#arrow)" stroke-dasharray="2"/>
        <text x="300" y="105" fill="var(--success)" font-size="10" font-weight="700" text-anchor="middle">Neural Layers</text>

        <!-- Right: Flattened projection -->
        <text x="360" y="35" fill="var(--text-primary)" font-size="13" font-weight="700">Unrolled Latent Space</text>
        <line x1="380" y1="130" x2="540" y2="130" stroke="var(--primary)" stroke-width="3"/>
        <circle cx="410" cy="130" r="5" fill="var(--secondary)"/>
        <circle cx="460" cy="130" r="5" fill="var(--secondary)"/>
        <circle cx="510" cy="130" r="5" fill="var(--secondary)"/>
    </svg>`;
}


// ==========================================
// CENTRAL REGISTRY MAP DATABASE (119 Lessons)
// ==========================================

const visualizationMap = {
    // ==========================================
    // MODULE 1: Foundations of Dimensionality Reduction
    // ==========================================
    'lesson-1-1': {
        image: makeFeatureGridSVG(),
        title: "Feature Vector Extraction Map",
        caption: "Numeric Feature Vector Extraction. Observe how continuous (square footage) and discrete (bedrooms) observation metrics are collected and formatted into structured mathematical vector formats."
    },
    'lesson-1-2': {
        image: makeCoordinateAxesSVG(3),
        title: "Coordinate Space Dimensionality",
        caption: "Geometric Representation of Coordinates. Observe how each feature acts as a perpendicular coordinate axis, expanding the dimensionality and volume of the metric space."
    },
    'lesson-1-3': {
        image: makeCoordinateAxesSVG(2),
        title: "Feature Space Euclidean Distance",
        caption: "Euclidean Distance Metric space. Observe how similarity between data points corresponds directly to their spatial proximity, computed via the Pythagorean coordinate differences."
    },
    'lesson-1-4': {
        image: makeCurseOfDimSVG(),
        title: "High-Dimensional Data Sparsity (Curse of Dimensionality)",
        caption: "The Curse of Dimensionality. Observe how scaling dimensions causes data points to migrate toward outer corners and boundaries, leaving the center of the space empty."
    },
    'lesson-1-5': {
        image: makeFlowchartSVG(['Correlated columns', 'Find Covariance', 'Merge Redundancies']),
        title: "Information Redundancy Collapse",
        caption: "Information Redundancy Reduction. Observe how highly correlated features (carrying overlapping signal data) are collapsed into a single mathematical coordinate."
    },
    'lesson-1-6': {
        image: 'pca_tsne_umap_comparison.png',
        title: "Linear vs Non-Linear Projection Space Mapping",
        caption: "Algorithm Comparison Matrix. Observe how linear PCA projects data onto flat planes, whereas non-linear t-SNE and UMAP map along curved manifold paths."
    },
    'lesson-1-7': {
        image: makeClusterPlotSVG('supervised'),
        title: "Supervised LDA vs Unsupervised PCA Projections",
        caption: "Class Separation Projections. Observe how supervised LDA projects along directions maximizing class distance, while unsupervised PCA focuses purely on maximum variance spread."
    },
    'lesson-1-8': {
        image: makeFlowchartSVG(['Raw Features', 'Select Subsets', 'Feature Extraction']),
        title: "Feature Selection vs Feature Extraction pipelines",
        caption: "Feature Processing Pathways. Observe how feature selection keeps a subset of the original variables, while feature extraction constructs entirely new coordinate axes."
    },
    'lesson-1-9': {
        image: makeFlowchartSVG(['Original Data', 'Compression Model', 'Reduced Code', 'Reconstructed Output']),
        title: "Typical Dimensionality Reduction pipeline",
        caption: "Data Compression Pipeline. Observe how raw dimensions are mapped down to a bottleneck representation and subsequently expanded back to check for reconstruction errors."
    },
    'lesson-1-10': {
        image: makeFlowchartSVG(['Standardize', 'Eigen/SVD Decomp', 'Sort & Filter', 'Project Data']),
        title: "Dimensionality Reduction Workflow stages",
        caption: "Standard Execution Pipeline. Observe the sequential workflow from standard scaling and covariance analysis to singular value decomposition and coordinate mapping."
    },

    // ==========================================
    // MODULE 2: Principal Component Analysis (PCA)
    // ==========================================
    'lesson-2-1': {
        image: makeClusterPlotSVG('unsupervised'),
        title: "PCA Eigenvector Rotation",
        caption: "PCA Coordinate Axis Rotation. Observe how the first principal component (PC1) aligns with the direction of maximum variance, and PC2 sits orthogonal (perpendicular) to it."
    },
    'lesson-2-2': {
        image: makeCoordinateAxesSVG(3),
        title: "3D to 2D Projection Space Casting",
        caption: "Shadow Cast Analogy. Observe how casting a 3D coordinate down onto a 2D shadow plane preserves core shapes and outlines while discarding the depth axis."
    },
    'lesson-2-3': {
        image: "pca_variance_plot.png",
        title: "Cumulative Explained Variance Scree Plot",
        caption: "Cumulative Explained Variance Scree Plot. Observe how the curve tapers off as additional principal components are added. The first two components capture the vast majority of variance."
    },
    'lesson-2-4': {
        image: "pca_before_after_correlation.png",
        title: "Covariance Matrix Decorrelation Comparison",
        caption: "Before/After Correlation Map. Observe how PCA rotates features to eliminate off-diagonal correlations, resulting in a perfectly diagonal covariance matrix."
    },
    'lesson-2-5': {
        image: makeFeatureGridSVG(),
        title: "Eigenvalue Matrix Scaling",
        caption: "Eigenvalue Magnitude. Observe how eigenvalues measure the variance strength along the coordinate axis. Components with tiny eigenvalues carry negligible variance information."
    },
    'lesson-2-6': {
        image: makeCoordinateAxesSVG(2),
        title: "Covariance Ellipse Eigenvectors",
        caption: "Principal Directions of Variance. Observe how eigenvectors define the structural orientation axes of the data cloud's variance ellipse."
    },
    'lesson-2-7': {
        image: "pca_scatter_plot.png",
        title: "PCA Low-Dimensional Scatter Projection",
        caption: "PCA Low-Dimensional Scatter. Observe how the 2D projected space segregates the Iris flower classes along the principal coordinate directions."
    },
    'lesson-2-8': {
        image: makeFlowchartSVG(['Center Data', 'Covariance Σ', 'Eigenvectors v', 'Project Matrix']),
        title: "PCA Matrix Workflow Flowchart",
        caption: "PCA Mathematical Stages. Observe the sequence: mean-centering, constructing the covariance matrix, extracting eigenvectors, and projecting the data matrix."
    },
    'lesson-2-9': {
        image: makeSVDMatrixSVG(),
        title: "Singular Value Decomposition Factorization Breakdown",
        caption: "SVD Matrix Factorization. Observe how singular value decomposition factorizes the data matrix into orthogonal left-singular vectors, singular values, and right-singular vectors."
    },
    'lesson-2-10': {
        image: "pca_wiping_before_after.png",
        title: "PCA Whitening Normalization Matrix",
        caption: "PCA Whitening Transformation. Observe how whitening stretches the data cloud to equalize variance across all directions, transforming it into a spherical distribution."
    },
    'lesson-2-11': {
        image: makeCoordinateAxesSVG(2),
        title: "Worked Numerical Projection Vector",
        caption: "Numerical Coordinate Projection. Observe the coordinate mapping vector obtained by centering a raw coordinate and taking its dot product with the PC1 eigenvector."
    },
    'lesson-2-12': {
        image: "pca_variance_plot.png",
        title: "PCA Variance Scree Plot",
        caption: "Explained Variance Ratio. Observe the scree plot showing individual and cumulative variance. Retaining components above the elbow preserves the most information."
    },
    'lesson-2-13': {
        image: "pca_scatter_plot.png",
        title: "Low-Dimensional Principal Projections",
        caption: "Iris Dataset in PCA space. Observe how Iris classes separate cleanly along PC1, which captures the maximum variance, and PC2, which captures the next orthogonal variance."
    },
    'lesson-2-14': {
        image: makeFlowchartSVG(['Face Image', 'Eigenfaces', 'Feature Vector', 'Reconstruction']),
        title: "Eigenfaces Face Reconstruction pipeline",
        caption: "Eigenface Image Reconstruction. Observe how a high-dimensional face image is reconstructed using a linear combination of the top eigenfaces."
    },
    'lesson-2-15': {
        image: makeCoordinateAxesSVG(2),
        title: "Correlation Decorrelation Mapping",
        caption: "Independent Component Space. Observe how PCA projects data onto uncorrelated axes, removing multicollinearity and improving downstream model performance."
    },
    'lesson-2-16': {
        image: makeCurvedManifoldSVG(),
        title: "Linear PCA Failure on Non-Linear Swiss Roll",
        caption: "PCA Linear Boundary Failure. Observe how projecting a curved manifold (like a Swiss roll) onto a flat linear plane mixes up distant points and destroys local neighborhood structures."
    },
    'lesson-2-17': {
        image: makeFlowchartSVG(['Raw Data', 'PCA (Unscaled)', 'Standardize', 'PCA (Scaled)']),
        title: "PCA Scaling Sensitivity comparison",
        caption: "Scaling Effect in PCA. Observe how omitting standard scaling allows features with large raw values to dominate the PCA direction, distorting the true geometry."
    },

    // ==========================================
    // MODULE 3: t-Distributed Stochastic Neighbor Embedding (t-SNE)
    // ==========================================
    'lesson-3-1': {
        image: makeFlowchartSVG(['High-Dim Dist', 'Probabilities p_ij', 'Low-Dim q_ij', 'KL Minimize']),
        title: "t-SNE Coordinate neighborhood mapping",
        caption: "t-SNE Probability Mapping. Observe how distance metrics in high dimensions are converted into probabilities, which are then mapped to low-dimensional coordinates."
    },
    'lesson-3-2': {
        image: makeCurvedManifoldSVG(),
        title: "PCA vs t-SNE Clustering performance",
        caption: "PCA Collapse vs t-SNE Preservation. Observe how PCA crashes curved boundaries together, whereas t-SNE successfully separates complex, non-linear class clusters."
    },
    'lesson-3-3': {
        image: makeCurvedManifoldSVG(),
        title: "Unrolling Curved Manifold Layouts",
        caption: "Manifold Unrolling. Observe how t-SNE unrolls curved data structures by preserving local neighbors, mapping them flat without overlapping boundaries."
    },
    'lesson-3-4': {
        image: "gaussian_vs_tdist.png",
        title: "Gaussian local probability distribution density",
        caption: "Gaussian Neighbor Probability. Observe how high-dimensional similarities are modeled using a Gaussian distribution, centering high probability only on close neighbors."
    },
    'lesson-3-5': {
        image: "gaussian_vs_tdist.png",
        title: "Gaussian vs Student-t Probability Distributions",
        caption: "t-Distribution Heavy Tails. Observe how t-SNE uses a heavy-tailed Student-t distribution in the low-dimensional space to solve the crowding problem by pushing clusters apart."
    },
    'lesson-3-6': {
        image: makeCoordinateAxesSVG(3),
        title: "The Crowding Problem coordinate mapping",
        caption: "The Crowding Problem. Observe how mapping a 3D volume (e.g. a tetrahedron) to a 2D plane collapses distances, crowding the points together."
    },
    'lesson-3-7': {
        image: "kl_divergence_vs_perplexity.png",
        title: "KL Divergence Cost Minimization Plot",
        caption: "KL Divergence Optimization. Observe how gradient descent minimizes the KL divergence between high-dimensional and low-dimensional probability distributions."
    },
    'lesson-3-8': {
        image: makeFlowchartSVG(['Compute p_ij', 'Compute q_ij', 'Compute Loss', 'Gradient Descent']),
        title: "t-SNE Iterative Step-by-Step workflow",
        caption: "t-SNE Workflow. Observe the iterative cycle: computing high-dimensional similarities, calculating low-dimensional similarities, and updating coordinates via gradient descent."
    },
    'lesson-3-9': {
        image: "tsne_perplexity_comparison.png",
        title: "Perplexity Hyperparameter Influence Scatter Grid",
        caption: "Perplexity Comparison. Observe how low perplexity values (e.g., 2) isolate points into tiny, meaningless clusters, while optimal perplexity (e.g., 30) reveals true global groupings."
    },
    'lesson-3-10': {
        image: "mnist_samples.png",
        title: "t-SNE Input Image array matrices",
        caption: "Handwritten Digits Ingest. Observe the raw, high-dimensional pixel matrices of handwritten digits that are mapped to low-dimensional space by t-SNE."
    },
    'lesson-3-11': {
        image: "tsne_iris.png",
        title: "t-SNE 2D Projected Scatter Plot (Iris Dataset)",
        caption: "t-SNE Iris Projection. Observe how t-SNE separates the Iris classes into clean, tight clusters, preserving local neighborhood groupings."
    },
    'lesson-3-12': {
        image: makeFlowchartSVG(['Single-Cell RNA', 'Gene Features', 't-SNE Map', 'Identify Cells']),
        title: "scRNA-seq Genomic cell cluster mapping",
        caption: "Genomic Cell Mapping. Observe how t-SNE maps high-dimensional gene expression profiles to identify distinct cell types in biological research."
    },
    'lesson-3-13': {
        image: "tsne_iris.png",
        title: "Local neighborhood cluster structures",
        caption: "Local Structure Preservation. Observe how t-SNE focuses on keeping near neighbors together, forming crisp and visually distinct cluster groupings."
    },
    'lesson-3-14': {
        image: "tsne_perplexity_comparison.png",
        title: "Global Inter-cluster Distance distortion",
        caption: "Global Distance Distortion. Observe how t-SNE distorts distances between distant clusters, meaning inter-cluster spacing is arbitrary and should not be over-interpreted."
    },
    'lesson-3-15': {
        image: "tsne_perplexity_comparison.png",
        title: "Artificial Clusters formed from Random Noise",
        caption: "Spurious Clusters in Noise. Observe how running t-SNE on pure random noise with high perplexity can force points into artificial, misleading clusters."
    },
    'lesson-3-16': {
        image: "pca_vs_tsne_iris.png",
        title: "PCA vs t-SNE Clustering comparison matrices",
        caption: "PCA vs t-SNE Comparison. Observe how linear PCA provides a broad view of variance but overlaps classes, while non-linear t-SNE isolates distinct clusters."
    },

    // ==========================================
    // MODULE 4: Uniform Manifold Approximation and Projection (UMAP)
    // ==========================================
    'lesson-4-1': {
        image: makeFlowchartSVG(['Fuzzy Graph', 'Simplicial Complex', 'Project Coordinates', 'Cross-Entropy']),
        title: "UMAP Fuzzy graph complexes",
        caption: "UMAP Simplicial Complexes. Observe how UMAP builds fuzzy simplicial complexes over data points to capture topological structures in high dimensions."
    },
    'lesson-4-2': {
        image: makeRadarChartSVG(),
        title: "UMAP vs t-SNE performance radar",
        caption: "UMAP vs t-SNE Comparison. Observe how UMAP matches t-SNE's local structure preservation while offering faster execution speeds and better global structure preservation."
    },
    'lesson-4-3': {
        image: "umap_theory_visualization.png",
        title: "Simplicial Complex and Manifold Theory",
        caption: "UMAP Manifold Theory. Observe how UMAP uses algebraic topology (0-simplices, 1-simplices, and 2-simplices) to model data manifolds with variable local distances."
    },
    'lesson-4-4': {
        image: makeCurvedManifoldSVG(),
        title: "Local vs Global metric space preservation",
        caption: "Structure Preservation. Observe how UMAP preserves local clusters while maintaining global relationships between distant groups."
    },
    'lesson-4-5': {
        image: "scaling_comparison.png",
        title: "UMAP Nearest Neighbor connectivity graph",
        caption: "UMAP Scaling. Observe the effect of feature scaling on UMAP embeddings, showing how standardization prevents distance distortions."
    },
    'lesson-4-6': {
        image: "umap_theory_visualization.png",
        title: "Simplex dimensions breakdown (0-D, 1-D, 2-D)",
        caption: "Topological Simplices. Observe how data points are connected by fuzzy edges (1-simplices) and triangles (2-simplices) to model continuous manifolds."
    },
    'lesson-4-7': {
        image: "umap_transform_demo.png",
        title: "Topological Transformation Process (Test Ingestion)",
        caption: "UMAP Transform Demo. Observe how a pre-fit UMAP model maps new, unseen test data into the existing low-dimensional embedding space."
    },
    'lesson-4-8': {
        image: "umap_hyperparameter_grid.png",
        title: "UMAP Hyperparameter Influence Grid (n_neighbors vs min_dist)",
        caption: "UMAP Hyperparameters. Observe how n_neighbors controls the balance between local and global structure, while min_dist defines the minimum packing density of clusters."
    },
    'lesson-4-9': {
        image: "scaling_comparison.png",
        title: "Standard Scaler Preprocessing normalization",
        caption: "Standardization Preprocessing. Observe how standardizing features prevents large variables from dominating distance metrics during coordinate projection."
    },
    'lesson-4-10': {
        image: "umap_three_datasets.png",
        title: "UMAP Projections on Benchmark Datasets",
        caption: "UMAP Benchmark Embeddings. Observe how UMAP maps complex datasets (Iris, Breast Cancer, MNIST) into distinct clusters, preserving both local and global layout structures."
    },
    'lesson-4-11': {
        image: makeFlowchartSVG(['Text Document', 'LLM Embeddings', 'UMAP projection', 'Semantic Clusters']),
        title: "UMAP Text semantic embeddings clustering",
        caption: "Semantic Text Embeddings. Observe how UMAP reduces high-dimensional document vector representations to identify semantic clusters."
    },
    'lesson-4-12': {
        image: makeRadarChartSVG(),
        title: "UMAP vs t-SNE Computational Speed Comparison",
        caption: "UMAP Computational Speed. Observe how UMAP's optimization algorithms scale efficiently, enabling fast projections on massive datasets."
    },
    'lesson-4-13': {
        image: "umap_hyperparameter_grid.png",
        title: "Embedding sensitivity to hyperparameter ranges",
        caption: "Hyperparameter Sensitivity. Observe how varying UMAP parameters shifts the layout from tight, isolated clusters to a broader, global structure."
    },
    'lesson-4-14': {
        image: "pca_tsne_umap_comparison.png",
        title: "Projection Layout Comparison Matrix",
        caption: "Dimensionality Reduction Comparison. Observe side-by-side: linear PCA, local-focused t-SNE, and balanced UMAP projections on curved datasets."
    },
    'lesson-4-15': {
        image: "scaling_comparison.png",
        title: "Unscaled Feature Ranges distance distortion",
        caption: "Scaling Mistakes in UMAP. Observe how skipping standardization distorts the nearest-neighbor graph, muddying the resulting clusters."
    },

    // ==========================================
    // MODULE 5: Linear Discriminant Analysis (LDA)
    // ==========================================
    'lesson-5-1': {
        image: "lda_summary_dashboard.png",
        title: "LDA Complete Summary Dashboard",
        caption: "LDA Summary Dashboard. Observe the complete analytical layout of Linear Discriminant Analysis on the Iris dataset, showcasing class distributions, projections, and boundaries."
    },
    'lesson-5-2': {
        image: makeClusterPlotSVG('supervised'),
        title: "Supervised Class Separation Line Casting",
        caption: "Supervised Class Projection. Observe how LDA uses class labels to identify a projection line that minimizes class overlap, unlike unsupervised PCA."
    },
    'lesson-5-3': {
        image: "lda_raw_feature_distributions.png",
        title: "LDA Raw Feature Class Distributions",
        caption: "Raw Feature Distributions. Observe how individual features (e.g. petal length) show varying degrees of overlap, highlighting the need for multi-dimensional class separation."
    },
    'lesson-5-4': {
        image: makeFlowchartSVG(['Class Centroids', 'Sample Deviations', 'Sum of Squares', 'Within-Class Sw']),
        title: "Within-Class Variance Boundaries (S_w)",
        caption: "Within-Class Scatter. Observe how LDA measures the spread of samples within each class. Minimizing this spread yields tight, distinct clusters."
    },
    'lesson-5-5': {
        image: makeFlowchartSVG(['Global Mean', 'Class Means', 'Mean Spacings', 'Between-Class Sb']),
        title: "Between-Class Mean Distances (S_b)",
        caption: "Between-Class Scatter. Observe how LDA measures the distance between class centroids. Maximizing this distance separates classes in the projected space."
    },
    'lesson-5-6': {
        image: "lda_component_scalings.png",
        title: "LDA Component Loading Scalings",
        caption: "LDA Scalings. Observe the coefficients indicating how much each original feature contributes to the linear discriminants (LD1 and LD2)."
    },
    'lesson-5-7': {
        image: "lda_explained_variance.png",
        title: "LDA Explained Variance vs PCA",
        caption: "LDA Explained Variance. Observe how the first LDA component captures over 99% of the discriminative information, compared to PCA's variance spread."
    },
    'lesson-5-8': {
        image: "lda_decision_regions.png",
        title: "LDA Linear Decision Boundaries",
        caption: "LDA Decision Boundaries. Observe how LDA draws linear decision boundaries in the 2D projected space to classify samples into Iris species."
    },
    'lesson-5-9': {
        image: "lda_classifier.png",
        title: "LDA Classifier Cross-Validation Performance",
        caption: "LDA Classifier Performance. Observe the cross-validation score verifying the classification accuracy of the LDA model on the Iris dataset."
    },
    'lesson-5-10': {
        image: "lda_2d_projection.png",
        title: "LDA 2D Class Projected Space",
        caption: "LDA 2D Projected Space. Observe how the three Iris species separate cleanly into distinct clusters along the first two linear discriminants."
    },
    'lesson-5-11': {
        image: "lda_fisher_score.png",
        title: "Fisher Discriminant Class separation metrics",
        caption: "Fisher Score Comparison. Observe how the Fisher score quantifies class separation, showing LDA's superiority over PCA for classification tasks."
    },
    'lesson-5-12': {
        image: "lda_classifier.png",
        title: "Dimensionality reduction for Classifier Optimization",
        caption: "LMS Classification Pipeline. Observe how LDA acts as a preprocessing step, reducing features to optimize classifier training."
    },
    'lesson-5-13': {
        image: makedecisionBoundarySVG(),
        title: "LDA Failure on Nested Concentric Classes",
        caption: "LDA Failure on Nested Classes. Observe how LDA's assumption of linear boundaries fails when classes are nested concentrically, requiring non-linear methods."
    },
    'lesson-5-14': {
        image: "lda_vs_pca.png",
        title: "Supervised LDA vs Unsupervised PCA Projections Comparison",
        caption: "LDA vs PCA Projections. Observe how PCA focuses on total data spread (maximum variance), while LDA isolates class groupings by maximizing separation."
    },
    'lesson-5-15': {
        image: makeFlowchartSVG(['Outliers in Class', 'Skewed Class Means', 'Distorted Covariance', 'Shifted Boundaries']),
        title: "Outlier Sensitivity on Class Covariance Matrices",
        caption: "LDA Outlier Sensitivity. Observe how extreme outliers skew class means and covariance matrices, shifting the decision boundaries."
    },

    // ==========================================
    // MODULE 6: Autoencoders (AE) and Variational Autoencoders (VAE)
    // ==========================================
    'lesson-6-1': {
        image: makeNetworkSVG([6, 4, 2, 4, 6]),
        title: "Autoencoder Symmetric Network Architecture",
        caption: "Autoencoder Architecture. Observe the symmetric design: an input layer, an encoder that tapers to a bottleneck, and a decoder that reconstructs the output."
    },
    'lesson-6-2': {
        image: makeCurvedManifoldSVG(),
        title: "Curved Manifold Flattening Layers",
        caption: "Manifold Flattening. Observe how stacking non-linear layers allows a deep autoencoder to unroll and flatten curved manifolds."
    },
    'lesson-6-3': {
        image: "vae_mnist_samples.png",
        title: "MNIST Digit Ingestion Samples",
        caption: "MNIST Training Samples. Observe the handwritten digit images used to train the autoencoder to compress and reconstruct visual features."
    },
    'lesson-6-4': {
        image: makeNetworkSVG([8, 6, 4, 2]),
        title: "Encoder Network Tapering nodes",
        caption: "Encoder Network. Observe how the encoder layers taper down, compressing raw feature dimensions into a compact bottleneck representation."
    },
    'lesson-6-5': {
        image: "vae_ae_latent_space.png",
        title: "Autoencoder 2D Latent Space Clusters",
        caption: "Autoencoder Latent Space. Observe how the plain autoencoder maps test digits into clusters. Note the empty gaps between groups, which can decode to garbage."
    },
    'lesson-6-6': {
        image: makeNetworkSVG([2, 4, 6, 8]),
        title: "Decoder Network Expanding nodes",
        caption: "Decoder Network. Observe how the decoder layers expand, reconstructing the original high-dimensional features from the compressed bottleneck."
    },
    'lesson-6-7': {
        image: makeFlowchartSVG(['Forward Pass', 'Reconstruction Loss', 'Compute Gradients', 'Backpropagation']),
        title: "Autoencoder Training Iterative Cycle",
        caption: "Training Loop. Observe the cycle: forward pass reconstruction, loss computation, gradient calculation, and weight updates via backpropagation."
    },
    'lesson-6-8': {
        image: "vae_ae_loss.png",
        title: "Autoencoder Reconstruction Loss Curves",
        caption: "Training Loss Curves. Observe the training and validation loss curves dropping steadily, indicating successful learning of the reconstruction mapping."
    },
    'lesson-6-9': {
        image: "vae_generated_digits.png",
        title: "VAE Generated Handwritten Digits",
        caption: "VAE Generative Outputs. Observe the synthetic handwritten digits generated by passing random latent samples through the decoder."
    },
    'lesson-6-10': {
        image: "vae_latent_space.png",
        title: "VAE 2D Latent Space Distributions",
        caption: "VAE Latent Space. Observe the smooth, continuous latent space of the VAE, centered at the origin with overlapping class distributions."
    },
    'lesson-6-11': {
        image: makeFlowchartSVG(['Encoder', 'μ & log(σ²)', 'z = μ + σ ⊙ ε', 'Decoder']),
        title: "Reparameterization Trick Gradient Bypass",
        caption: "Reparameterization Trick. Observe how isolating the randomness in an external noise node (ε) allows backpropagation gradients to flow through μ and σ."
    },
    'lesson-6-12': {
        image: "vae_loss_components.png",
        title: "VAE Loss Component Convergence curves",
        caption: "VAE Loss Curves. Observe the total loss, reconstruction loss, and KL divergence loss converging over training epochs."
    },
    'lesson-6-13': {
        image: "vae_reconstruction.png",
        title: "VAE Digit Reconstructions",
        caption: "Original vs Reconstructed. Observe the comparison between original MNIST digits and their VAE reconstructions, showing the model's compression fidelity."
    },
    'lesson-6-14': {
        image: "vae_latent_interpolation.png",
        title: "VAE Latent Space Image Interpolation",
        caption: "Latent Interpolation. Observe the smooth transition between two digits (e.g. 7 and 1) as we walk along a path in the VAE latent space."
    },
    'lesson-6-15': {
        image: "vae_ae_vs_vae.png",
        title: "Autoencoder vs VAE Reconstruction performance comparison",
        caption: "AE vs VAE Reconstructions. Observe side-by-side: plain Autoencoder vs VAE reconstructions, showcasing the impact of latent regularization."
    },
    'lesson-6-16': {
        image: makeFlowchartSVG(['Strong KL Loss', 'z collapses to Prior', 'Decoder ignores z', 'Posterior Collapse']),
        title: "Posterior Collapse VAE Information Loss",
        caption: "Posterior Collapse. Observe how a strong KL divergence term can cause the latent code to collapse to the prior, prompting the decoder to ignore the latent space."
    },
    'lesson-6-17': {
        image: "vae_ae_vs_vae.png",
        title: "Autoencoder vs VAE Latent Spaces comparison",
        caption: "AE vs VAE Comparison. Observe the structural difference: the plain AE has discontinuous clusters with gaps, while the VAE is continuous, dense, and centered."
    },
    'lesson-6-18': {
        image: makeFlowchartSVG(['Bottleneck too Large', 'Identity Map learned', 'Zero Compression', 'Overfitted Model']),
        title: "Identity Map Overfitting in Large Bottlenecks",
        caption: "Overfitting in Autoencoders. Observe how excessive bottleneck capacity allows the model to learn a trivial identity mapping, failing to extract meaningful features."
    },

    // ==========================================
    // MODULE 7: Comparison and Selection of DR Techniques
    // ==========================================
    'lesson-7-1': {
        image: makeRadarChartSVG(),
        title: "Dimensionality Reduction Selection Radar Chart",
        caption: "Algorithm Selection Radar. Observe how different techniques trade off speed, local structure preservation, and global structure mapping."
    },
    'lesson-7-2': {
        image: "pca_scatter_plot.png",
        title: "Linear PCA Projections review",
        caption: "PCA Projection. Review how linear PCA projects data along directions of maximum variance, providing a fast baseline."
    },
    'lesson-7-3': {
        image: "tsne_iris.png",
        title: "Non-Linear t-SNE Projections review",
        caption: "t-SNE Projection. Review how t-SNE focuses on local neighbors, separating clusters cleanly at the cost of global distances."
    },
    'lesson-7-4': {
        image: "umap_three_datasets.png",
        title: "Manifold UMAP Projections review",
        caption: "UMAP Projection. Review how UMAP balances local clusters and global relationships, scaling efficiently to large datasets."
    },
    'lesson-7-5': {
        image: "lda_vs_pca.png",
        title: "Supervised LDA Projections review",
        caption: "LDA vs PCA. Review how supervised LDA utilizes class labels to maximize class separability for classification tasks."
    },
    'lesson-7-6': {
        image: "vae_ae_vs_vae.png",
        title: "Autoencoders and VAE Projections review",
        caption: "Neural Projections. Review how deep autoencoders extract non-linear representations, and VAEs regularize the latent space for generation."
    },
    'lesson-7-7': {
        image: "pca_tsne_umap_comparison.png",
        title: "Projection Matrix Comparison review",
        caption: "Side-by-Side Comparison. Observe the comparative projections of PCA, t-SNE, and UMAP on curved manifolds."
    },
    'lesson-7-8': {
        image: makeRadarChartSVG(),
        title: "Algorithm Computational Complexity scaling Speed",
        caption: "Execution Scaling. Observe how training speed and memory footprints scale as datasets grow in samples and features."
    },
    'lesson-7-9': {
        image: "umap_transform_demo.png",
        title: "Embedding Silhouette and neighborhood preservation evaluation",
        caption: "Quantitative Quality. Observe how silhouette scores and neighborhood trust metrics assess embedding quality."
    },
    'lesson-7-10': {
        image: makeSVDMatrixSVG(),
        title: "Big-O Time Complexity bounds Comparison",
        caption: "Big-O Complexity. Observe the asymptotic complexity matrix showing how algorithms scale with features and samples."
    },
    'lesson-7-11': {
        image: makeFlowchartSVG(['Is Supervised? -> LDA', 'Is Generative? -> VAE', 'Is Non-Linear? -> UMAP', 'Else -> PCA']),
        title: "Decision Trees for Algorithm Selection",
        caption: "Selection Flowchart. Observe the logical tree path from data characteristics and goals to the appropriate dimensionality reduction technique."
    },
    'lesson-7-12': {
        image: "umap_three_datasets.png",
        title: "Case Studies Mapping datasets to techniques",
        caption: "Case Study Map. Observe how dataset scale, labels, and linearity dictate the optimal choice of algorithm."
    },
    'lesson-7-13': {
        image: "pca_tsne_umap_comparison.png",
        title: "Algorithm Advantages & Limitations review matrix",
        caption: "Summary Matrix. Observe the complete trade-off mapping, detailing when to use, advantages, and limits of each method."
    },
    'lesson-7-14': {
        image: makeFlowchartSVG(['Data Input', 'Scaling Check', 'Label Check', 'Non-linear Check', 'Output Plan']),
        title: "Final Decision Selection Flowchart",
        caption: "Production Selection Tree. Observe the final decision path for choosing the optimal dimensionality reduction model for production pipelines."
    }
};

// Export the lookup function
export function getVisualization(lessonId) {
    const visual = visualizationMap[lessonId];
    if (!visual) return null;
    
    // Automatically inject the Figure Number
    const figNum = getFigureNumber(lessonId);
    
    return {
        image: visual.image,
        imageTitle: visual.title,
        imageAlt: `${visual.title} - Figure ${figNum}`,
        imageCaption: `Figure ${figNum}: ${visual.caption}`
    };
}
