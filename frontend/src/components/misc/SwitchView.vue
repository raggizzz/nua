<template>
	<component
		:is="is"
		class="switch-view"
	>
		<slot />
	</component>
</template>

<script setup lang="ts">
import type {Component} from 'vue'

withDefaults(defineProps<{
	is?: string | Component,
}>(), {
	is: 'div',
})
</script>

<style lang="scss" scoped>
.switch-view {
	background: var(--grey-100);
	display: inline-flex;
	gap: 2px;
	border-radius: $radius;
	font-size: .8125rem;
	padding: 3px;
}

::v-slotted(.switch-view-button) {
	padding: .4rem .8rem;
	display: block;
	white-space: nowrap;
	border-radius: $radius-small;
	color: var(--text-muted);
	font-weight: 500;
	transition: color $transition, background-color $transition, box-shadow $transition;

	&:hover {
		color: var(--text-strong);
	}

	&.is-active {
		color: var(--switch-view-color);
		background: var(--switch-view-active-background);
		font-weight: 600;
		box-shadow: var(--shadow-sm);
	}
}
</style>
