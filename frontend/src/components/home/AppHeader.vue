<template>
	<header
		:class="{ 'has-background': background, 'menu-active': menuActive }"
		:style="{'--sidebar-width': sidebarWidthStyle}"
		aria-label="main navigation"
		class="navbar d-print-none"
	>
		<MenuButton class="menu-button" />

		<RouterLink
			v-if="!menuActive"
			:to="{ name: 'home' }"
			class="logo-link"
			:aria-label="$t('navigation.home')"
		>
			<Logo
				width="112"
				height="36"
			/>
		</RouterLink>

		<div
			v-if="currentProject?.id"
			class="project-title-wrapper"
		>
			<span class="project-title">
				{{ currentProject.title === '' ? $t('misc.loading') : getProjectTitle(currentProject) }}
			</span>

			<BaseButton
				v-if="!isEditorContentEmpty(currentProject.description)"
				:to="{ name: 'project.info', params: { projectId: currentProject.id } }"
				class="project-title-button"
			>
				<span class="is-sr-only">{{ $t('project.description') }}</span>
				<Icon icon="circle-info" />
			</BaseButton>

			<ProjectSettingsDropdown
				v-if="canWriteCurrentProject && currentProject.id !== -1"
				class="project-title-dropdown"
				:project="currentProject"
			>
				<template #trigger="{ toggleOpen, open }">
					<BaseButton
						class="project-title-button"
						:aria-expanded="open"
						@click="toggleOpen"
					>
						<span class="is-sr-only">{{ $t('project.openSettingsMenu') }}</span>
						<Icon
							icon="ellipsis-h"
							class="icon"
						/>
					</BaseButton>
				</template>
			</ProjectSettingsDropdown>
		</div>

		<div
			v-else-if="pageTitle"
			class="project-title-wrapper"
		>
			<span class="project-title">{{ pageTitle }}</span>
		</div>

		<div class="navbar-spacer" />

		<button
			type="button"
			class="search-field"
			@click="baseStore.setQuickActionsActive(true)"
		>
			<Icon
				icon="search"
				class="search-field-icon"
			/>
			<span class="search-field-placeholder">{{ $t('navigation.searchPlaceholder') }}</span>
			<kbd class="search-field-kbd">{{ quickActionsShortcut }}</kbd>
		</button>

		<div class="navbar-end">
			<TimerBadge />
			<OpenQuickActions class="search-icon-mobile" />
			<Notifications />
			<span
				class="navbar-divider"
				aria-hidden="true"
			/>
			<Dropdown>
				<template #trigger="{ toggleOpen, open }">
					<BaseButton
						class="username-dropdown-trigger"
						variant="secondary"
						:shadow="false"
						:aria-expanded="open"
						@click="toggleOpen"
					>
						<UserAvatar
							:user="authStore.info"
							:size="34"
							class="avatar"
						/>
						<span class="username">{{ authStore.userDisplayName }}</span>
						<span
							class="mis-1 dropdown-icon icon is-small"
							:style="{
								transform: open ? 'rotate(180deg)' : 'rotate(0)',
							}"
						>
							<Icon icon="chevron-down" />
						</span>
					</BaseButton>
				</template>

				<DropdownItem :to="{ name: 'user.settings' }">
					{{ $t('user.settings.title') }}
				</DropdownItem>
				<DropdownItem
					v-if="adminPanelEnabled && authStore.info?.is_admin"
					:to="{ name: 'admin.overview' }"
				>
					{{ $t('admin.title') }}
				</DropdownItem>
				<DropdownItem
					v-for="(link, index) in legalLinks"
					:key="index"
					:href="link.url"
				>
					{{ link.text }}
				</DropdownItem>
				<DropdownItem @click="baseStore.setKeyboardShortcutsActive(true)">
					{{ $t('keyboardShortcuts.title') }}
				</DropdownItem>
				<DropdownItem :to="{ name: 'about' }">
					{{ $t('about.title') }}
				</DropdownItem>
				<DropdownItem @click="authStore.logout()">
					{{ $t('user.auth.logout') }}
				</DropdownItem>
			</Dropdown>
		</div>
	</header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

import { PERMISSIONS as Permissions } from '@/constants/permissions'
import { PRO_FEATURE } from '@/constants/proFeatures'

import ProjectSettingsDropdown from '@/components/project/ProjectSettingsDropdown.vue'
import Dropdown from '@/components/misc/Dropdown.vue'
import DropdownItem from '@/components/misc/DropdownItem.vue'
import Notifications from '@/components/notifications/Notifications.vue'
import TimerBadge from '@/components/time-tracking/TimerBadge.vue'
import Logo from '@/components/home/Logo.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import MenuButton from '@/components/home/MenuButton.vue'
import OpenQuickActions from '@/components/misc/OpenQuickActions.vue'
import UserAvatar from '@/components/misc/UserAvatar.vue'

import { getProjectTitle } from '@/helpers/getProjectTitle'
import { isEditorContentEmpty } from '@/helpers/editorContentEmpty'

import { useBaseStore } from '@/stores/base'
import { useConfigStore } from '@/stores/config'
import { useAuthStore } from '@/stores/auth'
import {useCurrentProject} from '@/composables/useCurrentProject'
import {useLegalLinks} from '@/composables/useLegalLinks'
import {useSidebarResize} from '@/composables/useSidebarResize'
import {isAppleDevice} from '@/helpers/isAppleDevice'

const {sidebarWidthStyle} = useSidebarResize()
const quickActionsShortcut = isAppleDevice() ? '⌘K' : 'Ctrl K'

const baseStore = useBaseStore()
const {currentProject} = useCurrentProject()
const background = computed(() => baseStore.background)
const canWriteCurrentProject = computed(() =>
	currentProject.value?.max_permission !== null &&
	currentProject.value?.max_permission !== undefined &&
	currentProject.value.max_permission > Permissions.READ,
)
const menuActive = computed(() => baseStore.menuActive)

// Standalone pages (no project) surface their route's title in the header.
const route = useRoute()
const { t } = useI18n()
const pageTitle = computed(() => {
	const title = route.meta.title as string | undefined
	return title ? t(title) : ''
})

const authStore = useAuthStore()

const configStore = useConfigStore()
const legalLinks = useLegalLinks()
const adminPanelEnabled = computed(() => configStore.isProFeatureEnabled(PRO_FEATURE.ADMIN_PANEL))
</script>

<style lang="scss" scoped>
.navbar {
	--navbar-button-min-width: 40px;
	--navbar-gap-width: .75rem;
	--navbar-icon-size: 1.05rem;

	position: fixed;
	inset-block-start: 0;
	inset-inline-start: 0;
	inset-inline-end: 0;
	z-index: 30;

	display: flex;
	align-items: center;
	gap: var(--navbar-gap-width);
	min-block-size: $navbar-height;
	padding-inline: .75rem;

	background: var(--white-translucent);
	backdrop-filter: saturate(180%) blur(12px);
	border-block-end: 1px solid var(--grey-200);
	transition: inset-inline-start $transition-duration;

	@media screen and (min-width: $tablet) {
		padding-inline: 1rem 1.5rem;

		&.menu-active {
			inset-inline-start: var(--sidebar-width);
		}
	}

	&.menu-active {
		@media screen and (max-width: $tablet) {
			z-index: 0;
		}
	}

	:deep() {
		.trigger-button {
			color: var(--grey-500);
			font-size: var(--navbar-icon-size);
			inline-size: 38px;
			block-size: 38px;
			display: inline-flex;
			align-items: center;
			justify-content: center;
			border-radius: $radius;
			transition: background-color $transition, color $transition;

			&:hover {
				background: var(--grey-100);
				color: var(--grey-900);
			}
		}
	}
}

.logo-link {
	display: none;

	@media screen and (min-width: $tablet) {
		display: flex;
		align-items: center;
	}
}

.menu-button {
	flex: 0 0 auto;
}

.project-title-wrapper {
	display: flex;
	align-items: center;
	gap: .125rem;
	min-inline-size: 0;
}

.project-title {
	font-size: 1rem;
	font-weight: 600;
	letter-spacing: -0.02em;
	color: var(--text-strong);
	text-overflow: ellipsis;
	overflow: hidden;
	white-space: nowrap;

	@media screen and (min-width: $tablet) {
		font-size: 1.0625rem;
	}
}

.project-title-dropdown {
	display: flex;
}

.project-title-button {
	min-inline-size: 32px;
	block-size: 32px;
	display: flex;
	place-items: center;
	justify-content: center;
	font-size: .95rem;
	border-radius: $radius;
	color: var(--grey-400);
	transition: background-color $transition, color $transition;

	&:hover {
		background: var(--grey-100);
		color: var(--grey-900);
	}
}

.navbar-spacer {
	flex: 1 1 auto;
}

.search-field {
	display: none;
	align-items: center;
	gap: .6rem;
	inline-size: min(340px, 32vw);
	block-size: 38px;
	padding-inline: .8rem .45rem;
	border: 1px solid var(--grey-200);
	border-radius: $radius;
	background: var(--grey-50);
	color: var(--grey-500);
	font: inherit;
	font-size: .875rem;
	cursor: text;
	transition: border-color $transition, background-color $transition;

	&:hover {
		border-color: var(--grey-300);
		background: var(--white);
	}

	@media screen and (min-width: $tablet) {
		display: flex;
	}
}

.search-field-icon {
	font-size: .85rem;
	color: var(--grey-400);
}

.search-field-placeholder {
	flex: 1;
	text-align: start;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.search-field-kbd {
	font-family: inherit;
	font-size: .7rem;
	font-weight: 500;
	color: var(--grey-500);
	background: var(--white);
	border: 1px solid var(--grey-200);
	border-radius: 5px;
	padding: .15rem .4rem;
}

.search-icon-mobile {
	@media screen and (min-width: $tablet) {
		display: none !important;
	}
}

.navbar-end {
	flex: 0 0 auto;
	display: flex;
	align-items: center;
	gap: .25rem;
}

.navbar-divider {
	inline-size: 1px;
	block-size: 24px;
	background: var(--grey-200);
	margin-inline: .5rem;

	@media screen and (max-width: $tablet) {
		display: none;
	}
}

.username-dropdown-trigger {
	padding: .25rem .5rem .25rem .25rem;
	display: inline-flex;
	align-items: center;
	font-size: .875rem;
	font-weight: 550;
	gap: .55rem;
	border-radius: 999px;
	background: transparent;
	box-shadow: none;

	&:hover {
		background: var(--grey-100);
	}

	:deep(.avatar) {
		margin-inline-end: 0;
	}

	[dir="rtl"] & {
		flex-direction: row-reverse;
	}
}

.username {
	color: var(--text-strong);

	@media screen and (max-width: $tablet) {
		display: none;
	}
}

.dropdown-icon {
	color: var(--grey-400);
	font-size: .7rem;
	transition: transform $transition;
}

.avatar {
	border-radius: 100%;
	vertical-align: middle;
	block-size: 34px;
	inline-size: 34px;
}
</style>
