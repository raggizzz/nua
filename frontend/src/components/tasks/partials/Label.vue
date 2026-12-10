<script setup lang="ts">
import type {Label} from '@/client/generated'
import {getLabelColor} from '@/composables/useLabelStyles'

defineProps<{
	label: Label
}>()
</script>

<template>
	<span
		:key="label.id"
		:style="{'--label-color': getLabelColor(label) || 'var(--grey-400)'}"
		class="tag nua-label"
	>
		<span>{{ label.title }}</span>
	</span>
</template>

<style lang="scss" scoped>
// Soft pill: tinted background, dot in the label colour, ink-leaning text.
.nua-label {
	gap: .35rem;
	background: color-mix(in srgb, var(--label-color) 13%, var(--white));
	color: color-mix(in srgb, var(--label-color) 55%, var(--text-strong));
	border: 1px solid color-mix(in srgb, var(--label-color) 22%, transparent);
	font-weight: 500;
	block-size: 1.45rem;

	&::before {
		content: "";
		inline-size: 6px;
		block-size: 6px;
		border-radius: 50%;
		background: var(--label-color);
		flex: 0 0 auto;
	}
}
</style>
