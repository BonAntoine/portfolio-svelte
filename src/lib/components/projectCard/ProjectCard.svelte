<script lang="ts">
	import Calendar from '../Icons/Calendar.svelte';
	import Group from '../Icons/Group.svelte';
	import Trophy from '../Icons/Trophy.svelte';
	import type { Project } from '$lib/types';

	export let project: Project;
</script>

<div
	class="glass-card group flex flex-col gap-6 overflow-hidden rounded-2xl p-1 transition-all duration-500 hover:border-blue-500/50 md:flex-row"
>
	<div class="relative w-full overflow-hidden rounded-xl md:w-2/5">
		{#if project.imageUrl}
			{#await import(`$lib/assets/projectImages/${project.imageUrl}.png`) then { default: src }}
				<img
					{src}
					alt={project.company}
					class="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full"
				/>
			{/await}
		{:else}
			<div class="card-img-placeholder ">
				<span>{project.company.split('/').pop().trim().slice(0, 2).toUpperCase()}</span>
			</div>
		{/if}
		<div class="absolute inset-0 bg-linear-to-t from-gray-900 to-transparent opacity-60"></div>
		<div class="absolute bottom-4 left-4">
			<span
				class="rounded-full bg-blue-600 px-3 py-1 text-xs font-bold tracking-wider text-white uppercase"
			>
				{project.company}
			</span>
		</div>
	</div>

	<div class="flex flex-1 flex-col p-6">
		<div class="mb-2 flex items-start justify-between">
			<h3 class="text-2xl font-bold text-white transition-colors group-hover:text-blue-400">
				{project.role}
			</h3>
			<span class="flex items-center gap-1 text-sm text-gray-400">
				<Calendar size={14} />
				{project.period}
			</span>
		</div>

		<p class="mb-4 text-sm leading-relaxed text-gray-400 italic">
			"{project.summary}"
		</p>

		<div class="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
			<div>
				<h4
					class="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-blue-400 uppercase"
				>
					<Group size={14} /> Réalisations
				</h4>
				<ul class="space-y-1">
					{#each project.highlights as highlight, idx}
						<li key={idx} class="flex items-start gap-2 text-xs text-gray-300">
							<span class="text-blue-500">•</span>
							{highlight}
						</li>
					{/each}
				</ul>
			</div>
			<div>
				<h4
					class="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-green-400 uppercase"
				>
					<Trophy size={14} /> Résultats
				</h4>
				<ul class="space-y-1">
					{#each project.achievements as achievement, idx}
						<li key={idx} class="flex items-start gap-2 text-xs text-gray-300">
							<span class="text-green-500">✓</span>
							{achievement}
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<div class="mt-auto flex flex-wrap gap-2 border-t border-gray-800 pt-4">
			{#each project.stack as tech}
				<span
					class="rounded border border-gray-700 bg-gray-800/50 px-2 py-1 text-[10px] text-gray-400"
				>
					{tech}
				</span>
			{/each}
		</div>
	</div>
</div>
