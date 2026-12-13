// EDIT ME: replace these with your real client projects.
// category must be one of: 'Websites', 'Web apps', 'E-commerce'
export const projects = [
  { id: 1, title: 'Fresh Basket', client: 'Local grocery store', category: 'E-commerce',
    summary: 'Online ordering with cart, UPI payments and delivery slots.',
    result: 'Orders up 3x in two months', tech: ['React', 'Node', 'MongoDB'], color: '#2a9d8f' },
  { id: 2, title: 'FitTrack', client: 'Gym chain', category: 'Web apps',
    summary: 'Member dashboard for bookings, plans and progress charts.',
    result: '1,200 active members', tech: ['React', 'Express', 'MongoDB'], color: '#e76f51' },
  { id: 3, title: 'Kapoor & Co.', client: 'Law firm', category: 'Websites',
    summary: 'Clean, fast company website with enquiry form.',
    result: 'Page loads in under 1 second', tech: ['React', 'Node'], color: '#264653' },
  { id: 4, title: 'Spice Route', client: 'Restaurant', category: 'Websites',
    summary: 'Menu, table booking and photo gallery.',
    result: '40% more table bookings', tech: ['React', 'Express'], color: '#e9c46a' },
  { id: 5, title: 'ClassNest', client: 'Coaching institute', category: 'Web apps',
    summary: 'Student login, test series and result tracking.',
    result: '800+ students onboarded', tech: ['React', 'Node', 'MongoDB'], color: '#6d597a' },
  { id: 6, title: 'Craft Corner', client: 'Handmade shop', category: 'E-commerce',
    summary: 'Product catalogue, secure checkout and admin panel.',
    result: 'First 100 orders in 6 weeks', tech: ['React', 'Express', 'MongoDB'], color: '#b56576' },
];

export const stats = [
  { value: projects.length + '+', label: 'projects delivered' },
  { value: '100%', label: 'client-owned code' },
  { value: '2 wks', label: 'typical first version' },
];
