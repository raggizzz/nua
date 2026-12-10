<template>
	<BaseButton
		v-shortcut="SHORTCUTS.toggleMenu"
		class="menu-show-button"
		:title="$t('keyboardShortcuts.toggleMenu')"
		:aria-label="menuActive ? $t('misc.hideMenu') : $t('misc.showMenu')"
		:aria-expanded="menuActive"
		@click="baseStore.toggleMenu()"
		@shortkey="() => baseStore.toggleMenu()"
	/>
</template>

<script setup lang="ts">
import {computed} from 'vue'

import {SHORTCUTS} from '@/constants/shortcuts'
import {useBaseStore} from '@/stores/base'

import BaseButton from '@/components/base/BaseButton.vue'

const baseStore = useBaseStore()
const menuActive = computed(() => baseStore.menuActive)
</script>

<style lang="scss" scoped>
$line-width: 1.05rem;
$size: 2.375rem;

.menu-show-button {
	min-block-size: $size;
	inline-size: $size;
	border-radius: $radius;
	transition: background-color $transition;

	&:hover {
		background: var(--grey-100);
	}

	position: relative;

	$transform-x: translateX(-50%);

	&::before,
	&::after {
		content: '';
		display: block;
		position: absolute;
		block-size: 2px;
		inline-size: $line-width;
		inset-inline-start: 50%;
		transform: $transform-x;
		background-color: var(--grey-500);
		border-radius: 2px;
		transition: all $transition;
	}

	&::before {
		inset-block-start: 50%;
		transform: $transform-x translateY(-0.2rem)
	}

	&::after {
		inset-block-end: 50%;
		transform: $transform-x translateY(0.2rem)
	}

	&:hover,
	&:focus {
		&::before,
		&::after {
			background-color: var(--grey-900);
		}

		&::before {
			transform: $transform-x translateY(-0.26rem);
		}

		&::after {
			transform: $transform-x translateY(0.26rem)
		}
	}
}
</style>
