import type { Project } from './types';

export const projects: Project[] = [
	{
		id: 'decathlon',
		company: 'Decathlon',
		period: '12/2024 - 12/2025',
		duration: '15 mois',
		role: 'Développeur Web dominante Front',
		summary:
			"AB Testing & optimisation de l'expérience utilisateur sur Decathlon.fr pour maximiser la valeur ajoutée.",
		stack: ['Svelte', 'TypeScript', 'GCP', 'Jest', 'Strapi', 'Tailwind', 'Datadog'],
		color: '#00b4d8',
		accent: '#90e0ef',
		highlights: [
			'AB Tests dev, décision & conclusion',
			'Tests unitaires Jest + Cucumber',
			'Monitoring GCP & analyse comportementale',
			'Intégration CMS Strapi, PhraseApp, Statsig, DY'
		],
		achievements: [
			"Nous avons pu augmenter la V+ sur l'année grâce aux AB positifs",
			'Les conclusions tirés grâce aux tests pourront aider à donner la direction pour le successeur de Decathlon.fr : la version Revamp'
		],
		imageUrl: 'decathlon'
	},
	{
		id: 'renault-kpi',
		company: 'Atos / Renault',
		period: '04/2024 - 12/2024',
		duration: '9 mois',
		role: 'Full Stack Tech Lead Back',
		summary:
			"Application d'affichage de KPI industriels mondiaux pour les usines Renault, avec effet futuriste sur écrans géants.",
		stack: ['NestJS', 'NextJS', 'ThreeJS', 'GSAP', 'Socket.io', 'GCP', 'Looker API'],
		color: '#f4a261',
		accent: '#e9c46a',
		highlights: [
			'Temps réel WebSocket (Socket.io)',
			'Optimisation requêtes Looker API',
			'MVP livré en 3 mois',
			'Animations 3D GSAP + ThreeJS'
		],
		achievements: [
			'Application livrée dans les temps, équipes techniques convaincus et chef des équipes techniques Renault satisfait'
		],
		imageUrl: 'tcr-connect'
	},
	{
		id: 'sanofi',
		company: 'Eviden / Sanofi',
		period: '02/2024 - 05/2024',
		duration: '4 mois',
		role: 'Développeur Full Stack',
		summary:
			'Centralisateur de KPI pour les usines Sanofi avec conseils de performance et UX adaptative selon les seuils.',
		stack: ['NestJS', 'NextJS', 'AWS', 'TypeORM', 'MySQL', 'Jest', 'SonarQube'],
		color: '#7b2d8b',
		accent: '#c77dff',
		highlights: ['Querying SQL TypeORM', 'Tests unitaires & e2e', 'Déploiement & BDD sur AWS'],
		achievements: ['Application mise en production dans les délais']
	},
	{
		id: 'renault-hubl',
		company: 'Eviden / Renault',
		period: '11/2022 - 02/2024',
		duration: '16 mois',
		role: 'Front-end & Architecte',
		summary:
			'"Hubb\'l" — outil de gestion des flux de véhicules en production, avec formulaires dynamiques complexes.',
		stack: ['Angular', 'Java', 'PostgreSQL', 'Figma', 'Cypress', 'GitHub Actions'],
		color: '#2d6a4f',
		accent: '#52b788',
		highlights: [
			'Formulaires dynamiques avec auto-save',
			'Collaboration internationale (EN courant)',
			'Tests e2e automatisés CI/CD',
			'Architecture API & modèle de données'
		],
		achievements: [
			'Projet livré et utilisé en production',
			'Démonstrations réussies auprès du client et des équipes techniques'
		]
	},
	{
		id: 'sncf',
		company: 'Atos / SNCF',
		period: '10/2021 - 07/2022',
		duration: '10 mois',
		role: 'Full Stack - GCP & 3D',
		summary:
			'"Advise" — plateforme d\'édition et visualisation de contenu immersif 3D pour musées, SNCF et retailers.',
		stack: ['React', 'NestJS', 'BabylonJS', 'GCP', 'TypeScript'],
		color: '#e63946',
		accent: '#ff6b6b',
		highlights: [
			'Scènes 3D optimisées BabylonJS',
			'Pipeline asset 3D → GCP → client',
			'Export offline avec moteur de rendu',
			'Support multi-utilisateur immersif'
		],
		achievements: [
			"Mise en place des features et déploiement avec succès de l'application",
			"Utilisation de l'application pour plusieurs scène (Musée, marketplace...)"
		],
		imageUrl: 'advise'
	},
	{
		id: 'ugap',
		company: 'Atos / UGAP',
		period: '02/2021 - 10/2021',
		duration: '9 mois',
		role: 'Développeur Front-end',
		summary:
			'Gestionnaire de documents public avec gestion de droits, sauvegarde fiable et enregistrement automatique.',
		stack: ['Vue.js', 'NodeJS', 'GitLab', 'Docker'],
		color: '#023e8a',
		accent: '#4cc9f0',
		highlights: [
			'Système de gestion de rôles & droits',
			'Récupération de mot de passe',
			'Dockerisation du projet',
			'Architecture sécurisée secteur public'
		],
		achievements: [
			'Mise en production avec succès',
			'Réponse qualitative auprès des besoins du client'
		]
	},
	{
		id: 'koela',
		company: 'Atos — Interne',
		period: '05/2019 - 01/2021',
		duration: '21 mois',
		role: 'Développeur Full Stack',
		summary:
			'"Koela" — outil interne de gestion d\'emploi du temps, CRA et coûts pour les collaborateurs Atos.',
		stack: ['Angular', 'Node.js', 'MongoDB', 'Docker', 'Cypress', 'Swagger', 'TypeScript'],
		color: '#6d6875',
		accent: '#c9b1bd',
		highlights: [
			'Architecture from scratch',
			'SQL & NoSQL conception',
			'CI/CD + SonarQube',
			'Onboarding & squad management'
		],
		achievements: [
			'Répondre aux besoins interne',
			'Construire une base de projet résiliente a l\'évolution et "futur proof" (encore utilisé en production aujourd\'hui)'
		],
		imageUrl: 'koela'
	}
];

export const skills = {
	'Front-end': ['Svelte', 'Angular', 'React', 'Vue.js', 'NextJS', 'TypeScript', 'Tailwind', 'GSAP'],
	'Back-end': ['NestJS', 'Node.js', 'Java', 'TypeORM', 'Swagger', 'REST API'],
	'3D & Animation': ['Three.js', 'Babylon.js', 'WebGL', 'GSAP', '3D Experience'],
	'Cloud & DevOps': ['GCP', 'AWS', 'Docker', 'GitHub Actions', 'GitLab CI', 'SonarQube'],
	'Tests & Qualité': ['Jest', 'Cypress', 'Cucumber', 'Svelte Testing Library'],
	'Bases de données': ['PostgreSQL', 'MySQL', 'MongoDB', 'TypeORM']
};
