<script lang="ts">
	import Cv from '../../lib/components/Cv.svelte';
	import exp from '../../lib/assets/exp.json';
	import { onMount } from 'svelte';

	let pdfElement: HTMLElement | null;

	onMount(async () => {
		pdfElement = document.getElementById('cv-sheet');
	});

	async function downloadPDF() {
		const html2pdf = (await import('html2pdf.js')).default;

		if (!pdfElement) {
			return;
		}

		html2pdf()
			.set({
				margin: [0, 0, 0, 0],
				filename: 'Antoine_Bon_CV.pdf',
				image: { type: 'jpeg', quality: 1 },
				html2canvas: { scale: 2, logging: true, dpi: 192, letterRendering: true },
				jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
			})
			.from(pdfElement)
			.save();
	}
</script>

<div class="mx-auto w-fit p-5">
	<div class="mb-6 flex w-full">
		<button
			on:click={downloadPDF}
			class="mx-auto cursor-pointer rounded bg-black px-6 py-3 text-white shadow hover:bg-gray-800"
		>
			Télécharger en PDF
		</button>
	</div>

	<Cv cvContent={exp} />

	<div class="m-6 flex w-full">
		<button
			on:click={downloadPDF}
			class="mx-auto cursor-pointer rounded bg-black px-6 py-3 text-white shadow hover:bg-gray-800"
		>
			Télécharger en PDF
		</button>
	</div>
</div>
