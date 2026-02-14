export const FILIERES = [
  'Informatique',
  'Génie Civil',
  'Commerce International',
  'Gestion',
  'Médecine',
  'Droit',
  'Sciences Économiques',
  'Lettres Modernes',
  'Sciences Politiques',
  'Agronomie'
];

export const SEMESTRES = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

export const FILE_TYPES = [
  { value: 'PDF', label: 'PDF Document', icon: '📄' },
  { value: 'DOCX', label: 'Word Document', icon: '📝' },
  { value: 'PPTX', label: 'PowerPoint', icon: '📊' },
  { value: 'VIDEO', label: 'Vidéo', icon: '🎬' },
  { value: 'IMAGE', label: 'Image', icon: '🖼️' },
  { value: 'ZIP', label: 'Archive ZIP', icon: '📦' },
];

export const SORT_OPTIONS = [
  { value: 'recent', label: 'Plus récent' },
  { value: 'popular', label: 'Plus populaire' },
  { value: 'downloads', label: 'Plus téléchargé' },
  { value: 'rating', label: 'Mieux noté' },
  { value: 'views', label: 'Plus vu' },
];

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const ALLOWED_FILE_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'image/jpeg',
  'image/png',
  'video/mp4',
];

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
  },
  RESOURCES: {
    SEARCH: '/api/resources/search',
    UPLOAD: '/api/resources/upload',
    DETAIL: '/api/resources',
    DOWNLOAD: '/api/resources/download',
  },
  USERS: {
    PROFILE: '/api/users/profile',
    UPLOADS: '/api/users/uploads',
  },
};

export const ROUTES = {
  HOME: '/',
  BROWSE: '/browse',
  UPLOAD: '/upload',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  RESOURCE_DETAIL: '/resource/:id',
};