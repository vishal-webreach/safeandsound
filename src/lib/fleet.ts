/**
 * Groups the free-text amenity labels in src/content/fleet/*.md into a few features,
 * so the Fleet page can compare vehicles and count who has what. Add a group here if
 * a new kind of amenity appears.
 */
import type { CollectionEntry } from 'astro:content';
import type { IconName } from '../components/ui/Icon.astro';

export interface AmenityGroup {
  key: string;
  label: string;
  icon: IconName;
  text: string;
  match: RegExp;
}

export const amenityGroups: AmenityGroup[] = [
  { key: 'climate', label: 'A/C & Heat', icon: 'snow', text: 'Climate control keeps every ride comfortable, in any season.', match: /a\/c|heat/i },
  { key: 'seating', label: 'Comfort Seating', icon: 'seat', text: 'Leather, reclining or comfort seating, depending on the vehicle.', match: /seat/i },
  { key: 'luggage', label: 'Luggage Space', icon: 'luggage', text: 'Dedicated luggage space, luggage bays or under-floor storage.', match: /luggage|storage/i },
  { key: 'charging', label: 'Device Charging', icon: 'plug', text: 'USB ports, power outlets or phone charging to stay powered up.', match: /usb|power|charging/i },
  { key: 'wifi', label: 'Wi-Fi', icon: 'wifi', text: 'Stay connected and productive on the road.', match: /wi-?fi/i },
  { key: 'entertainment', label: 'Entertainment', icon: 'tv', text: 'Onboard entertainment for longer journeys.', match: /entertainment/i },
  { key: 'audio', label: 'Premium Audio', icon: 'music', text: 'A premium sound system for music or announcements.', match: /audio/i },
  { key: 'restroom', label: 'Onboard Restroom', icon: 'restroom', text: 'Restrooms on our larger coaches, so long trips need fewer stops.', match: /restroom/i },
];

export const hasAmenity = (vehicle: CollectionEntry<'fleet'>, key: string) => {
  const group = amenityGroups.find((g) => g.key === key);
  return !!group && vehicle.data.amenities.some((a) => group.match.test(a));
};

/** Icon for one free-text amenity label, e.g. "Reclining Seats" → seat. */
export const amenityIcon = (label: string): IconName => amenityGroups.find((g) => g.match.test(label))?.icon ?? 'check';

/** Vehicles closest in size to `vehicle` (by seats), returned in fleet order. */
export const nearestVehicles = (vehicle: CollectionEntry<'fleet'>, fleet: CollectionEntry<'fleet'>[], count = 3) =>
  fleet
    .filter((v) => v.id !== vehicle.id)
    .sort((a, b) => Math.abs(a.data.passengers - vehicle.data.passengers) - Math.abs(b.data.passengers - vehicle.data.passengers))
    .slice(0, count)
    .sort((a, b) => a.data.order - b.data.order);
