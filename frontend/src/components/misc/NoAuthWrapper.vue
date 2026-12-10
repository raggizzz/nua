<template>
	<div class="no-auth-wrapper">
		<section
			class="brand-panel"
			:class="{ 'has-message': motd !== '' }"
		>
			<Logo
				class="brand-logo"
				width="112"
				height="36"
			/>
			<div class="brand-copy">
				<Message v-if="motd !== ''">
					{{ motd }}
				</Message>
				<h2 class="brand-title">
					{{ $t('nua.tagline') }}
				</h2>
				<p class="brand-subtitle">
					{{ $t('nua.taglineSub') }}
				</p>
			</div>
			<div
				class="brand-stack"
				aria-hidden="true"
			>
				<div class="stack-card is-done">
					<span class="stack-check" />
					<span class="stack-line w-60" />
					<span class="stack-pill is-accent" />
				</div>
				<div class="stack-card">
					<span class="stack-check" />
					<span class="stack-line w-75" />
					<span class="stack-pill" />
				</div>
				<div class="stack-card">
					<span class="stack-check" />
					<span class="stack-line w-45" />
					<span class="stack-avatars"><i /><i /><i /></span>
				</div>
			</div>
		</section>
		<main
			id="main-content"
			tabindex="-1"
			class="content"
		>
			<Logo
				class="content-logo"
				width="112"
				height="36"
			/>
			<div class="form-area">
				<h1
					v-if="title"
					class="title"
				>
					{{ title }}
				</h1>
				<p class="welcome">
					{{ $t('misc.welcomeBack') }}
				</p>
				<ApiConfig v-if="shouldShowApiConfig" />
				<Message
					v-if="motd !== ''"
					class="is-hidden-tablet mbe-4"
				>
					{{ motd }}
				</Message>
				<slot />
			</div>
			<Legal />
		</main>
	</div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

import Logo from '@/components/home/Logo.vue'
import Message from '@/components/misc/Message.vue'
import Legal from '@/components/misc/Legal.vue'
import ApiConfig from '@/components/misc/ApiConfig.vue'

import { useTitle } from '@/composables/useTitle'
import { useConfigStore } from '@/stores/config'
import { isDesktopApp } from '@/helpers/desktopAuth'

const props = withDefaults(
	defineProps<{
		showApiConfig?: boolean;
	}>(),
	{
		showApiConfig: false,
	},
)

const isDesktop = isDesktopApp()
const hasStoredApiUrl = isDesktop && localStorage.getItem('API_URL') !== null
const shouldShowApiConfig = computed(() => props.showApiConfig && (!isDesktop || hasStoredApiUrl))

const configStore = useConfigStore()
const motd = computed(() => configStore.motd)

const route = useRoute()
const { t } = useI18n({ useScope: 'global' })
const title = computed(() =>
	route.meta?.title ? t(route.meta.title as string) : '',
)
useTitle(() => title.value)
</script>

<style lang="scss" scoped>
.no-auth-wrapper {
	min-block-size: 100vh;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	background: var(--white);

	@media screen and (min-width: $desktop) {
		grid-template-columns: minmax(420px, 46%) minmax(0, 1fr);
	}
}

.brand-panel {
	--logo-text-color: #fafafa;
	--logo-mark-fg: #18181b;
	--logo-mark-ring: #18181b;

	display: none;
	position: relative;
	overflow: hidden;
	flex-direction: column;
	justify-content: space-between;
	gap: 2rem;
	padding: 2.5rem 3rem;
	margin: .75rem;
	border-radius: 20px;
	background: #18181b;
	color: #fafafa;

	// soft grid texture
	&::before {
		content: "";
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(to right, hsla(0, 0%, 100%, .045) 1px, transparent 1px),
			linear-gradient(to bottom, hsla(0, 0%, 100%, .045) 1px, transparent 1px);
		background-size: 48px 48px;
		mask-image: radial-gradient(ellipse at 30% 20%, #000 20%, transparent 75%);
		pointer-events: none;
	}

	// lime glow
	&::after {
		content: "";
		position: absolute;
		inline-size: 420px;
		block-size: 420px;
		inset-inline-end: -140px;
		inset-block-end: -160px;
		border-radius: 50%;
		background: radial-gradient(circle, hsla(76, 86%, 63%, .28), transparent 65%);
		pointer-events: none;
	}

	> * {
		position: relative;
		z-index: 1;
	}

	@media screen and (min-width: $desktop) {
		display: flex;
	}
}

.brand-logo {
	color: #fafafa;
}

.brand-title {
	color: #fafafa;
	font-size: clamp(2.5rem, 4.2vw, 3.75rem);
	line-height: 1.02;
	letter-spacing: -0.045em;
	font-weight: 650 !important;
	margin-block-end: 1rem;
}

.brand-subtitle {
	color: hsl(240, 5%, 70%);
	font-size: 1.05rem;
	line-height: 1.55;
	max-inline-size: 26rem;
}

.brand-stack {
	display: flex;
	flex-direction: column;
	gap: .6rem;
	max-inline-size: 380px;
}

.stack-card {
	display: flex;
	align-items: center;
	gap: .8rem;
	padding: .85rem 1rem;
	border-radius: 12px;
	background: hsla(0, 0%, 100%, .06);
	border: 1px solid hsla(0, 0%, 100%, .08);
	backdrop-filter: blur(6px);

	&:nth-child(2) { margin-inline-start: 1.5rem; }
	&:nth-child(3) { margin-inline-start: .75rem; }
}

.stack-check {
	inline-size: 18px;
	block-size: 18px;
	border-radius: 50%;
	border: 1.5px solid hsla(0, 0%, 100%, .35);
	flex: 0 0 auto;

	.is-done & {
		border-color: #c6f24e;
		background: #c6f24e radial-gradient(circle, #18181b 0 3px, transparent 3.5px);
	}
}

.stack-line {
	block-size: 8px;
	border-radius: 4px;
	background: hsla(0, 0%, 100%, .22);

	&.w-45 { inline-size: 45%; }
	&.w-60 { inline-size: 60%; }
	&.w-75 { inline-size: 75%; }
}

.stack-pill {
	margin-inline-start: auto;
	inline-size: 54px;
	block-size: 18px;
	border-radius: 999px;
	background: hsla(0, 0%, 100%, .14);

	&.is-accent { background: #c6f24e; }
}

.stack-avatars {
	margin-inline-start: auto;
	display: flex;

	i {
		inline-size: 20px;
		block-size: 20px;
		border-radius: 50%;
		border: 2px solid #26262a;
		background: hsl(240, 4%, 46%);
		margin-inline-start: -6px;

		&:nth-child(2) { background: hsl(240, 4%, 64%); }
		&:nth-child(3) { background: #c6f24e; }
	}
}

.content {
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	gap: 2rem;
	padding: 2rem 1.5rem 1.5rem;
	min-block-size: 100vh;

	@media screen and (min-width: $tablet) {
		padding: 2.5rem 3rem 2rem;
	}
}

.content-logo {
	@media screen and (min-width: $desktop) {
		visibility: hidden;
	}
}

.form-area {
	inline-size: 100%;
	max-inline-size: 380px;
	margin-inline: auto;
}

.title {
	font-size: 1.875rem;
	letter-spacing: -0.035em;
	margin-block-end: .35rem !important;
}

.welcome {
	color: var(--text-muted);
	margin-block-end: 2rem;
}
</style>
