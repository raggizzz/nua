<template>
	<aside
		:class="{'is-active': baseStore.menuActive, 'is-resizing': isResizing}"
		class="menu-container"
		:style="{'--sidebar-width': sidebarWidthStyle}"
	>
		<nav
			class="menu top-menu"
			:aria-label="$t('navigation.main')"
		>
			<RouterLink
				:to="{name: 'home'}"
				class="logo"
				:aria-label="$t('navigation.home')"
			>
				<Logo
					width="112"
					height="36"
				/>
			</RouterLink>
			<menu class="menu-list other-menu-items">
				<li>
					<RouterLink
						v-shortcut="SHORTCUTS.navigation.overview"
						:to="{ name: 'home'}"
					>
						<span class="menu-item-icon icon">
							<Icon icon="calendar" />
						</span>
						{{ $t('navigation.overview') }}
					</RouterLink>
				</li>
				<li>
					<RouterLink
						v-shortcut="SHORTCUTS.navigation.upcoming"
						:to="{ name: 'tasks.range'}"
					>
						<span class="menu-item-icon icon">
							<Icon :icon="['far', 'calendar-alt']" />
						</span>
						{{ $t('navigation.upcoming') }}
					</RouterLink>
				</li>
				<li>
					<RouterLink
						v-shortcut="SHORTCUTS.navigation.projects"
						:to="{ name: 'projects.index'}"
					>
						<span class="menu-item-icon icon">
							<Icon icon="layer-group" />
						</span>
						{{ $t('project.projects') }}
					</RouterLink>
				</li>
				<li>
					<RouterLink
						v-shortcut="SHORTCUTS.navigation.labels"
						:to="{ name: 'labels.index'}"
					>
						<span class="menu-item-icon icon">
							<Icon icon="tags" />
						</span>
						{{ $t('label.title') }}
					</RouterLink>
				</li>
				<li>
					<RouterLink
						v-shortcut="SHORTCUTS.navigation.teams"
						:to="{ name: 'teams.index'}"
					>
						<span class="menu-item-icon icon">
							<Icon icon="users" />
						</span>
						{{ $t('team.title') }}
					</RouterLink>
				</li>
				<li v-if="timeTrackingEnabled">
					<RouterLink :to="{ name: 'time-tracking'}">
						<span class="menu-item-icon icon">
							<Icon :icon="['far', 'clock']" />
						</span>
						{{ $t('timeTracking.title') }}
					</RouterLink>
				</li>
				<li>
					<RouterLink
						:to="{ name: 'trash'}"
						:class="{'router-link-exact-active': $route.name === 'trash.tasks' || $route.name === 'trash.projects'}"
					>
						<span class="menu-item-icon icon">
							<Icon icon="trash-alt" />
						</span>
						{{ $t('trash.title') }}
					</RouterLink>
				</li>
			</menu>
		</nav>

		<Loading
			v-if="projectList.isLoading"
			variant="small"
		/>
		<template v-else>
			<nav
				v-if="favoriteProjects.length"
				class="menu"
				:aria-label="$t('project.pseudo.favorites.title')"
			>
				<p class="menu-label">
					{{ $t('project.pseudo.favorites.title') }}
				</p>
				<ProjectsNavigation
					:model-value="favoriteProjects"
					:can-edit-order="false"
					:can-collapse="false"
				/>
			</nav>
			
			<nav
				v-if="savedFilterProjects.length"
				class="menu"
				:aria-label="$t('navigation.savedFilters')"
			>
				<p class="menu-label">
					{{ $t('navigation.savedFilters') }}
				</p>
				<ProjectsNavigation
					:model-value="savedFilterProjects"
					:can-edit-order="false"
					:can-collapse="false"
				/>
			</nav>

			<nav
				class="menu"
				:aria-label="$t('project.projects')"
			>
				<p class="menu-label">
					{{ $t('project.projects') }}
				</p>
				<ProjectsNavigation
					:model-value="projects"
					:can-edit-order="true"
					:can-collapse="true"
				/>
			</nav>
		</template>

		<nav
			class="menu bottom-menu"
			:aria-label="$t('navigation.settings')"
		>
			<menu class="menu-list other-menu-items">
				<li>
					<RouterLink :to="{ name: 'user.settings'}">
						<span class="menu-item-icon icon">
							<Icon icon="cog" />
						</span>
						{{ $t('navigation.settings') }}
					</RouterLink>
				</li>
				<li>
					<a
						href="#"
						@click.prevent="baseStore.setKeyboardShortcutsActive(true)"
					>
						<span class="menu-item-icon icon">
							<Icon :icon="['far', 'circle-question']" />
						</span>
						{{ $t('navigation.help') }}
					</a>
				</li>
			</menu>
		</nav>

		<div
			v-if="!isMobile"
			class="resize-handle"
			@mousedown="startResize"
			@touchstart="startResize"
		/>
	</aside>
</template>

<script setup lang="ts">
import {computed} from 'vue'

import {SHORTCUTS} from '@/constants/shortcuts'
import Logo from '@/components/home/Logo.vue'
import Loading from '@/components/misc/Loading.vue'

import {useBaseStore} from '@/stores/base'
import {useProjects} from '@/composables/useProjects'
import {useConfigStore} from '@/stores/config'
import {PRO_FEATURE} from '@/constants/proFeatures'
import ProjectsNavigation from '@/components/home/ProjectsNavigation.vue'
import {useSidebarResize} from '@/composables/useSidebarResize'

const baseStore = useBaseStore()
const projectList = useProjects()
const configStore = useConfigStore()

const timeTrackingEnabled = computed(() => configStore.isProFeatureEnabled(PRO_FEATURE.TIME_TRACKING))

const {sidebarWidthStyle, isResizing, startResize, isMobile} = useSidebarResize()

const projects = computed(() => projectList.notArchivedRootProjects)
const favoriteProjects = computed(() => projectList.favoriteProjects)
const savedFilterProjects = computed(() => projectList.savedFilterProjects)
</script>

<style lang="scss" scoped>
.logo {
	display: flex;
	align-items: center;
	block-size: $navbar-height;
	flex: 0 0 auto;
	padding-inline: 1.25rem;
	margin-block-end: .75rem;
}

.menu-container {
	--sidebar-width: #{$navbar-width};

	display: flex;
	flex-direction: column;
	background: var(--white);
	border-inline-end: 1px solid var(--grey-200);
	color: $vikunja-nav-color;
	padding: 0 0 1rem;
	transition: transform $transition-duration ease-in;
	position: fixed;
	inset-block-start: 0;
	inset-block-end: 0;
	inset-inline-start: 0;
	z-index: 31;
	transform: translateX(-100%);
	inline-size: var(--sidebar-width);
	overflow-y: auto;

	[dir="rtl"] & {
		transform: translateX(100%);
	}

	@media screen and (max-width: $tablet) {
		inline-size: min(80vw, 300px);
		z-index: 32;
		box-shadow: var(--shadow-lg);
	}

	&.is-active {
		transform: translateX(0);
		transition: transform $transition-duration ease-out;
	}

	&.is-resizing {
		transition: none;
	}
}

.resize-handle {
	position: absolute;
	inset-block-start: 0;
	inset-block-end: 0;
	inset-inline-end: 0;
	inline-size: 4px;
	cursor: ew-resize;
	background: transparent;
	transition: background-color $transition-duration ease;
	touch-action: none;

	&:hover,
	&:active {
		background-color: var(--grey-300);
	}
}

.menu {
	padding-inline: .75rem;
}

.menu-label {
	font-size: .6875rem;
	font-weight: 600;
	letter-spacing: .06em;
	text-transform: uppercase;
	color: var(--grey-400);
	padding-inline: .75rem;
	margin-block: 1.25rem .35rem;
}

.top-menu .menu-list,
.bottom-menu .menu-list {
	li {
		font-weight: 500;
		block-size: auto;
		margin-block-end: 2px;

		&:hover {
			background: transparent;
		}
	}

	li > a {
		display: flex;
		align-items: center;
		gap: .1rem;
		inline-size: 100%;
		padding: .55rem .75rem;
		border-radius: $radius;
		color: var(--grey-600);
		transition: background-color $transition, color $transition;

		.icon {
			inline-size: 1.25rem;
			margin-inline-end: .5rem;
			padding: 0;
			color: var(--grey-400);
			transition: color $transition;
		}

		&:hover {
			background: var(--grey-100);
			color: var(--grey-900);

			.icon {
				color: var(--grey-700);
			}
		}

		&.router-link-exact-active {
			background: var(--grey-100);
			color: var(--grey-900);
			font-weight: 600;

			.icon {
				color: var(--grey-900);
			}
		}
	}
}

.bottom-menu {
	margin-block-start: auto;
	padding-block-start: .75rem;
	border-block-start: 1px solid var(--grey-200);
	margin-inline: .75rem;
	padding-inline: 0;
}
</style>
