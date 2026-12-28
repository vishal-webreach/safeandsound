/**
 * Groups locations into regions for the Locations pages. A location whose `region`
 * (state) is listed in `southernStates` is a "Southern Getaway"; the rest are Northeast.
 */
import type { CollectionEntry } from 'astro:content';

const southernStates = ['South Carolina', 'Georgia', 'Louisiana', 'Florida', 'Tennessee', 'North Carolina', 'Virginia'];

export type Area = 'northeast' | 'south';

export const areaOf = (location: CollectionEntry<'destinations'>): Area =>
  southernStates.includes(location.data.region) ? 'south' : 'northeast';

/** Up to `count` other locations, same area first, each group in display order. */
export const relatedLocations = (
  location: CollectionEntry<'destinations'>,
  all: CollectionEntry<'destinations'>[],
  count = 3,
) => {
  const others = all.filter((l) => l.id !== location.id);
  const area = areaOf(location);
  return [...others.filter((l) => areaOf(l) === area), ...others.filter((l) => areaOf(l) !== area)].slice(0, count);
};
