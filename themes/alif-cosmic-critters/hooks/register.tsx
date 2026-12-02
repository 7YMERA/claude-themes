import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { buildScene } from './scene.js'

// Deep space with goofy pixel critters, held at night (dark) whatever mode the app is in: inky violet panels,
// starlight text and an accretion-disk orange accent. The light palette below is only a fallback and is never shown.
const { theme, problems } = makeColors({
  label: 'alif-cosmic-critters',
  roles: { accent: '#c15f3c', danger: '#b3392f', success: '#4e7d3a', warning: '#a86f14', pro: '#7a5aa6' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6ece2',
        'surface-1': '#f9f1e8',
        'surface-2': '#fdf8f2',
        'text-primary': '#2b211c',
        'text-secondary': '#55463d',
        'text-muted': '#6b5b50',
      },
    },
  },
  dark: {
    roles: { accent: '#ff9a6a', danger: '#ff8f7f', success: '#8fe0b4', warning: '#f2c46b', pro: '#c3a8f0' },
    gray: {
      anchors: {
        'surface-0': '#0c0a1e',
        'surface-1': '#120f28',
        'surface-2': '#181431',
        'surface-3': '#1e1939',
        'text-primary': '#f3eefb',
        'text-secondary': '#d2c9e4',
        'text-muted': '#aaa0c2',
      },
    },
  },
})

const SCENE = buildScene()

// glass with no tint takes each mode's own panel colour, so one veil works by day and by night
const LOOK: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark', backdrop: { scene: 'cosmic-critters', glass: { blur: 10, opacity: 0.55 } } }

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

    if (e.props.scene !== 'cosmic-critters') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Deep space full of goofy pixel critters: a black hole slurping one, a tiny solar system, a rocket and a spacewalker, a UFO beaming a critter up, helmeted critters on a moon and a critter typing on an asteroid" isInteractive />
  })
}
