import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { buildScene } from './scene.js'

// Deep space: indigo surfaces with violet ink and starlight text, a nebula, the Milky Way, a turning galaxy,
// a ringed planet and a few calm space critters. Dark only.
const { theme, problems } = makeColors({
  label: 'alif-cosmic',
  only: 'dark',
  roles: { accent: '#a796ff', danger: '#ff7d9c', success: '#6fe3b5', warning: '#ffcf6b', pro: '#7fd4ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b0a1f',
        'surface-1': '#100e29',
        'surface-2': '#151233',
        'surface-3': '#1a163b',
        'text-primary': '#efebff',
        'text-secondary': '#c8c1ec',
        'text-muted': '#a69fd2',
      },
    },
  },
})

const SCENE = buildScene()

const LOOK: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark', backdrop: { scene: 'cosmic', glass: { blur: 10, tint: '#0d0b26', opacity: 0.6 } } }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // While you build: the line that would stop Desktop painting this look.
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    if (e.props.scene !== 'cosmic') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Deep space with a nebula, the Milky Way, a spiral galaxy, a ringed planet and little pixel critters: one clinging to a rock beside a black hole, one at a laptop on a moon, one frozen in ice, a rocket pilot and an astronaut" isInteractive />
  })
}
