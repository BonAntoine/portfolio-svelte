<script lang="ts">
	export let cvContent;
	import profil from '../assets/profil.png';
	import linkedinSrc from '../assets/linkedinIcon.png';
	import githubSrc from '../assets/githubIcon.png';
	import Badge from './Badge.svelte';
</script>

<div
	id="cv-sheet"
	class="mx-auto grid h-[296.8mm] w-[210mm] grid-cols-[70mm_1fr]
         border border-[#d1d5db] bg-[#ffffff] font-sans text-[12px]
         leading-tight text-[#111111]"
>
	<!-- COLONNE GAUCHE -->
	<aside class="space-y-4 border-r border-[#e5e7eb] bg-[#dcefff] p-6">
		<img class="mx-auto h-42 w-42 rounded-full bg-cover bg-no-repeat" src={profil} alt="profil" />

		<!-- Contact -->
		<section>
			<h2 class="pdf-section-title">Coordonnées</h2>
			<div class="flex">
				<div class="mr-6">
					<h3 class="text-[16px] font-bold">Téléphone</h3>
					<p class="text-[16px]">{cvContent.contact.phone}</p>
				</div>
				<div class="inline-flex w-12 rounded bg-white text-white">
					<a href="https://www.linkedin.com/in/antoine-bon-1b23b012b/" target="”_blank”">
						<img src={linkedinSrc} alt="linkedin" />
					</a>
				</div>
			</div>
			<h3 class="text-[16px] font-bold">E-mail</h3>
			<p class="mb-2 text-[16px]">{cvContent.contact.email}</p>

			<h3 class="text-[16px] font-bold">Portfolio</h3>
			<a class="mb-2 text-[16px] underline" href="https://antoinebon.com" target="_blank"
				>antoinebon.com</a
			>
		</section>

		<!-- Formation-->
		<section>
			<h2 class="pdf-section-title">Formations</h2>
			{#each cvContent.trainings as training}
				<div class="mb-2">
					<p class="text-[#333]">{training.name} - {training.date}</p>
				</div>
			{/each}
		</section>

		<!-- Skills -->
		<section>
			<h2 class="pdf-section-title">Compétences</h2>

			{#each Object.entries(cvContent.skills) as [group, skills]}
				<div class="mb-1">
					<p class="font-semibold text-[#333] capitalize">
						{group}
					</p>
					<div class="mt-1 flex flex-wrap gap-1">
						{#each skills as skill}
							<Badge msg={skill} />
						{/each}
					</div>
				</div>
			{/each}
		</section>

		<!-- Parcours scolaire -->
		<section>
			<h2 class="pdf-section-title">Parcours scolaire</h2>

			{#each cvContent.education as edu}
				<div class="mb-2">
					<div class="flex justify-between">
						<p class="font-semibold">{edu.degree}</p>
						<p class="text-[#666]">{edu.period}</p>
					</div>
					<p class="text-[#555]">{@html edu.details}</p>
				</div>
			{/each}
		</section>

		<!-- Centres d'intérêt -->
		<section>
			<h2 class="pdf-section-title">Centres d’intérêt</h2>
			<p>{cvContent.interests.join(' · ')}</p>
		</section>
	</aside>

	<!-- COLONNE DROITE -->
	<main class="pt-4 pr-6 pl-6">
		<!-- Header -->
		<div class="text-right">
			<h1 class="pb-1 text-[60px] font-bold tracking-tight">
				{cvContent.personal.name}
			</h1>
			<p class="text-[20px] font-medium text-[#444444]">
				{cvContent.personal.title}
			</p>
			<p class="text-[#666666]">
				{cvContent.personal.experienceSummary}
			</p>
		</div>

		<h2 class="border-[#d1d5db] pt-4 text-[18px] font-semibold">Expériences professionnelles</h2>

		{#each cvContent.experience as job, index}
			<div>
				<p class="my-2 border-b border-[#d1d5db] pb-2 text-center text-[#888]">
					{#if index === 0}Freelance{/if}
					{#if index === 1}Eviden{/if}
					{#if index === 3}Atos{/if}
				</p>
			</div>

			<article class="space-y-1">
				<div class="flex items-baseline justify-between">
					<h3 class="text-[16px] font-bold">
						{job.company}
					</h3>
					<span class="text-[14px] text-[#666]">
						{job.period}
					</span>
				</div>

				<p class="font-medium text-[#333]">
					{job.role}
				</p>

				<p class="text-[#444]">
					{job.description}
				</p>

				<ul class="pdf-list text-[#444]">
					{#each job.responsibilities as item}
						<li>{item}</li>
					{/each}
				</ul>

				<p class="text-[11px] text-[#666] italic">
					{job.technologies?.join(' · ')}
				</p>
			</article>
		{/each}
	</main>
</div>

<style>
	.pdf-section-title {
		font-weight: 600;
		font-size: 18px;
		margin-bottom: 10px;
	}

	.pdf-list li {
		display: grid;
		grid-template-columns: 10px 1fr;
		column-gap: 6px;
	}

	.pdf-list li::before {
		content: '•';
		text-align: center;
	}
</style>
