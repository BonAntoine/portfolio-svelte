<script>
  import { onMount, onDestroy } from 'svelte';
  import * as THREE from 'three';

  // ── Data ─────────────────────────────────────────────────
  const projects = [
    {
      id: 'decathlon',
      company: 'Decathlon',
      period: '12/2024 – Aujourd\'hui',
      duration: '15 mois',
      role: 'Développeur Web (front dominante)',
      summary: 'AB Testing & optimisation de l\'expérience utilisateur sur Decathlon.fr pour maximiser la valeur ajoutée.',
      stack: ['Svelte', 'TypeScript', 'GCP', 'Jest', 'Strapi', 'Tailwind', 'Datadog'],
      color: '#00b4d8',
      accent: '#90e0ef',
      highlights: [
        'AB Tests dev, décision & conclusion',
        'Tests unitaires Jest + Cucumber',
        'Monitoring GCP & analyse comportementale',
        'Intégration CMS Strapi, PhraseApp, Statsig, DY',
      ],
    },
    {
      id: 'renault-kpi',
      company: 'Atos / Renault',
      period: '04/2024 – 12/2024',
      duration: '9 mois',
      role: 'Full Stack Tech Lead Back',
      summary: 'Application d\'affichage de KPI industriels mondiaux pour les usines Renault, avec effet futuriste sur écrans géants.',
      stack: ['NestJS', 'NextJS', 'ThreeJS', 'GSAP', 'Socket.io', 'GCP', 'Looker API'],
      color: '#f4a261',
      accent: '#e9c46a',
      highlights: [
        'Temps réel WebSocket (Socket.io)',
        'Optimisation requêtes Looker API',
        'MVP livré en 3 mois',
        'Animations 3D GSAP + ThreeJS',
      ],
    },
    {
      id: 'sanofi',
      company: 'Eviden / Sanofi',
      period: '02/2024 – 05/2024',
      duration: '4 mois',
      role: 'Full Stack',
      summary: 'Centralisateur de KPI pour les usines Sanofi avec conseils de performance et UX adaptative selon les seuils.',
      stack: ['NestJS', 'NextJS', 'AWS', 'TypeORM', 'MySQL', 'Jest', 'SonarQube'],
      color: '#7b2d8b',
      accent: '#c77dff',
      highlights: [
        'Querying SQL TypeORM',
        'Tests unitaires & e2e',
        'Déploiement & BDD sur AWS',
        'MVP mis en production',
      ],
    },
    {
      id: 'renault-hubl',
      company: 'Eviden / Renault',
      period: '11/2022 – 02/2024',
      duration: '16 mois',
      role: 'Front-end & Architecte',
      summary: '"Hubb\'l" — outil de gestion des flux de véhicules en production, avec formulaires dynamiques complexes.',
      stack: ['Angular', 'Java', 'PostgreSQL', 'Figma', 'Cypress', 'GitHub Actions'],
      color: '#2d6a4f',
      accent: '#52b788',
      highlights: [
        'Formulaires dynamiques avec auto-save',
        'Collaboration internationale (EN courant)',
        'Tests e2e automatisés CI/CD',
        'Architecture API & modèle de données',
      ],
    },
    {
      id: 'sncf',
      company: 'Atos / SNCF',
      period: '10/2021 – 07/2022',
      duration: '10 mois',
      role: 'Full Stack – GCP & 3D',
      summary: '"Advize" — plateforme d\'édition et visualisation de contenu immersif 3D pour musées, SNCF et retailers.',
      stack: ['React', 'NestJS', 'BabylonJS', 'GCP', 'TypeScript'],
      color: '#e63946',
      accent: '#ff6b6b',
      highlights: [
        'Scènes 3D optimisées BabylonJS',
        'Pipeline asset 3D → GCP → client',
        'Export offline avec moteur de rendu',
        'Support multi-utilisateur immersif',
      ],
    },
    {
      id: 'ugap',
      company: 'Atos / UGAP',
      period: '02/2021 – 10/2021',
      duration: '9 mois',
      role: 'Développeur Front-end',
      summary: 'Gestionnaire de documents public avec gestion de droits, sauvegarde fiable et enregistrement automatique.',
      stack: ['Vue.js', 'NodeJS', 'GitLab', 'Docker'],
      color: '#023e8a',
      accent: '#4cc9f0',
      highlights: [
        'Système de gestion de rôles & droits',
        'Récupération de mot de passe',
        'Dockerisation du projet',
        'Architecture sécurisée secteur public',
      ],
    },
    {
      id: 'koela',
      company: 'Atos — Interne',
      period: '05/2019 – 01/2021',
      duration: '21 mois',
      role: 'Développeur Full Stack',
      summary: '"Koela" — outil interne de gestion d\'emploi du temps, CRA et coûts pour les collaborateurs Atos.',
      stack: ['Angular', 'Node.js', 'MongoDB', 'Docker', 'Cypress', 'Swagger', 'TypeScript'],
      color: '#6d6875',
      accent: '#c9b1bd',
      highlights: [
        'Architecture from scratch',
        'SQL & NoSQL conception',
        'CI/CD + SonarQube',
        'Onboarding & squad management',
      ],
    },
  ];

  const skills = {
    'Front-end': ['Svelte', 'Angular', 'React', 'Vue.js', 'NextJS', 'TypeScript', 'Tailwind', 'GSAP'],
    'Back-end': ['NestJS', 'Node.js', 'Java', 'TypeORM', 'Swagger', 'REST API'],
    '3D & Immersif': ['Three.js', 'Babylon.js', 'WebGL', 'GSAP', '3D Experience'],
    'Cloud & DevOps': ['GCP', 'AWS', 'Docker', 'GitHub Actions', 'GitLab CI', 'SonarQube'],
    'Tests & Qualité': ['Jest', 'Cypress', 'Cucumber', 'Svelte Testing Library'],
    'Bases de données': ['PostgreSQL', 'MySQL', 'MongoDB', 'TypeORM'],
  };

  // ── State ─────────────────────────────────────────────────
  let activeSection = 'hero';
  let activeProject = null;
  let canvasEl;
  let renderer, scene, camera, animFrameId;
  let particlesMesh, ringMesh;

  // ── Three.js setup ────────────────────────────────────────
  function initThree() {
    renderer = new THREE.WebGLRenderer({ canvas: canvasEl, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 5);

    // ── Particles field ──
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#00b4d8'),
      new THREE.Color('#f4a261'),
      new THREE.Color('#c77dff'),
      new THREE.Color('#52b788'),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.7 });
    particlesMesh = new THREE.Points(geo, mat);
    scene.add(particlesMesh);

    // ── Floating torus ring ──
    const torusGeo = new THREE.TorusGeometry(2.5, 0.02, 16, 200);
    const torusMat = new THREE.MeshBasicMaterial({ color: '#00b4d8', transparent: true, opacity: 0.2 });
    ringMesh = new THREE.Mesh(torusGeo, torusMat);
    scene.add(ringMesh);

    const torusGeo2 = new THREE.TorusGeometry(3.2, 0.01, 16, 200);
    const torusMat2 = new THREE.MeshBasicMaterial({ color: '#f4a261', transparent: true, opacity: 0.15 });
    const ring2 = new THREE.Mesh(torusGeo2, torusMat2);
    ring2.rotation.x = Math.PI / 3;
    scene.add(ring2);

    // ── Window resize ──
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
  }

  let mouseX = 0, mouseY = 0;

  function onMouseMove(e) {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  }

  function animate() {
    animFrameId = requestAnimationFrame(animate);
    const t = Date.now() * 0.001;

    if (particlesMesh) {
      particlesMesh.rotation.y = t * 0.04 + mouseX * 0.1;
      particlesMesh.rotation.x = t * 0.02 + mouseY * 0.05;
    }
    if (ringMesh) {
      ringMesh.rotation.z = t * 0.1;
      ringMesh.rotation.y = t * 0.05;
    }

    camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.05;
    camera.position.y += (mouseY * 0.2 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  onMount(() => {
    initThree();
    window.addEventListener('mousemove', onMouseMove);
  });

  onDestroy(() => {
    cancelAnimationFrame(animFrameId);
    window.removeEventListener('mousemove', onMouseMove);
    renderer?.dispose();
  });

  function scrollTo(id) {
    activeSection = id;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function openProject(p) { activeProject = p; }
  function closeProject() { activeProject = null; }
</script>

<!-- ══ Markup ══════════════════════════════════════════════ -->

<svelte:window on:scroll={() => {
  const sections = ['hero', 'about', 'projects', 'skills', 'contact'];
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) { activeSection = id; break; }
    }
  }
}} />

<!-- Three.js canvas background -->
<canvas bind:this={canvasEl} class="canvas-bg" />

<!-- Navigation -->
<nav>
  <span class="logo">AB<em>.</em></span>
  <ul>
    {#each ['hero', 'about', 'projects', 'skills', 'contact'] as s}
      <li>
        <button class:active={activeSection === s} on:click={() => scrollTo(s)}>
          {s === 'hero' ? 'Accueil' : s.charAt(0).toUpperCase() + s.slice(1)}
        </button>
      </li>
    {/each}
  </ul>
</nav>

<!-- ── HERO ── -->
<section id="hero" class="section hero-section">
  <div class="hero-content">
    <p class="hero-tag">Ingénieur Full Stack · ALTEN</p>
    <h1>Antoine<br/><span class="gradient-text">Bon</span></h1>
    <p class="hero-sub">Développement web & 3D · React · Svelte · Angular · NestJS · ThreeJS</p>
    <div class="hero-cta">
      <button class="btn-primary" on:click={() => scrollTo('projects')}>Voir les projets</button>
      <button class="btn-ghost" on:click={() => scrollTo('contact')}>Me contacter</button>
    </div>
    <div class="hero-stats">
      <div><strong>5+</strong><span>ans d'XP</span></div>
      <div><strong>7</strong><span>missions</span></div>
      <div><strong>20+</strong><span>technos</span></div>
    </div>
  </div>
  <div class="scroll-hint">↓</div>
</section>

<!-- ── ABOUT ── -->
<section id="about" class="section about-section">
  <div class="section-inner">
    <h2 class="section-title">À propos</h2>
    <div class="about-grid">
      <div class="about-text">
        <p>
          Diplômé d'un <strong>Master E-Services (Lille 1, 2020)</strong>, je suis ingénieur consultant
          chez <strong>ALTEN</strong> depuis 2019. Je travaille sur des missions full stack à forte
          dimension front-end et 3D, principalement pour des grands comptes comme <em>Decathlon</em>,
          <em>Renault</em> et <em>Sanofi</em>.
        </p>
        <p>
          Passionné par l'expérience utilisateur et les interfaces futuristes, j'ai un attrait
          particulier pour les technologies 3D web — <strong>Three.js</strong>, <strong>Babylon.js</strong> —
          et les animations avancées avec <strong>GSAP</strong>.
        </p>
        <div class="about-langs">
          <span class="lang-badge">🇫🇷 Français C2</span>
          <span class="lang-badge">🇬🇧 Anglais B2</span>
        </div>
      </div>
      <div class="about-card">
        <div class="card-img-placeholder">
          <span>Photo</span>
        </div>
        <p class="about-card-name">Antoine Bon</p>
        <p class="about-card-role">Ingénieur Full Stack</p>
      </div>
    </div>
  </div>
</section>

<!-- ── PROJECTS ── -->
<section id="projects" class="section projects-section">
  <div class="section-inner">
    <h2 class="section-title">Expériences</h2>
    <div class="projects-grid">
      {#each projects as p}
        <button
          class="project-card"
          style="--card-color: {p.color}; --card-accent: {p.accent};"
          on:click={() => openProject(p)}
        >
          <div class="card-img-placeholder small">
            <span>{p.company.split('/').pop().trim().slice(0,2).toUpperCase()}</span>
          </div>
          <div class="card-body">
            <span class="card-period">{p.period}</span>
            <h3>{p.company}</h3>
            <p class="card-role">{p.role}</p>
            <p class="card-summary">{p.summary}</p>
            <div class="card-stack">
              {#each p.stack.slice(0, 4) as tech}
                <span class="tag">{tech}</span>
              {/each}
              {#if p.stack.length > 4}
                <span class="tag more">+{p.stack.length - 4}</span>
              {/if}
            </div>
          </div>
        </button>
      {/each}
    </div>
  </div>
</section>

<!-- ── SKILLS ── -->
<section id="skills" class="section skills-section">
  <div class="section-inner">
    <h2 class="section-title">Compétences</h2>
    <div class="skills-grid">
      {#each Object.entries(skills) as [cat, items]}
        <div class="skill-group">
          <h4>{cat}</h4>
          <div class="skill-tags">
            {#each items as item}
              <span class="skill-tag">{item}</span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- ── CONTACT ── -->
<section id="contact" class="section contact-section">
  <div class="section-inner center">
    <h2 class="section-title">Contact</h2>
    <p class="contact-sub">Disponible pour de nouvelles missions ou collaborations.</p>
    <a href="mailto:antoine.bon@email.com" class="btn-primary big">antoine.bon@email.com</a>
    <div class="social-links">
      <a href="https://linkedin.com/in/antoine-bon" target="_blank" rel="noopener">LinkedIn</a>
      <a href="https://github.com/antoine-bon" target="_blank" rel="noopener">GitHub</a>
    </div>
  </div>
</section>

<!-- ── Project Modal ── -->
{#if activeProject}
  <div class="modal-overlay" on:click|self={closeProject}>
    <div class="modal" style="--card-color: {activeProject.color}; --card-accent: {activeProject.accent};">
      <button class="modal-close" on:click={closeProject}>✕</button>
      <div class="modal-img-placeholder">
        <span>{activeProject.company.split('/').pop().trim().slice(0,2).toUpperCase()}</span>
        <em>Aperçu du projet</em>
      </div>
      <div class="modal-body">
        <span class="card-period">{activeProject.period} · {activeProject.duration}</span>
        <h2>{activeProject.company}</h2>
        <p class="modal-role">{activeProject.role}</p>
        <p class="modal-summary">{activeProject.summary}</p>
        <h4>Travaux réalisés</h4>
        <ul>
          {#each activeProject.highlights as h}
            <li>{h}</li>
          {/each}
        </ul>
        <h4>Stack technique</h4>
        <div class="card-stack">
          {#each activeProject.stack as tech}
            <span class="tag">{tech}</span>
          {/each}
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  /* ── Reset & base ──────────────────────────────────────── */
  :global(*, *::before, *::after) { box-sizing: border-box; margin: 0; padding: 0; }
  :global(html) { scroll-behavior: smooth; }
  :global(body) {
    background: #060a0f;
    color: #e0e8f0;
    font-family: 'DM Sans', 'Helvetica Neue', sans-serif;
    overflow-x: hidden;
  }

  /* Google Fonts import via @import inside :global */
  :global(@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Syne:wght@700;800&display=swap'));

  /* ── Canvas BG ──────────────────────────────────────────── */
  .canvas-bg {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    pointer-events: none;
    z-index: 0;
  }

  /* ── Nav ────────────────────────────────────────────────── */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.2rem 3rem;
    background: rgba(6, 10, 15, 0.7);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .logo {
    font-family: 'Syne', sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.02em;
  }
  .logo em { color: #00b4d8; font-style: normal; }
  nav ul { list-style: none; display: flex; gap: 0.5rem; }
  nav button {
    background: none; border: none; cursor: pointer;
    color: rgba(255,255,255,0.5);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    padding: 0.4rem 0.9rem;
    border-radius: 2rem;
    transition: color 0.2s, background 0.2s;
  }
  nav button:hover, nav button.active {
    color: #fff;
    background: rgba(255,255,255,0.08);
  }

  /* ── Sections ───────────────────────────────────────────── */
  .section {
    position: relative;
    z-index: 1;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .section-inner {
    width: 100%;
    max-width: 1100px;
    margin: 0 auto;
    padding: 7rem 2rem 4rem;
  }
  .section-inner.center { text-align: center; }
  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 800;
    margin-bottom: 3rem;
    background: linear-gradient(90deg, #e0e8f0 60%, #00b4d8);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* ── Hero ───────────────────────────────────────────────── */
  .hero-section { flex-direction: column; }
  .hero-content {
    max-width: 700px;
    padding: 0 2rem;
    text-align: left;
  }
  .hero-tag {
    font-size: 0.85rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #00b4d8;
    margin-bottom: 1rem;
  }
  .hero-content h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(3.5rem, 10vw, 7rem);
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.03em;
    margin-bottom: 1.5rem;
    color: #fff;
  }
  .gradient-text {
    background: linear-gradient(135deg, #00b4d8 0%, #f4a261 50%, #c77dff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hero-sub { color: rgba(255,255,255,0.5); font-size: 1.05rem; margin-bottom: 2.5rem; }
  .hero-cta { display: flex; gap: 1rem; margin-bottom: 3rem; flex-wrap: wrap; }
  .btn-primary {
    padding: 0.75rem 2rem;
    background: #00b4d8;
    color: #060a0f;
    border: none;
    border-radius: 0.5rem;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: opacity 0.2s, transform 0.2s;
    text-decoration: none;
    display: inline-block;
  }
  .btn-primary:hover { opacity: 0.85; transform: translateY(-1px); }
  .btn-primary.big { font-size: 1.1rem; padding: 1rem 2.5rem; }
  .btn-ghost {
    padding: 0.75rem 2rem;
    background: transparent;
    color: #e0e8f0;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 0.5rem;
    font-weight: 500;
    font-size: 0.95rem;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: border-color 0.2s, background 0.2s;
  }
  .btn-ghost:hover { border-color: #00b4d8; background: rgba(0,180,216,0.06); }
  .hero-stats {
    display: flex;
    gap: 3rem;
  }
  .hero-stats div { display: flex; flex-direction: column; }
  .hero-stats strong { font-family: 'Syne', sans-serif; font-size: 1.8rem; color: #fff; }
  .hero-stats span { font-size: 0.8rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 0.08em; }
  .scroll-hint {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    color: rgba(255,255,255,0.25);
    font-size: 1.5rem;
    animation: bounce 2s infinite;
  }
  @keyframes bounce {
    0%, 100% { transform: translateX(-50%) translateY(0); }
    50% { transform: translateX(-50%) translateY(8px); }
  }

  /* ── About ──────────────────────────────────────────────── */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 4rem;
    align-items: start;
  }
  .about-text p { color: rgba(255,255,255,0.7); line-height: 1.8; margin-bottom: 1.2rem; }
  .about-text strong { color: #fff; }
  .about-text em { color: #00b4d8; font-style: normal; }
  .about-langs { display: flex; gap: 0.75rem; margin-top: 1.5rem; flex-wrap: wrap; }
  .lang-badge {
    padding: 0.4rem 1rem;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 2rem;
    font-size: 0.85rem;
    color: rgba(255,255,255,0.7);
  }
  .about-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 1rem;
    overflow: hidden;
    text-align: center;
    padding-bottom: 1.5rem;
  }
  .about-card-name { font-family: 'Syne', sans-serif; font-weight: 700; margin-top: 1rem; }
  .about-card-role { color: #00b4d8; font-size: 0.85rem; margin-top: 0.3rem; }

  /* ── Placeholder images ─────────────────────────────────── */
  .card-img-placeholder {
    width: 100%;
    aspect-ratio: 16/9;
    background: linear-gradient(135deg, rgba(var(--card-color-rgb, 0,180,216),0.15) 0%, rgba(255,255,255,0.03) 100%);
    border: 1px dashed rgba(255,255,255,0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: rgba(255,255,255,0.3);
    font-size: 0.8rem;
    gap: 0.5rem;
    position: relative;
    overflow: hidden;
  }
  .card-img-placeholder::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 50%, var(--card-color, #00b4d8) 0%, transparent 70%);
    opacity: 0.08;
  }
  .card-img-placeholder span {
    font-family: 'Syne', sans-serif;
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--card-color, #00b4d8);
    opacity: 0.5;
  }
  .card-img-placeholder.small { aspect-ratio: 3/1; }
  .card-img-placeholder.small span { font-size: 1.8rem; }
  .about-card .card-img-placeholder { aspect-ratio: 1; }
  .about-card .card-img-placeholder span { font-size: 3rem; }

  /* ── Projects ───────────────────────────────────────────── */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.5rem;
  }
  .project-card {
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 1rem;
    overflow: hidden;
    cursor: pointer;
    text-align: left;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
    font-family: 'DM Sans', sans-serif;
    color: inherit;
  }
  .project-card:hover {
    border-color: var(--card-color);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 20px rgba(0,0,0,0.1);
  }
  .card-body { padding: 1.25rem; }
  .card-period { font-size: 0.75rem; color: var(--card-accent); text-transform: uppercase; letter-spacing: 0.08em; }
  .card-body h3 {
    font-family: 'Syne', sans-serif;
    font-size: 1.15rem;
    font-weight: 700;
    margin: 0.4rem 0 0.2rem;
    color: #fff;
  }
  .card-role { font-size: 0.82rem; color: var(--card-color); margin-bottom: 0.7rem; }
  .card-summary { font-size: 0.88rem; color: rgba(255,255,255,0.55); line-height: 1.5; margin-bottom: 1rem; }
  .card-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .tag {
    padding: 0.2rem 0.6rem;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 0.3rem;
    font-size: 0.75rem;
    color: rgba(255,255,255,0.6);
  }
  .tag.more { color: var(--card-color); border-color: var(--card-color); }

  /* ── Skills ─────────────────────────────────────────────── */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 2rem;
  }
  .skill-group h4 {
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #00b4d8;
    margin-bottom: 0.9rem;
  }
  .skill-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .skill-tag {
    padding: 0.35rem 0.85rem;
    background: rgba(0,180,216,0.08);
    border: 1px solid rgba(0,180,216,0.2);
    border-radius: 2rem;
    font-size: 0.83rem;
    color: rgba(255,255,255,0.75);
    transition: background 0.2s;
  }
  .skill-tag:hover { background: rgba(0,180,216,0.16); }

  /* ── Contact ────────────────────────────────────────────── */
  .contact-sub { color: rgba(255,255,255,0.5); margin-bottom: 2rem; font-size: 1.1rem; }
  .social-links { display: flex; justify-content: center; gap: 2rem; margin-top: 2rem; }
  .social-links a { color: rgba(255,255,255,0.4); text-decoration: none; font-size: 0.9rem; transition: color 0.2s; }
  .social-links a:hover { color: #00b4d8; }

  /* ── Modal ──────────────────────────────────────────────── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 200;
    background: rgba(6,10,15,0.85);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }
  .modal {
    background: #0d1520;
    border: 1px solid var(--card-color);
    border-radius: 1.2rem;
    max-width: 620px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
    box-shadow: 0 0 60px rgba(0,0,0,0.5), 0 0 30px var(--card-color, transparent);
  }
  .modal-close {
    position: absolute;
    top: 1rem; right: 1rem;
    background: rgba(255,255,255,0.08);
    border: none;
    color: #fff;
    width: 2rem; height: 2rem;
    border-radius: 50%;
    cursor: pointer;
    font-size: 0.85rem;
    z-index: 10;
    transition: background 0.2s;
  }
  .modal-close:hover { background: rgba(255,255,255,0.15); }
  .modal-body { padding: 1.5rem 1.75rem 2rem; }
  .modal-body h2 {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    color: #fff;
    margin: 0.4rem 0 0.3rem;
  }
  .modal-role { color: var(--card-color); font-size: 0.9rem; margin-bottom: 1rem; }
  .modal-summary { color: rgba(255,255,255,0.65); line-height: 1.7; margin-bottom: 1.5rem; }
  .modal-body h4 {
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--card-accent, #00b4d8);
    margin-bottom: 0.75rem;
    margin-top: 1.25rem;
  }
  .modal-body ul { padding-left: 1.2rem; }
  .modal-body li { color: rgba(255,255,255,0.65); line-height: 1.7; margin-bottom: 0.3rem; font-size: 0.9rem; }

  /* ── Responsive ─────────────────────────────────────────── */
  @media (max-width: 768px) {
    nav { padding: 1rem 1.2rem; }
    nav ul { gap: 0; }
    nav button { padding: 0.35rem 0.6rem; font-size: 0.8rem; }
    .hero-content h1 { font-size: clamp(2.8rem, 13vw, 5rem); }
    .about-grid { grid-template-columns: 1fr; }
    .about-card { max-width: 240px; }
    .hero-stats { gap: 2rem; }
  }
</style>
