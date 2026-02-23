<script lang="ts">
	import type { Project } from './../../types.ts';
	import { projects, skills } from '$lib/experienceConstant';
	import { onMount, onDestroy } from 'svelte';
	import * as THREE from 'three';
	import { browser } from '$app/environment';
	import profil from '$lib/assets/profil.png';
	import ProjectCard from '../projectCard/ProjectCard.svelte';

	let isLoading: boolean = true;
	let activeSection: string = 'hero';
	let activeProject: Project | null = null;
	let canvasEl: HTMLCanvasElement;
	let renderer: THREE.WebGLRenderer,
		scene: THREE.Scene,
		camera: THREE.PerspectiveCamera,
		animFrameId: number;
	let particlesMesh: THREE.Points, ringMesh: THREE.Mesh;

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
			new THREE.Color('#52b788')
		];

		for (let i = 0; i < count; i++) {
			positions[i * 3] = (Math.random() - 0.5) * 20;
			positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
			positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
			const c = palette[Math.floor(Math.random() * palette.length)];
			colors[i * 3] = c.r;
			colors[i * 3 + 1] = c.g;
			colors[i * 3 + 2] = c.b;
		}

		const geo = new THREE.BufferGeometry();
		geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
		geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

		const mat = new THREE.PointsMaterial({
			size: 0.04,
			vertexColors: true,
			transparent: true,
			opacity: 0.7
		});
		particlesMesh = new THREE.Points(geo, mat);
		scene.add(particlesMesh);

		// ── Floating torus ring ──
		const torusGeo = new THREE.TorusGeometry(2.5, 0.02, 16, 200);
		const torusMat = new THREE.MeshBasicMaterial({
			color: '#00b4d8',
			transparent: true,
			opacity: 0.2
		});
		ringMesh = new THREE.Mesh(torusGeo, torusMat);
		scene.add(ringMesh);

		const torusGeo2 = new THREE.TorusGeometry(3.2, 0.01, 16, 200);
		const torusMat2 = new THREE.MeshBasicMaterial({
			color: '#f4a261',
			transparent: true,
			opacity: 0.15
		});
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

	let mouseX = 0,
		mouseY = 0;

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
		isLoading = false;
	});

	onDestroy(() => {
		if (browser) {
			cancelAnimationFrame(animFrameId);
			window.removeEventListener('mousemove', onMouseMove);
		}
		renderer?.dispose();
	});

	function scrollTo(id) {
		activeSection = id;
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}

	function openProject(p) {
		activeProject = p;
	}
	function closeProject() {
		activeProject = null;
	}
</script>

<!-- ══ Markup ══════════════════════════════════════════════ -->

<svelte:window
	on:scroll={() => {
		const sections = ['hero', 'about', 'projects', 'skills', 'contact'];
		for (const id of sections) {
			const el = document.getElementById(id);
			if (el) {
				const rect = el.getBoundingClientRect();
				if (rect.top <= 120 && rect.bottom >= 120) {
					activeSection = id;
					break;
				}
			}
		}
	}}
/>

{#if isLoading}
	<div class="loading-screen">Loading</div>
{/if}
<!-- Three.js canvas background -->
<canvas bind:this={canvasEl} class="canvas-bg"></canvas>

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
		<p class="hero-tag">Ingénieur Full Stack</p>
		<h1>Antoine<br /><span class="gradient-text">Bon</span></h1>
		<p class="hero-sub">Développement web résilient · React · Svelte · Angular · NestJS</p>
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
					Développeur full stack avec <strong>6 ans d’expérience</strong>, je conçois et maintiens
					des applications web modernes et scalable. Je travaille principalement avec les
					écosystèmes
					<strong>JavaScript/TypeScript (Vue, React, Angular, Svelte)</strong> et
					<strong>Node.js/NestJS</strong>, avec un fort accent sur la qualité du code et les tests
					automatisés. J'ai de l'experiences dans le domaine du retail et de l'ecommerce, ayant
					principalement travaillé pour des grands comptes comme <em>Decathlon</em>,
					<em>Renault</em> et <em>Sanofi</em>.
				</p>
				<p>
					Passionné par l'expérience utilisateur et les interfaces futuristes, j'ai un attrait
					particulier pour les technologies 3D web — <strong>Three.js</strong>,
					<strong>Babylon.js</strong>
					— et les animations avancées avec <strong>GSAP</strong>.
				</p>
				<div class="about-langs">
					<span class="lang-badge">🇫🇷 Français C2</span>
					<span class="lang-badge">🇬🇧 Anglais B2</span>
				</div>
			</div>
			<div class="about-card">
				<div class="card-img-placeholder">
					<img src={profil} alt="profil" />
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
		<div class="grid grid-cols-1 gap-12">
			{#each projects as p}
				<ProjectCard project={p} on:click={() => openProject(p)} />
				<!-- <button
					class="project-card"
					style="--card-color: {p.color}; --card-accent: {p.accent};"
					on:click={() => openProject(p)}
				>
					<div class="card-img-placeholder small">
						<span>{p.company.split('/').pop().trim().slice(0, 2).toUpperCase()}</span>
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
				</button> -->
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
		<a href="mailto:bon.antoine.ab@gmail.com" class="btn-primary big">bon.antoine.ab@gmail.com</a>
		<div class="social-links">
			<a href="/cv">CV</a>
			<a href="https://linkedin.com/in/antoine-bon" target="_blank" rel="noopener">LinkedIn</a>
			<a href="https://github.com/antoine-bon" target="_blank" rel="noopener">GitHub</a>
		</div>
	</div>
</section>

<!-- ── Project Modal ── -->
<!-- {#if activeProject}
	<div class="modal-overlay" on:click|self={closeProject}>
		<div
			class="modal"
			style="--card-color: {activeProject.color}; --card-accent: {activeProject.accent};"
		>
			<button class="modal-close" on:click={closeProject}>✕</button>
			<div class="modal-img-placeholder">
				<span>{activeProject.company.split('/').pop().trim().slice(0, 2).toUpperCase()}</span>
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
{/if} -->

<style lang="css">
	@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Syne:wght@700;800&display=swap');
	@import './Portfolio.css';
</style>
