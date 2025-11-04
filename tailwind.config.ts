import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/data/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			colors: {
				// New Dark Theme Colors
				'bg-primary': 'var(--bg-primary)',
				'bg-secondary': 'var(--bg-secondary)',
				'bg-tertiary': 'var(--bg-tertiary)',
				'bg-elevated': 'var(--bg-elevated)',

				'accent-primary': {
					DEFAULT: 'var(--accent-primary)',
					dark: 'var(--accent-primary-dark)',
					light: 'var(--accent-primary-light)',
				},
				'accent-secondary': 'var(--accent-secondary)',

				'text-primary': 'var(--text-primary)',
				'text-secondary': 'var(--text-secondary)',
				'text-muted': 'var(--text-muted)',
				'text-inverse': 'var(--text-inverse)',
				'text-white': 'var(--text-white)',

				success: 'var(--success)',
				error: 'var(--error)',
				warning: 'var(--warning)',

				border: 'var(--border-default)',
				'border-subtle': 'var(--border-subtle)',

				// Backwards Compatibility
				background: 'var(--bg-primary)',
				foreground: 'var(--text-primary)',
				primary: 'var(--primary)',
				darkPrimary: 'var(--darkPrimary)',
				secondary: 'var(--secondary)',
				tertiary: 'var(--tertiary)',
				claude: 'var(--claude)',
				claudeBackground: 'var(--claudeBackground)',
				buy: 'var(--buy)',
				buyWithOpacity: 'var(--buyOpacity)',
				buyLight: 'var(--buyLight)',
				sell: 'var(--sell)',
				sellWithOpacity: 'var(--sellOpacity)',
				sellLight: 'var(--sellLight)',
				customBlue: 'var(--customBlue)',
				customOrange: 'var(--customOrange)',
				customYellow: 'var(--customYellow)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			},
			gridTemplateColumns: {
				'42': 'repeat(42, minmax(0, 1fr))',
				'40': 'repeat(40, minmax(0, 1fr))',
				'27': 'repeat(27, minmax(0, 1fr))',
				'20': 'repeat(20, minmax(0, 1fr))'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
