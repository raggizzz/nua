<template>
	<div
		v-if="isDone"
		class="is-done"
		:class="{ 'is-done--small': variant === 'small' }"
	>
		{{ $t('task.attributes.done') }}
	</div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
	isDone?: boolean
	variant?: 'default' | 'small'
}>(), {
	isDone: false,
	variant: 'default',
})
</script>


<style lang="scss" scoped>
.is-done {
  // Nua signature: lime pill with ink text (passes contrast in both themes)
  background: var(--accent);
  color: var(--on-accent);
  padding: .45rem .7rem;
  font-weight: 600;
  font-size: .8125rem;
  line-height: 1;
  border-radius: 999px;
  text-align: center;
}

.is-done--small {
	padding: .25rem .5rem;
	font-size: .75rem;
}
</style>
