/**
 * Every photo on the page: the Unsplash depth collection (https://unsplash.com/collections/fzBbFwm2U9I/depth;
 * credits in public/images/CREDITS.md).
 * Intrinsic sizes avoid layout shift.
 */
export interface Photo {
  src: string
  name: string
  alt: string
  size: readonly [number, number]
}

function photo(name: string, alt: string, width: number, height: number): Photo {
  return {
    src: `/images/${name}.jpg`,
    name: `${name}.jpg`,
    alt,
    size: [width, height],
  }
}

export const photos = {
  'tokyo-street': photo('tokyo-street', 'Cars on a Tokyo street between tall buildings', 1200, 800),
  'fuji-trains': photo('fuji-trains', 'Blue trains on tracks before Mount Fuji in Fujinomiya', 800, 1200),
  'temple-path': photo('temple-path', 'A path through a tunnel of red torii gates', 1200, 800),
  'dolomites-cabin': photo('dolomites-cabin', 'A wooden cabin in a golden meadow below the Dolomites', 960, 1200),
  'stockholm-metro': photo('stockholm-metro', 'Escalators in a rock tunnel at Rådhuset station, Stockholm', 1200, 800),
  'sheep': photo('sheep', 'A lamb and a sheep on a grassy hillside', 1200, 800),
  'boulders': photo('boulders', 'Grey boulders below a snow-capped mountain and pines', 800, 1200),
  'bench': photo('bench', 'A person on a wooden bench under a tree at golden hour', 1200, 800),
  'train-window': photo('train-window', 'A snowy railway seen through a train window', 800, 1200),
  'blossoms': photo('blossoms', 'Pale blossoms on a branch against a blue sky', 800, 1200),
  'lantern-alley': photo('lantern-alley', 'A narrow alley lit by hanging lanterns', 800, 1200),
  'umbrellas': photo('umbrellas', 'People with umbrellas crossing a street, in black and white', 899, 1200),
  'chrome-spheres': photo('chrome-spheres', 'A cluster of chrome spheres on black', 800, 1200),
  'fern': photo('fern', 'A fern frond in sunlight against a soft green background', 800, 1200),
  'living-room': photo('living-room', 'A calm living room with a stove and wooden beams', 1200, 800),
  'arch-window': photo('arch-window', 'The sea through an arched window in a dark room', 800, 1200),
  'red-tower': photo('red-tower', 'Looking up at a red stepped apartment tower', 901, 1200),
  'concrete-tower': photo('concrete-tower', 'A brutalist concrete tower against a blue sky', 800, 1200),
  'dune-walker': photo('dune-walker', 'A lone walker on a sand dune before hazy mountains', 800, 1200),
  'hilltop': photo('hilltop', 'A person on a hilltop above hazy valleys', 800, 1200),
  'fuji-street': photo('fuji-street', 'A town street leading towards Mount Fuji', 675, 1200),
  'bmx-jump': photo('bmx-jump', 'A BMX rider mid-air above a harbour crowd', 799, 1200),
  'chair-window': photo('chair-window', 'A chair in sunlight below a window', 800, 1200),
  'canyon': photo('canyon', 'A lone figure in a glowing red slot canyon', 800, 1200),
} satisfies Record<string, Photo>

/** The masonry gallery: every photo, ordered to mix portrait and landscape. */
export const gallery: Photo[] = [
  photos['temple-path'],
  photos['chrome-spheres'],
  photos['lantern-alley'],
  photos.canyon,
  photos.fern,
  photos.sheep,
  photos['living-room'],
  photos.blossoms,
  photos['arch-window'],
  photos['bmx-jump'],
  photos['stockholm-metro'],
  photos['red-tower'],
  photos['concrete-tower'],
  photos.umbrellas,
  photos['dune-walker'],
  photos['chair-window'],
  photos['tokyo-street'],
  photos.hilltop,
  photos['fuji-street'],
  photos['train-window'],
  photos.bench,
  photos['dolomites-cabin'],
  photos.boulders,
  photos['fuji-trains'],
]
