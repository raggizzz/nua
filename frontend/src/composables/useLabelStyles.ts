import type {Label} from '@/client/generated'

export function getLabelColor(label: Label): string {
	const color = label.hex_color ?? ''
	if (color === '' || color.startsWith('#') || color.startsWith('var(')) {
		return color
	}

	return `#${color}`
}

export function useLabelStyles() {
	function getLabelStyles(label: Label) {
		const color = getLabelColor(label)
		// Nua: soft tinted pills instead of saturated blocks.
		if (!color) {
			return {
				'background': 'var(--grey-100)',
				'color': 'var(--grey-800)',
			}
		}
		return {
			'background': `color-mix(in srgb, ${color} 14%, var(--white))`,
			'color': `color-mix(in srgb, ${color} 55%, var(--text-strong))`,
		}
	}

	return {
		getLabelStyles,
	}
}
