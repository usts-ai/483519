export const learnerStatuses = [
  { id: 'actif', label: 'Actif', count: 142, color: '#66BB6A' },
  { id: 'attente', label: 'En attente', count: 28, color: '#FFD700' },
  { id: 'abs-just', label: 'Absent justifie', count: 12, color: '#87CEFA' },
  { id: 'abs-non', label: 'Absent non justifie', count: 7, color: '#FF8A65' },
  { id: 'termine', label: 'Termine', count: 89, color: '#9C27B0' },
] as const;

export const stats = [
  { label: 'Apprenants actifs', value: '278', trend: '+12%', icon: 'users' },
  { label: 'Taux de presence', value: '94,2%', trend: '+2,1%', icon: 'check' },
  { label: 'Cours en streaming', value: '156', trend: '+8', icon: 'play' },
  { label: 'Contrats alternance', value: '43', trend: '+5', icon: 'file' },
];

export const learners = [
  { name: 'Marie Dupont', formation: 'BTS SIO', status: 'Actif', presence: 98, note: 16.5 },
  { name: 'Lucas Martin', formation: 'Licence Info', status: 'En attente', presence: 0, note: null },
  { name: 'Sophie Bernard', formation: 'Master Data', status: 'Absent justifie', presence: 72, note: 14.2 },
  { name: 'Thomas Leroy', formation: 'BTS MCO', status: 'Actif', presence: 95, note: 15.8 },
  { name: 'Emma Petit', formation: 'CAP AEPE', status: 'Termine', presence: 100, note: 17.1 },
];

export const planningEvents = [
  { day: 'Lun', time: '09:00', room: 'Salle A12', course: 'Algorithmique avancee', trainer: 'Dr. Moreau' },
  { day: 'Lun', time: '14:00', room: 'Labo B3', course: 'Pratique React', trainer: 'Mme. Laurent' },
  { day: 'Mar', time: '10:30', room: 'Salle C7', course: 'Gestion de projet', trainer: 'M. Dubois' },
  { day: 'Mer', time: '08:30', room: 'Amphi D', course: 'Soft skills Qualiopi', trainer: 'Mme. Girard' },
  { day: 'Jeu', time: '13:00', room: 'Salle A12', course: 'Evaluation finale', trainer: 'Dr. Moreau' },
];

export const courses = [
  {
    title: 'Introduction au developpement web',
    duration: '12h',
    progress: 78,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80',
  },
  {
    title: 'Gestion de projet agile',
    duration: '8h',
    progress: 45,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
  },
  {
    title: 'Communication professionnelle',
    duration: '6h',
    progress: 92,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80',
  },
];

export const enterprises = [
  { name: 'TechVision SAS', apprentices: 12, contract: 'Signe', opco: 'OPCO 2i' },
  { name: 'DataFlow Consulting', apprentices: 8, contract: 'En attente', opco: 'AKTO' },
  { name: 'InnovSoft', apprentices: 5, contract: 'Signe', opco: 'OCAPIAT' },
];

export const chartData = {
  months: ['Jan', 'Fev', 'Mar', 'Avr', 'Mai', 'Jun'],
  presence: [88, 91, 89, 94, 92, 96],
  quizCompletion: [72, 78, 85, 82, 90, 94],
  notes: [13.2, 13.8, 14.1, 14.5, 15.0, 15.4],
};
