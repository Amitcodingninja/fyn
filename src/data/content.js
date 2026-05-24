import piaggioLogo from '../assets/piaggio.png';
import ecofyLogo from '../assets/ecofy.png';
import altmobilityLogo from '../assets/altmobility.png';
import sunMobilityLogo from '../assets/sunMobility.png';

export const metrics = [
  { value: '1,500+', label: 'EVs on Road', icon: '⚡' },
  { value: '5,000+', label: 'Drivers Onboarded', icon: '👤' },
  { value: '10M+', label: 'Orders Delivered', icon: '📦' },
  { value: '20M+', label: 'Green Kms Run', icon: '🌿' },
  { value: '51K', label: 'Trees Equivalent', icon: '🌳' },
  { value: '3', label: 'Cities Active', icon: '🏙️' },
  { value: '2X', label: 'YoY Growth', icon: '📈' },
  { value: '125', label: 'Employees', icon: '🏢' },
];

export const investors = [
  { name: 'TVS Mobility Family', abbr: 'TVS', domain: 'tvsmotor.com' },
  { name: 'Upaya Social Ventures', abbr: 'USV', domain: 'upayasocialventures.com' },
  { name: 'Sattva', abbr: 'SAT', domain: 'sattva.co.in' },
  { name: 'Vijay Kedia', abbr: 'VK', domain: null },
  { name: 'Sincere Syndication', abbr: 'SS', domain: null },
  { name: 'Bluehill Capital', abbr: 'BC', domain: null },
  { name: 'Keiretsu Forum', abbr: 'KF', domain: null },
  { name: 'Eagle10 Ventures', abbr: 'E10', domain: null },
  { name: 'Inflection Point Ventures', abbr: 'IPV', domain: null },
  { name: 'GAIL', abbr: 'GAIL', domain: null },
];

export const oemPartners = [
  { name: 'TVS',       domain: 'tvsmotor.com' },
  { name: 'Mahindra',  domain: 'mahindra.com' },
  { name: 'Eicher',    domain: 'eichertrucks.com' },
  { name: 'Montra',    domain: 'montraelectric.com' },
  { name: 'Euler',     domain: null, logoUrl: 'https://static.cdnlogo.com/logos/e/54/euler-motors_800.png' },
  { name: 'Atul',      domain: 'atulauto.co.in' },
  { name: 'Piaggio',   domain: null, logoUrl: piaggioLogo },
  { name: 'OSM',       domain: 'omegaseiki.com' },
  { name: 'Altigreen', domain: 'altigreen.com' },
];

export const financingPartners = [
  { name: 'Chola',            domain: 'cholafin.com' },
  { name: 'Sundaram Finance', domain: 'sundaramfinance.in' },
  { name: 'Ecofy',            domain: null, logoUrl: ecofyLogo },
  { name: 'Altmobility',      domain: null, logoUrl: altmobilityLogo },
];

export const chargingPartners = [
  { name: 'Exponent Energy', domain: 'exponentenergy.com' },
  { name: 'Honda e-Swap',    domain: 'honda.com' },
  { name: 'Sunmobility',     domain: null, logoUrl: sunMobilityLogo },
];

export const enterpriseClients = {
  logistics: [
    { name: 'Porter',     domain: 'porter.in' },
    { name: 'DHL',        domain: 'dhl.com' },
    { name: 'Delhivery', domain: 'delhivery.com' },
    { name: 'Coca-Cola',  domain: 'coca-cola.com' },
    { name: 'Amazon',     domain: 'amazon.in' },
    { name: 'BigBasket',  domain: null, logoUrl: 'https://www.bbassets.com/static/staticContent/bb_logo.png' },
    { name: 'Flipkart',   domain: 'flipkart.com' },
  ],
  mobility: [
    { name: 'Rapido',      domain: 'rapido.bike' },
    { name: 'NammaYatri',  domain: 'nammayatri.in' },
    { name: 'Uber',        domain: 'uber.com' },
  ],
};

export const team = [
  { name: 'Visakh Sasikumar', role: 'Co-founder & CEO', initials: 'VS' },
  { name: 'Niroop Janardhanan', role: 'Co-founder & CBO', initials: 'NJ' },
  { name: 'Manu Iyer', role: 'Co-founder & CSO', initials: 'MI' },
  { name: 'Swagata Borthakur', role: "Sr. Manager, Founder's Office", initials: 'SB' },
  { name: 'Deeksha Joshi', role: 'Product Manager', initials: 'DJ' },
  { name: 'Abhishek Sharma', role: 'Head of Tech', initials: 'AS' },
  { name: 'Anant R', role: 'Head of Fleet', initials: 'AR' },
  { name: 'Aishwarya Rao', role: 'HR Manager', initials: 'AR' },
  { name: 'Anguraj Pandyan', role: 'Program Manager', initials: 'AP' },
  { name: 'Karthick B', role: 'Asst. Manager, Data Intelligence', initials: 'KB' },
  { name: 'Sunil Kumar K', role: 'Key Accounts Manager', initials: 'SK' },
  { name: 'Faraz Hakim Shaikh', role: 'Operations Regional Manager', initials: 'FH' },
  { name: 'Manoj Kumar', role: 'Supply Channel Head', initials: 'MK' },
  { name: 'Naveen Kumar Verma', role: 'Institutional Supply Channel Head', initials: 'NV' },
];

export const mediaItems = [
  { publication: 'Economic Times', headline: 'Fyn Mobility expands EV fleet operations to 3 major cities', type: 'article' },
  { publication: 'YourStory', headline: 'How Fyn Mobility is building India\'s largest EV supply ecosystem', type: 'article' },
  { publication: 'Inc42', headline: 'Fyn Mobility raises funding from TVS Mobility and GAIL', type: 'article' },
  { publication: 'Business Standard', headline: 'EV logistics startup Fyn Mobility clocks 2X growth in FY24', type: 'article' },
  { publication: 'Outlook Business', headline: 'Fyn\'s INFYNITY platform empowers 5000+ gig drivers', type: 'article' },
  { publication: 'The Hindu', headline: 'Fyn Mobility partners with Amazon and Flipkart for green last-mile delivery', type: 'article' },
];

export const openRoles = [
  { title: 'Senior React Developer', department: 'Engineering', location: 'Bangalore', type: 'Full-time' },
  { title: 'Backend Engineer (Node.js)', department: 'Engineering', location: 'Bangalore / Remote', type: 'Full-time' },
  { title: 'Data Engineer', department: 'Engineering', location: 'Bangalore', type: 'Full-time' },
  { title: 'Fleet Operations Manager', department: 'Operations', location: 'Mumbai', type: 'Full-time' },
  { title: 'City Operations Lead', department: 'Operations', location: 'Hyderabad', type: 'Full-time' },
  { title: 'Product Manager — EV Platform', department: 'Product', location: 'Bangalore', type: 'Full-time' },
  { title: 'Enterprise Sales Manager', department: 'Business', location: 'Delhi', type: 'Full-time' },
  { title: 'BD Manager — Partnerships', department: 'Business', location: 'Bangalore', type: 'Full-time' },
];

export const coreValues = [
  { title: 'Driver First', desc: 'Every decision starts with what\'s best for our driver community.', icon: '🤝' },
  { title: 'Move Fast', desc: 'We operate with startup urgency at enterprise scale.', icon: '⚡' },
  { title: 'Mission Driven', desc: 'Sustainability and social impact are baked into our DNA.', icon: '🎯' },
  { title: 'Ownership', desc: 'Every team member is empowered to own outcomes end-to-end.', icon: '🔑' },
  { title: 'No-BS Culture', desc: 'Honest, direct, no corporate fluff. Results matter most.', icon: '💬' },
  { title: 'Build to Scale', desc: 'We engineer systems and processes that grow with India.', icon: '📈' },
];

export const navLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Refynd', href: '#refynd' },
  { label: 'Infynity', href: '#infynity' },
  { label: 'Clients', href: '#clients' },
  { label: 'Media', href: '#media' },
  // { label: 'Get Involved', href: '#get-involved' },
];
