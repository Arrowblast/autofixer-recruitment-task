export const specificationLabelsByCategory = {
  Brakes: ['Position', 'Type', 'Material', 'Thickness', 'Wear limit', 'Mounting'],
  Filters: ['Type', 'Height', 'Width', 'Depth', 'Media'],
  Ignition: ['Type', 'Thread', 'Length', 'Interface', 'Operating detail'],
  Electrical: ['Voltage', 'Rating', 'Technology', 'Mounting', 'Connections'],
  Cooling: ['Material', 'Type', 'Primary size', 'Secondary size', 'Included'],
  Suspension: ['Position', 'Type', 'Construction', 'Mounting', 'Supply'],
  'Wheel bearings': ['Position', 'Generation', 'Inner diameter', 'Outer diameter', 'Encoder'],
  Drivetrain: ['Type', 'Primary size', 'Secondary size', 'Contents', 'Service note'],
  'Fuel system': ['Pressure', 'Flow', 'Voltage', 'Location', 'Included'],
  Exhaust: ['Type', 'Wires', 'Thread', 'Heating', 'Connector'],
  Wipers: ['Driver length', 'Passenger length', 'Type', 'Adapter', 'Pieces'],
} as const;

export type PartCategory = keyof typeof specificationLabelsByCategory;

export const partCategories = Object.keys(specificationLabelsByCategory) as PartCategory[];

export const COMPARE_ALL = 'compare-all';
