// Cell Data
const cellData = {
  normal_cell: {
    name: "Normal Cell (Somatic Cell)",
    description: "A typical differentiated cell in the adult body, specialized for specific functions",
    nucleus_size: 10,
    color_scheme: "blue",
    organelles: {
      nucleus: { name: "Nucleus", color: "#1a3a52", count: 1, size: 10, function: "Contains genetic material, controls cell activities" },
      nucleolus: { name: "Nucleolus", color: "#4a7ba7", count: 1, size: 3, function: "Produces ribosomal RNA (rRNA)" },
      mitochondria: { name: "Mitochondria", color: "#ff6b35", count: 8, size: 2, function: "Produces ATP through cellular respiration, powerhouse of cell" },
      golgi: { name: "Golgi Apparatus", color: "#ffd93d", count: 1, size: 3, function: "Modifies, packages, and ships proteins and lipids" },
      er_smooth: { name: "Smooth Endoplasmic Reticulum", color: "#6bcf7f", count: 1, size: 2, function: "Lipid synthesis, detoxification" },
      er_rough: { name: "Rough Endoplasmic Reticulum", color: "#4a90e2", count: 1, size: 3, function: "Protein synthesis with ribosomes attached" },
      ribosomes: { name: "Ribosomes", color: "#2ecc71", count: 20, size: 0.3, function: "Site of protein synthesis" },
      lysosomes: { name: "Lysosomes", color: "#9b59b6", count: 4, size: 1.5, function: "Cellular digestion and waste disposal" },
      vacuole: { name: "Vacuole", color: "#3498db", count: 1, size: 4, function: "Storage of water, nutrients, and waste" },
      centrosome: { name: "Centrosome", color: "#e74c3c", count: 1, size: 1, function: "Organizes microtubules for cell division" }
    }
  },
  adult_stem_cell: {
    name: "Adult Stem Cell",
    description: "Multipotent cell capable of self-renewal and differentiation into specific cell types",
    nucleus_size: 12,
    color_scheme: "green",
    organelles: {
      nucleus: { name: "Nucleus", color: "#1d5c2e", count: 1, size: 12, function: "Large nucleus with stem cell markers" },
      nucleolus: { name: "Nucleolus", color: "#52c77e", count: 1, size: 4, function: "Produces ribosomal RNA for protein synthesis" },
      mitochondria: { name: "Mitochondria", color: "#e74c3c", count: 10, size: 2.2, function: "High energy production for active stem cells" },
      golgi: { name: "Golgi Apparatus", color: "#f1c40f", count: 1, size: 3.5, function: "Enhanced protein trafficking for differentiation" },
      er_rough: { name: "Rough Endoplasmic Reticulum", color: "#3498db", count: 1, size: 4, function: "Active protein synthesis" },
      ribosomes: { name: "Ribosomes", color: "#2ecc71", count: 30, size: 0.4, function: "Enhanced protein synthesis capacity" },
      lysosomes: { name: "Lysosomes", color: "#9b59b6", count: 5, size: 1.5, function: "Cellular maintenance and renewal" },
      stemness_markers: { name: "Stemness Markers", color: "#f39c12", count: 6, size: 1, function: "Surface proteins indicating stem cell identity" },
      vacuole: { name: "Vacuole", color: "#1abc9c", count: 1, size: 5, function: "Enhanced storage capacity" }
    }
  },
  embryonic_stem_cell: {
    name: "Embryonic Stem Cell",
    description: "Pluripotent cell capable of differentiating into any cell type in the body",
    nucleus_size: 15,
    color_scheme: "purple",
    organelles: {
      nucleus: { name: "Nucleus", color: "#4a148c", count: 1, size: 15, function: "Very large nucleus with high transcriptional activity" },
      nucleolus: { name: "Nucleolus", color: "#7c3aed", count: 1, size: 5, function: "Highly active ribosomal RNA production" },
      mitochondria: { name: "Mitochondria", color: "#ff3333", count: 15, size: 2.3, function: "Very high energy production for rapid division" },
      golgi: { name: "Golgi Apparatus", color: "#ffed4e", count: 1, size: 4, function: "Extensive protein modification" },
      er_rough: { name: "Rough Endoplasmic Reticulum", color: "#00bfff", count: 2, size: 5, function: "Massive protein synthesis activity" },
      ribosomes: { name: "Ribosomes", color: "#00ff00", count: 50, size: 0.5, function: "Extremely high protein synthesis rate" },
      lysosomes: { name: "Lysosomes", color: "#da70d6", count: 6, size: 1.5, function: "Maintenance and regulation" },
      pluripotency_markers: { name: "Pluripotency Markers", color: "#ff1493", count: 8, size: 1.2, function: "Proteins indicating pluripotent state" },
      vesicles: { name: "Transport Vesicles", color: "#00ced1", count: 12, size: 0.8, function: "Active intracellular transport" }
    }
  }
};

const cellInfo = {
  normal_cell: {
    cycle: "G0 or Fixed Cycle",
    characteristics: "Specialized for specific function, limited division",
    cycle_duration: "Variable or non-dividing"
  },
  adult_stem_cell: {
    cycle: "Variable (G0-G2)",
    characteristics: "Self-renewing, multipotent differentiation",
    cycle_duration: "24-48 hours"
  },
  embryonic_stem_cell: {
    cycle: "Rapid (12-24 hours)",
    characteristics: "Pluripotent, rapid cell division",
    cycle_duration: "12-24 hours"
  }
};

// Three.js Setup
let scene, camera, renderer, controls;
let currentCellType = 'normal_cell';
let cellGroup;
let organelleMeshes = [];
let autoRotate = true;
let labelsVisible = true;
let raycaster, mouse;
let selectedOrganelle = null;

// Initialize
function init() {
  const canvas = document.getElementById('canvas3d');
  const container = canvas.parentElement;
  
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0e27);
  scene.fog = new THREE.Fog(0x0a0e27, 50, 150);
  
  // Camera
  camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 20, 60);
  
  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  
  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);
  
  const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8);
  directionalLight1.position.set(30, 30, 30);
  directionalLight1.castShadow = true;
  scene.add(directionalLight1);
  
  const directionalLight2 = new THREE.DirectionalLight(0x4a90e2, 0.4);
  directionalLight2.position.set(-30, 20, -30);
  scene.add(directionalLight2);
  
  const pointLight = new THREE.PointLight(0x2ecc71, 0.5, 100);
  pointLight.position.set(0, 0, 30);
  scene.add(pointLight);
  
  // OrbitControls
  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 30;
  controls.maxDistance = 100;
  controls.autoRotate = autoRotate;
  controls.autoRotateSpeed = 1;
  
  // Raycaster for interaction
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();
  
  // Create initial cell
  createCell(currentCellType);
  updateInfoPanel();
  
  // Event listeners
  setupEventListeners();
  
  // Animation loop
  animate();
}

// Create 3D Cell Model
function createCell(cellType) {
  // Remove existing cell
  if (cellGroup) {
    scene.remove(cellGroup);
  }
  
  cellGroup = new THREE.Group();
  organelleMeshes = [];
  
  const cell = cellData[cellType];
  const organelles = cell.organelles;
  
  // Cell membrane (outer boundary)
  const cellRadius = 25;
  const cellMembrane = new THREE.Mesh(
    new THREE.SphereGeometry(cellRadius, 64, 64),
    new THREE.MeshPhongMaterial({
      color: 0x88ccff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      wireframe: false
    })
  );
  cellGroup.add(cellMembrane);
  
  // Cytoplasm (inner fill)
  const cytoplasm = new THREE.Mesh(
    new THREE.SphereGeometry(cellRadius - 0.5, 32, 32),
    new THREE.MeshPhongMaterial({
      color: 0x1a2844,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide
    })
  );
  cellGroup.add(cytoplasm);
  
  // Create organelles
  for (const [key, organelle] of Object.entries(organelles)) {
    if (key === 'nucleus') {
      createNucleus(organelle, cellType);
    } else if (key === 'nucleolus') {
      createNucleolus(organelle);
    } else if (key === 'mitochondria') {
      createMitochondria(organelle, cellRadius);
    } else if (key === 'golgi') {
      createGolgiApparatus(organelle, cellRadius);
    } else if (key === 'er_rough' || key === 'er_smooth') {
      createEndoplasmicReticulum(organelle, key, cellRadius);
    } else if (key === 'ribosomes') {
      createRibosomes(organelle, cellRadius);
    } else if (key === 'lysosomes') {
      createLysosomes(organelle, cellRadius);
    } else if (key === 'vacuole') {
      createVacuole(organelle, cellRadius);
    } else if (key === 'centrosome') {
      createCentrosome(organelle, cellRadius);
    } else if (key === 'stemness_markers' || key === 'pluripotency_markers') {
      createMarkers(organelle, cellRadius);
    } else if (key === 'vesicles') {
      createVesicles(organelle, cellRadius);
    }
  }
  
  scene.add(cellGroup);
  updateLabels();
}

// Create Nucleus
function createNucleus(organelle, cellType) {
  const nucleus = new THREE.Mesh(
    new THREE.SphereGeometry(organelle.size, 32, 32),
    new THREE.MeshPhongMaterial({
      color: organelle.color,
      transparent: true,
      opacity: 0.8,
      shininess: 30
    })
  );
  nucleus.position.set(0, 0, 0);
  nucleus.userData = { organelle, type: 'nucleus' };
  cellGroup.add(nucleus);
  organelleMeshes.push(nucleus);
  
  // Nuclear membrane
  const nuclearMembrane = new THREE.Mesh(
    new THREE.SphereGeometry(organelle.size + 0.3, 32, 32),
    new THREE.MeshPhongMaterial({
      color: 0x4a7ba7,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      wireframe: true
    })
  );
  nuclearMembrane.position.copy(nucleus.position);
  cellGroup.add(nuclearMembrane);
}

// Create Nucleolus
function createNucleolus(organelle) {
  const nucleolus = new THREE.Mesh(
    new THREE.SphereGeometry(organelle.size, 16, 16),
    new THREE.MeshPhongMaterial({
      color: organelle.color,
      transparent: true,
      opacity: 0.9
    })
  );
  nucleolus.position.set(2, 1, 2);
  nucleolus.userData = { organelle, type: 'nucleolus' };
  cellGroup.add(nucleolus);
  organelleMeshes.push(nucleolus);
}

// Create Mitochondria
function createMitochondria(organelle, cellRadius) {
  for (let i = 0; i < organelle.count; i++) {
    const mitochondrion = new THREE.Mesh(
      new THREE.SphereGeometry(organelle.size, 16, 16),
      new THREE.MeshPhongMaterial({
        color: organelle.color,
        shininess: 50
      })
    );
    
    // Random position within cell
    const angle = (i / organelle.count) * Math.PI * 2;
    const radius = 12 + Math.random() * 8;
    const height = (Math.random() - 0.5) * 10;
    
    mitochondrion.position.set(
      Math.cos(angle) * radius,
      height,
      Math.sin(angle) * radius
    );
    
    mitochondrion.scale.set(1.5, 0.8, 1);
    mitochondrion.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    
    mitochondrion.userData = { organelle, type: 'mitochondria', index: i };
    cellGroup.add(mitochondrion);
    if (i === 0) organelleMeshes.push(mitochondrion);
  }
}

// Create Golgi Apparatus
function createGolgiApparatus(organelle, cellRadius) {
  const golgiGroup = new THREE.Group();
  
  // Stack of flattened discs
  for (let i = 0; i < 5; i++) {
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(organelle.size, organelle.size, 0.3, 32),
      new THREE.MeshPhongMaterial({
        color: organelle.color,
        shininess: 40
      })
    );
    disc.position.y = i * 0.5 - 1;
    golgiGroup.add(disc);
  }
  
  golgiGroup.position.set(-8, 3, -5);
  golgiGroup.rotation.set(0.3, 0.5, 0.2);
  golgiGroup.userData = { organelle, type: 'golgi' };
  cellGroup.add(golgiGroup);
  organelleMeshes.push(golgiGroup);
}

// Create Endoplasmic Reticulum
function createEndoplasmicReticulum(organelle, key, cellRadius) {
  const erGroup = new THREE.Group();
  const tubeCount = 12;
  
  for (let i = 0; i < tubeCount; i++) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 5),
      new THREE.Vector3(Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 5),
      new THREE.Vector3(Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 5)
    ]);
    
    const tubeGeometry = new THREE.TubeGeometry(curve, 20, 0.3, 8, false);
    const tube = new THREE.Mesh(
      tubeGeometry,
      new THREE.MeshPhongMaterial({
        color: organelle.color,
        transparent: true,
        opacity: 0.6
      })
    );
    erGroup.add(tube);
  }
  
  erGroup.position.set(5, -2, 3);
  erGroup.userData = { organelle, type: key };
  cellGroup.add(erGroup);
  organelleMeshes.push(erGroup);
}

// Create Ribosomes
function createRibosomes(organelle, cellRadius) {
  for (let i = 0; i < organelle.count; i++) {
    const ribosome = new THREE.Mesh(
      new THREE.SphereGeometry(organelle.size, 8, 8),
      new THREE.MeshPhongMaterial({
        color: organelle.color
      })
    );
    
    // Random position
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    const radius = 10 + Math.random() * 12;
    
    ribosome.position.set(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );
    
    ribosome.userData = { organelle, type: 'ribosomes', index: i };
    cellGroup.add(ribosome);
    if (i === 0) organelleMeshes.push(ribosome);
  }
}

// Create Lysosomes
function createLysosomes(organelle, cellRadius) {
  for (let i = 0; i < organelle.count; i++) {
    const lysosome = new THREE.Mesh(
      new THREE.SphereGeometry(organelle.size, 16, 16),
      new THREE.MeshPhongMaterial({
        color: organelle.color,
        shininess: 60
      })
    );
    
    const angle = (i / organelle.count) * Math.PI * 2;
    const radius = 15 + Math.random() * 5;
    
    lysosome.position.set(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 12,
      Math.sin(angle) * radius
    );
    
    lysosome.userData = { organelle, type: 'lysosomes', index: i };
    cellGroup.add(lysosome);
    if (i === 0) organelleMeshes.push(lysosome);
  }
}

// Create Vacuole
function createVacuole(organelle, cellRadius) {
  const vacuole = new THREE.Mesh(
    new THREE.SphereGeometry(organelle.size, 32, 32),
    new THREE.MeshPhongMaterial({
      color: organelle.color,
      transparent: true,
      opacity: 0.4,
      shininess: 80
    })
  );
  vacuole.position.set(-10, -5, -8);
  vacuole.userData = { organelle, type: 'vacuole' };
  cellGroup.add(vacuole);
  organelleMeshes.push(vacuole);
}

// Create Centrosome
function createCentrosome(organelle, cellRadius) {
  const centrosome = new THREE.Mesh(
    new THREE.SphereGeometry(organelle.size, 16, 16),
    new THREE.MeshPhongMaterial({
      color: organelle.color,
      shininess: 70
    })
  );
  centrosome.position.set(8, 6, -3);
  centrosome.userData = { organelle, type: 'centrosome' };
  cellGroup.add(centrosome);
  organelleMeshes.push(centrosome);
}

// Create Markers (Stemness/Pluripotency)
function createMarkers(organelle, cellRadius) {
  for (let i = 0; i < organelle.count; i++) {
    const marker = new THREE.Mesh(
      new THREE.OctahedronGeometry(organelle.size, 0),
      new THREE.MeshPhongMaterial({
        color: organelle.color,
        shininess: 80,
        emissive: organelle.color,
        emissiveIntensity: 0.2
      })
    );
    
    const angle = (i / organelle.count) * Math.PI * 2;
    const radius = 20 + Math.random() * 3;
    
    marker.position.set(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 10,
      Math.sin(angle) * radius
    );
    
    marker.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    
    marker.userData = { organelle, type: organelle.name.toLowerCase().replace(' ', '_'), index: i };
    cellGroup.add(marker);
    if (i === 0) organelleMeshes.push(marker);
  }
}

// Create Vesicles
function createVesicles(organelle, cellRadius) {
  for (let i = 0; i < organelle.count; i++) {
    const vesicle = new THREE.Mesh(
      new THREE.SphereGeometry(organelle.size, 12, 12),
      new THREE.MeshPhongMaterial({
        color: organelle.color,
        transparent: true,
        opacity: 0.7
      })
    );
    
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    const radius = 12 + Math.random() * 8;
    
    vesicle.position.set(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta),
      radius * Math.cos(phi)
    );
    
    vesicle.userData = { organelle, type: 'vesicles', index: i };
    cellGroup.add(vesicle);
    if (i === 0) organelleMeshes.push(vesicle);
  }
}

// Update Labels
function updateLabels() {
  const labelsContainer = document.getElementById('labelsContainer');
  labelsContainer.innerHTML = '';
  
  if (!labelsVisible) return;
  
  organelleMeshes.forEach((mesh, index) => {
    if (!mesh.userData.organelle) return;
    
    const label = document.createElement('div');
    label.className = 'organelle-label';
    label.textContent = mesh.userData.organelle.name;
    label.style.color = mesh.userData.organelle.color;
    label.dataset.index = index;
    
    label.addEventListener('click', () => {
      selectOrganelle(mesh);
    });
    
    labelsContainer.appendChild(label);
  });
}

// Update Label Positions
function updateLabelPositions() {
  if (!labelsVisible) return;
  
  const labels = document.querySelectorAll('.organelle-label');
  
  labels.forEach((label, index) => {
    const mesh = organelleMeshes[index];
    if (!mesh) return;
    
    const position = new THREE.Vector3();
    mesh.getWorldPosition(position);
    
    // Project 3D position to 2D screen
    const screenPosition = position.project(camera);
    
    const x = (screenPosition.x * 0.5 + 0.5) * renderer.domElement.clientWidth;
    const y = (-(screenPosition.y * 0.5) + 0.5) * renderer.domElement.clientHeight;
    
    label.style.left = `${x + 20}px`;
    label.style.top = `${y - 10}px`;
    
    // Hide labels that are behind the camera
    if (screenPosition.z > 1) {
      label.style.display = 'none';
    } else {
      label.style.display = 'block';
    }
  });
}

// Update Info Panel
function updateInfoPanel() {
  const cell = cellData[currentCellType];
  const info = cellInfo[currentCellType];
  
  document.getElementById('cellTitle').textContent = cell.name;
  document.getElementById('cellDescription').textContent = cell.description;
  document.getElementById('cellCycle').textContent = info.cycle;
  document.getElementById('cycleDuration').textContent = info.cycle_duration;
  document.getElementById('nucleusSize').textContent = `${cell.nucleus_size} units`;
  document.getElementById('cellCharacteristics').textContent = info.characteristics;
  
  // Update legend
  const legendContainer = document.getElementById('legendContainer');
  legendContainer.innerHTML = '';
  
  Object.values(cell.organelles).forEach(organelle => {
    const legendItem = document.createElement('div');
    legendItem.className = 'legend-item';
    legendItem.innerHTML = `
      <div class="legend-color" style="background-color: ${organelle.color};"></div>
      <span class="legend-name">${organelle.name}</span>
      <span class="legend-count">×${organelle.count}</span>
    `;
    legendContainer.appendChild(legendItem);
  });
  
  // Reset organelle info
  const organelleInfo = document.getElementById('organelleInfo');
  organelleInfo.innerHTML = '<p class="hint">Click on an organelle to view details</p>';
}

// Select Organelle
function selectOrganelle(mesh) {
  if (selectedOrganelle) {
    selectedOrganelle.scale.set(1, 1, 1);
  }
  
  selectedOrganelle = mesh;
  const organelle = mesh.userData.organelle;
  
  // Highlight
  mesh.scale.set(1.2, 1.2, 1.2);
  
  // Update info panel
  const organelleInfo = document.getElementById('organelleInfo');
  organelleInfo.innerHTML = `
    <h4>${organelle.name}</h4>
    <div class="detail">
      <div class="detail-label">Function:</div>
      <div class="detail-value">${organelle.function}</div>
    </div>
    <div class="detail">
      <div class="detail-label">Count in this cell:</div>
      <div class="detail-value">${organelle.count}</div>
    </div>
    <div class="detail">
      <div class="detail-label">Relative size:</div>
      <div class="detail-value">${organelle.size} units</div>
    </div>
  `;
}

// Event Listeners
function setupEventListeners() {
  // Tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCellType = btn.dataset.cell;
      createCell(currentCellType);
      updateInfoPanel();
    });
  });
  
  // Control buttons
  document.getElementById('toggleRotation').addEventListener('click', (e) => {
    autoRotate = !autoRotate;
    controls.autoRotate = autoRotate;
    e.currentTarget.classList.toggle('active', autoRotate);
  });
  
  document.getElementById('toggleLabels').addEventListener('click', (e) => {
    labelsVisible = !labelsVisible;
    updateLabels();
    e.currentTarget.classList.toggle('active', labelsVisible);
  });
  
  document.getElementById('resetView').addEventListener('click', () => {
    camera.position.set(0, 20, 60);
    controls.target.set(0, 0, 0);
    controls.update();
  });
  
  document.getElementById('zoomIn').addEventListener('click', () => {
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    camera.position.addScaledVector(direction, 5);
  });
  
  document.getElementById('zoomOut').addEventListener('click', () => {
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    camera.position.addScaledVector(direction, -5);
  });
  
  // Mouse interaction
  renderer.domElement.addEventListener('click', onCanvasClick);
  
  // Window resize
  window.addEventListener('resize', onWindowResize);
}

// Canvas Click Handler
function onCanvasClick(event) {
  const rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cellGroup.children, true);
  
  if (intersects.length > 0) {
    const object = intersects[0].object;
    if (object.userData.organelle) {
      selectOrganelle(object);
    }
  }
}

// Window Resize Handler
function onWindowResize() {
  const container = renderer.domElement.parentElement;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

// Animation Loop
function animate() {
  requestAnimationFrame(animate);
  
  controls.update();
  updateLabelPositions();
  
  // Gentle rotation of organelles
  if (cellGroup) {
    cellGroup.children.forEach((child, i) => {
      if (child.userData.type === 'mitochondria' || child.userData.type === 'lysosomes') {
        child.rotation.y += 0.005;
      }
    });
  }
  
  renderer.render(scene, camera);
}

// Start application
init();