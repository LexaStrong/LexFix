export const emergencies = [
  {
    id: 'emergency-plumbing',
    category: 'Emergency Plumbing',
    emoji: '🚰',
    color: '#3B82F6',
    items: [
      { id: 'burst-pipe', name: 'Burst Pipe', description: 'Water gushing from a broken pipe', urgency: 'critical' },
      { id: 'flooding', name: 'Flooding', description: 'Water flooding your home or property', urgency: 'critical' },
      { id: 'blocked-toilet', name: 'Blocked Toilet', description: 'Toilet overflowing or completely blocked', urgency: 'high' },
      { id: 'major-leak', name: 'Major Leak', description: 'Significant water leak from ceiling or wall', urgency: 'high' },
    ],
  },
  {
    id: 'emergency-electrical',
    category: 'Emergency Electrical',
    emoji: '⚡',
    color: '#F59E0B',
    items: [
      { id: 'power-failure', name: 'Power Failure', description: 'Complete power loss in your property', urgency: 'high' },
      { id: 'sparking-socket', name: 'Sparking Socket', description: 'Socket producing sparks or smoke', urgency: 'critical' },
      { id: 'burning-smell', name: 'Burning Smell', description: 'Burning or electrical smell from wiring', urgency: 'critical' },
      { id: 'tripped-breaker', name: 'Tripped Breaker', description: 'Circuit breaker keeps tripping', urgency: 'high' },
    ],
  },
  {
    id: 'emergency-ac',
    category: 'Emergency AC',
    emoji: '❄️',
    color: '#06B6D4',
    items: [
      { id: 'ac-stopped', name: 'AC Stopped Working', description: 'AC unit completely non-functional', urgency: 'medium' },
      { id: 'ac-water-leak', name: 'Water Leaking from AC', description: 'AC dripping water inside your room', urgency: 'high' },
      { id: 'ac-electrical', name: 'AC Electrical Fault', description: 'AC causing breaker to trip or sparking', urgency: 'critical' },
    ],
  },
];
