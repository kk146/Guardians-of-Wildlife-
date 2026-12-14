import { loadFromStorage, saveToStorage } from '../utils/localStorage';

const WILDLIFE_URL = import.meta.env.VITE_WILDLIFE_API_URL || '/api/wildlife.json';
const PROGRAMS_URL = import.meta.env.VITE_PROGRAMS_API_URL || '/api/programs.json';
const BLOGS_URL = import.meta.env.VITE_BLOGS_API_URL || '/api/blogs.json';
const VOLUNTEER_POST_URL = import.meta.env.VITE_VOLUNTEER_POST_URL || '';
const CONTACT_POST_URL = import.meta.env.VITE_CONTACT_POST_URL || '';

/**
 * Normalizes rows returned either from our local JSON API or a Sheet2API spreadsheet
 * so column header casing differences never break the UI.
 */
function normalizeWildlife(item, idx) {
  return {
    id: item.id || item.ID || `w-${idx + 1}`,
    name: item.name || item.Name || item.Animal || 'Unknown Species',
    scientificName: item.scientificName || item.ScientificName || '',
    category: item.category || item.Category || 'Endangered Species',
    status: item.status || item.Status || 'Endangered',
    origin: item.origin || item.Origin || 'Native (India)',
    isImported: Boolean(item.isImported ?? item.IsImported ?? false),
    isExtinct: Boolean(item.isExtinct ?? item.IsExtinct ?? false),
    population: Number(item.population ?? item.Population ?? 0),
    populationTrend: item.populationTrend || item.PopulationTrend || 'Monitored',
    habitat: item.habitat || item.Habitat || 'Protected Reserve',
    region: item.region || item.Region || 'India',
    threats: Array.isArray(item.threats)
      ? item.threats
      : typeof item.threats === 'string'
        ? item.threats.split(',').map((s) => s.trim())
        : ['Habitat loss'],
    protectionAct: item.protectionAct || item.ProtectionAct || 'Wildlife Protection Act 1972',
    image:
      item.image ||
      item.Image ||
      'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80',
    summary: item.summary || item.Description || item.Summary || '',
  };
}

function normalizeProgram(item, idx) {
  return {
    id: item.id || item.ID || `prog-${idx + 1}`,
    title: item.title || item.Title || item.Program || 'Conservation Program',
    category: item.category || item.Category || 'Species Recovery',
    status: item.status || item.Status || 'Active',
    launchYear: Number(item.launchYear ?? item.LaunchYear ?? 2022),
    budgetCrores: Number(item.budgetCrores ?? item.BudgetCrores ?? 100),
    animalsProtected: Number(item.animalsProtected ?? item.AnimalsProtected ?? 1000),
    statesCovered: Number(item.statesCovered ?? item.StatesCovered ?? 10),
    helpline: item.helpline || item.Helpline || '1800-11-9453',
    leadAgency: item.leadAgency || item.LeadAgency || 'MoEFCC',
    image:
      item.image ||
      item.Image ||
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80',
    shortDescription: item.shortDescription || item.ShortDescription || item.Description || '',
    fullDescription: item.fullDescription || item.FullDescription || item.Description || '',
    objectives: Array.isArray(item.objectives)
      ? item.objectives
      : typeof item.objectives === 'string'
        ? item.objectives.split('|').map((s) => s.trim())
        : ['Protect endangered wildlife and habitats'],
    impactMetrics: Array.isArray(item.impactMetrics)
      ? item.impactMetrics
      : [
          { year: '2022', rescued: 1200 },
          { year: '2023', rescued: 2100 },
          { year: '2024', rescued: 3400 },
        ],
    howToParticipate:
      item.howToParticipate ||
      item.HowToParticipate ||
      'Register through the Join Team page or contact your nearest Forest Division.',
  };
}

function normalizeBlog(item, idx) {
  return {
    id: item.id || item.ID || `blog-${idx + 1}`,
    title: item.title || item.Title || 'Wildlife Conservation Update',
    category: item.category || item.Category || 'Conservation',
    author: item.author || item.Author || 'Editorial Desk',
    authorRole: item.authorRole || item.AuthorRole || 'Conservation Contributor',
    publishedDate: item.publishedDate || item.Date || '2026-10-01',
    readTime: item.readTime || item.ReadTime || '5 min read',
    image:
      item.image ||
      item.Image ||
      'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=900&q=80',
    externalUrl: item.externalUrl || item.Link || item.URL || 'https://moef.gov.in/',
    excerpt: item.excerpt || item.Summary || item.Description || '',
    content: item.content || item.Content || item.Description || '',
  };
}

export async function fetchWildlifeApi() {
  const response = await fetch(WILDLIFE_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch wildlife data (HTTP ${response.status})`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data.map(normalizeWildlife) : [];
}

export async function fetchProgramsApi() {
  const response = await fetch(PROGRAMS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch conservation programs (HTTP ${response.status})`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data.map(normalizeProgram) : [];
}

export async function fetchBlogsApi() {
  const response = await fetch(BLOGS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch conservation blogs (HTTP ${response.status})`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data.map(normalizeBlog) : [];
}

export async function submitVolunteerApi(payload) {
  const record = {
    ...payload,
    id: `VOL-${Date.now().toString().slice(-6)}`,
    submittedAt: new Date().toISOString(),
  };

  if (VOLUNTEER_POST_URL) {
    try {
      const response = await fetch(VOLUNTEER_POST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      if (response.ok) {
        const existing = loadFromStorage('volunteers', []);
        saveToStorage('volunteers', [record, ...existing]);
        return { record, source: 'api' };
      }
    } catch {
      // Fallback to localStorage below when external API is unreachable
    }
  }

  const existing = loadFromStorage('volunteers', []);
  saveToStorage('volunteers', [record, ...existing]);
  return { record, source: 'localStorage' };
}

export async function submitContactApi(payload) {
  const ticket = {
    ...payload,
    ticketId: `GOW-${Date.now().toString().slice(-6)}`,
    submittedAt: new Date().toISOString(),
  };

  if (CONTACT_POST_URL) {
    try {
      const response = await fetch(CONTACT_POST_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ticket),
      });
      if (response.ok) {
        const existing = loadFromStorage('queries', []);
        saveToStorage('queries', [ticket, ...existing]);
        return { ticket, source: 'api' };
      }
    } catch {
      // Fallback to localStorage below
    }
  }

  const existing = loadFromStorage('queries', []);
  saveToStorage('queries', [ticket, ...existing]);
  return { ticket, source: 'localStorage' };
}
