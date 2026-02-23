export interface Project {
	id: string;
	company: string;
	period: string;
	duration: string;
	role: string;
	summary: string;
	stack: string[];
	color: string;
	accent: string;
	highlights: string[];
	achievements: string[];
	imageUrl?: string;
};
