<template>
	<span
		v-if="!done && (showAll || priority >= minimumPriority)"
		:class="{
			'negligible': priority <= priorities.LOW,
			'not-so-high': priority > priorities.LOW && priority < priorities.HIGH,
			'high-priority': priority >= priorities.HIGH
		}"
		class="priority-label"
	>
		<span class="icon">
			<Icon
				v-if="priority >= priorities.HIGH"
				icon="exclamation-circle"
			/>
			<Icon
				v-else
				icon="exclamation"
			/>
		</span>
		<span>
			<template v-if="priority === priorities.UNSET">{{ $t('task.priority.unset') }}</template>
			<template v-if="priority === priorities.LOW">{{ $t('task.priority.low') }}</template>
			<template v-if="priority === priorities.MEDIUM">{{ $t('task.priority.medium') }}</template>
			<template v-if="priority === priorities.HIGH">{{ $t('task.priority.high') }}</template>
			<template v-if="priority === priorities.URGENT">{{ $t('task.priority.urgent') }}</template>
			<template v-if="priority === priorities.DO_NOW">{{ $t('task.priority.doNow') }}</template>
		</span>
	</span>
</template>

<script setup lang="ts">
import {computed} from 'vue'
import {PRIORITIES as priorities} from '@/constants/priorities'
import {useAuthStore} from '@/stores/auth'
	
withDefaults(defineProps<{
	priority: number,
	showAll?: boolean,
	done?: boolean
}>(), {
	showAll: false,
	done: false,
})

const authStore = useAuthStore()

const minimumPriority = computed(() => {
	return authStore.settings.frontend_settings.minimum_priority || priorities.MEDIUM
})
</script>

<style lang="scss" scoped>
.priority-label {
	display: inline-flex;
	align-items: center;
	gap: .3rem;
	font-size: .75rem;
	font-weight: 550;
	line-height: 1;
	padding: .28rem .5rem;
	border-radius: 999px;
	white-space: nowrap;
	vertical-align: middle;
}

.high-priority {
	color: var(--danger-text);
	background: hsla(var(--danger-h), var(--danger-s), var(--danger-l), .1);
	inline-size: auto !important; // To override the width set in tasks
}

.not-so-high {
	color: hsl(var(--warning-h), 90%, 32%);
	background: hsla(var(--warning-h), var(--warning-s), var(--warning-l), .14);
}

.negligible {
	color: var(--grey-600);
	background: var(--grey-100);
}

.icon {
	inline-size: auto !important;
	block-size: auto;
	font-size: .7rem;
}
</style>
