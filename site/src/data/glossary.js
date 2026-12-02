import { lang } from '../i18n.js';
import { GLOSSARY_EN } from './glossary.en.js';

// German entries are keyed by the English term: { 'ACK': ['ACK', 'Bestätigung …'] }.
const GLOSSARY_DE = lang === 'de' ? (await import('./glossary.de.js')).GLOSSARY_DE : null;
export const GLOSSARY = GLOSSARY_DE ? GLOSSARY_EN.map(([t, d, m]) => (GLOSSARY_DE[t] ? [...GLOSSARY_DE[t], m] : [t, d, m])) : GLOSSARY_EN;
