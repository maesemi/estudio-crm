// ============================================================
// DATA.JS — Mock data, localStorage persistence & CRUD helpers
// ============================================================

const STORAGE_KEYS = {
  people: 'crm_people',
  entities: 'crm_entities',
  tags: 'crm_tags',
};

const VERTICALS = ['AESEMI', 'MicroNanoSpain', 'SemiConecta'];

const MEMBER_TYPES = [
  'Socio', 'Voluntario', 'Coordinador/a', 'Colaborador/a externo/a',
  'Investigador/a', 'Responsable de área', 'Observador/a',
];

const COMM_SYSTEMS = ['Email', 'WhatsApp', 'Telegram', 'Slack', 'Teams', 'Llamada telefónica'];

const ENTITY_TYPES = ['Empresa', 'Universidad', 'Centro de investigación', 'Asociación', 'Institución pública', 'Otro'];

const TAG_COLORS = [
  'bg-red-100 text-red-700',
  'bg-orange-100 text-orange-700',
  'bg-amber-100 text-amber-700',
  'bg-yellow-100 text-yellow-700',
  'bg-lime-100 text-lime-700',
  'bg-green-100 text-green-700',
  'bg-emerald-100 text-emerald-700',
  'bg-teal-100 text-teal-700',
  'bg-cyan-100 text-cyan-700',
  'bg-sky-100 text-sky-700',
  'bg-blue-100 text-blue-700',
  'bg-indigo-100 text-indigo-700',
  'bg-violet-100 text-violet-700',
  'bg-purple-100 text-purple-700',
  'bg-fuchsia-100 text-fuchsia-700',
  'bg-pink-100 text-pink-700',
  'bg-rose-100 text-rose-700',
];

const MOCK_TAGS = [
  { id: 't1', name: 'Ponente', color: 'bg-indigo-100 text-indigo-700' },
  { id: 't2', name: 'Newsletter', color: 'bg-green-100 text-green-700' },
  { id: 't3', name: 'VIP', color: 'bg-amber-100 text-amber-700' },
  { id: 't4', name: 'Contacto clave', color: 'bg-rose-100 text-rose-700' },
  { id: 't5', name: 'Nuevo 2024', color: 'bg-cyan-100 text-cyan-700' },
];

// ── INITIAL MOCK DATA ─────────────────────────────────────────

const MOCK_ENTITIES = [
  { id: 'e1', name: 'Universidad Politécnica de Madrid', type: 'Universidad' },
  { id: 'e2', name: 'Indra Sistemas', type: 'Empresa' },
  { id: 'e3', name: 'CSIC', type: 'Centro de investigación' },
  { id: 'e4', name: 'Universidad de Sevilla', type: 'Universidad' },
  { id: 'e5', name: 'GMV Aerospace', type: 'Empresa' },
  { id: 'e6', name: 'IMEC España', type: 'Centro de investigación' },
  { id: 'e7', name: 'Ministerio de Industria', type: 'Institución pública' },
  { id: 'e8', name: 'Ericsson España', type: 'Empresa' },
  { id: 'e9', name: 'Universidad de Granada', type: 'Universidad' },
  { id: 'e10', name: 'Asociación Española de Electrónica', type: 'Asociación' },
];

const MOCK_PEOPLE = [
  {
    id: 'p1',
    name: 'María García López',
    email: 'mgarcia@upm.es',
    phone: '+34 600 111 001',
    memberType: 'Coordinador/a',
    communicationSystems: ['Email', 'WhatsApp'],
    entityId: 'e1',
    tags: ['t1', 't3'],
    verticals: {
      AESEMI: { active: true, role: 'Presidenta', groups: ['Comité Directivo', 'Grupo Legislativo'] },
      MicroNanoSpain: { active: true, role: 'Vocal', groups: ['Grupo I+D'] },
      SemiConecta: { active: false, role: '', groups: [] },
    },
  },
  {
    id: 'p2',
    name: 'Carlos Ruiz Fernández',
    email: 'cruiz@indra.es',
    phone: '+34 600 111 002',
    memberType: 'Socio',
    communicationSystems: ['Email', 'Teams'],
    entityId: 'e2',
    tags: ['t2'],
    verticals: {
      AESEMI: { active: true, role: 'Secretario', groups: ['Comité Directivo'] },
      MicroNanoSpain: { active: false, role: '', groups: [] },
      SemiConecta: { active: true, role: 'Coordinador', groups: ['Grupo Empresas'] },
    },
  },
  {
    id: 'p3',
    name: 'Ana Martínez Sánchez',
    email: 'amartinez@csic.es',
    phone: '+34 600 111 003',
    memberType: 'Investigador/a',
    communicationSystems: ['Email', 'Slack'],
    tags: ['t1', 't4'],
    entityId: 'e3',
    verticals: {
      AESEMI: { active: false, role: '', groups: [] },
      MicroNanoSpain: { active: true, role: 'Coordinadora científica', groups: ['Grupo Nano', 'Grupo Micro'] },
      SemiConecta: { active: true, role: 'Asesora', groups: ['Grupo Innovación'] },
    },
  },
  {
    id: 'p4',
    name: 'Luis Torres Romero',
    email: 'ltorres@us.es',
    phone: '+34 600 111 004',
    memberType: 'Responsable de área',
    communicationSystems: ['WhatsApp', 'Email'],
    tags: ['t2', 't5'],
    entityId: 'e4',
    verticals: {
      AESEMI: { active: true, role: 'Responsable Formación', groups: ['Grupo Formación'] },
      MicroNanoSpain: { active: false, role: '', groups: [] },
      SemiConecta: { active: true, role: 'Coordinador regional', groups: ['Grupo Sur'] },
    },
  },
  {
    id: 'p5',
    name: 'Elena Vázquez Moreno',
    email: 'evazquez@gmv.com',
    phone: '+34 600 111 005',
    memberType: 'Socio',
    communicationSystems: ['Teams', 'Email'],
    tags: ['t3'],
    entityId: 'e5',
    verticals: {
      AESEMI: { active: true, role: 'Tesorera', groups: ['Comité Directivo', 'Grupo Financiero'] },
      MicroNanoSpain: { active: true, role: 'Miembro', groups: ['Grupo Aplicaciones'] },
      SemiConecta: { active: false, role: '', groups: [] },
    },
  },
  {
    id: 'p6',
    name: 'Pedro Jiménez Castro',
    email: 'pjimenez@imec.es',
    phone: '+34 600 111 006',
    memberType: 'Investigador/a',
    communicationSystems: ['Slack', 'Email', 'Telegram'],
    tags: ['t1', 't4'],
    entityId: 'e6',
    verticals: {
      AESEMI: { active: false, role: '', groups: [] },
      MicroNanoSpain: { active: true, role: 'Director técnico', groups: ['Grupo Nano', 'Comité Técnico'] },
      SemiConecta: { active: true, role: 'Asesor técnico', groups: ['Grupo Innovación'] },
    },
  },
  {
    id: 'p7',
    name: 'Sofía Navarro Gil',
    email: 'snavarro@industria.gob.es',
    phone: '+34 600 111 007',
    memberType: 'Observador/a',
    communicationSystems: ['Email'],
    tags: [],
    entityId: 'e7',
    verticals: {
      AESEMI: { active: true, role: 'Observadora institucional', groups: ['Comité Directivo'] },
      MicroNanoSpain: { active: true, role: 'Observadora', groups: [] },
      SemiConecta: { active: true, role: 'Observadora', groups: [] },
    },
  },
  {
    id: 'p8',
    name: 'Diego López Alonso',
    email: 'dlopez@ericsson.com',
    phone: '+34 600 111 008',
    memberType: 'Colaborador/a externo/a',
    communicationSystems: ['WhatsApp', 'Teams'],
    tags: ['t5'],
    entityId: 'e8',
    verticals: {
      AESEMI: { active: false, role: '', groups: [] },
      MicroNanoSpain: { active: false, role: '', groups: [] },
      SemiConecta: { active: true, role: 'Coordinador Empresas Telecom', groups: ['Grupo Empresas', 'Grupo Conectividad'] },
    },
  },
  {
    id: 'p9',
    name: 'Carmen Herrera Blanco',
    email: 'cherrera@ugr.es',
    phone: '+34 600 111 009',
    memberType: 'Voluntario',
    communicationSystems: ['Email', 'WhatsApp'],
    tags: ['t2'],
    entityId: 'e9',
    verticals: {
      AESEMI: { active: true, role: 'Vocal', groups: ['Grupo Formación', 'Grupo Legislativo'] },
      MicroNanoSpain: { active: true, role: 'Investigadora asociada', groups: ['Grupo Micro'] },
      SemiConecta: { active: false, role: '', groups: [] },
    },
  },
  {
    id: 'p10',
    name: 'Roberto Díaz Parra',
    email: 'rdiaz@aeelectronica.es',
    phone: '+34 600 111 010',
    memberType: 'Socio',
    communicationSystems: ['Email', 'Telegram'],
    tags: ['t2', 't3'],
    entityId: 'e10',
    verticals: {
      AESEMI: { active: true, role: 'Representante asociaciones', groups: ['Grupo Legislativo'] },
      MicroNanoSpain: { active: false, role: '', groups: [] },
      SemiConecta: { active: true, role: 'Enlace sectorial', groups: ['Grupo Empresas'] },
    },
  },
];

// ── STORAGE HELPERS ────────────────────────────────────────────

function loadData() {
  const storedPeople = localStorage.getItem(STORAGE_KEYS.people);
  const storedEntities = localStorage.getItem(STORAGE_KEYS.entities);
  const storedTags = localStorage.getItem(STORAGE_KEYS.tags);
  return {
    people: storedPeople ? JSON.parse(storedPeople) : JSON.parse(JSON.stringify(MOCK_PEOPLE)),
    entities: storedEntities ? JSON.parse(storedEntities) : JSON.parse(JSON.stringify(MOCK_ENTITIES)),
    tags: storedTags ? JSON.parse(storedTags) : JSON.parse(JSON.stringify(MOCK_TAGS)),
  };
}

function savePeople(people) {
  localStorage.setItem(STORAGE_KEYS.people, JSON.stringify(people));
}

function saveEntities(entities) {
  localStorage.setItem(STORAGE_KEYS.entities, JSON.stringify(entities));
}

function saveTags(tags) {
  localStorage.setItem(STORAGE_KEYS.tags, JSON.stringify(tags));
}

function resetData() {
  localStorage.removeItem(STORAGE_KEYS.people);
  localStorage.removeItem(STORAGE_KEYS.entities);
  localStorage.removeItem(STORAGE_KEYS.tags);
}

// ── CRUD ────────────────────────────────────────────────────────

function generateId(prefix) {
  return prefix + Date.now() + Math.random().toString(36).slice(2, 6);
}

// People
function getPeople() { return loadData().people; }

function savePerson(person, data) {
  const all = getPeople();
  const idx = all.findIndex(p => p.id === person.id);
  if (idx >= 0) all[idx] = { ...all[idx], ...data };
  else all.push({ ...data, id: generateId('p') });
  savePeople(all);
}

function deletePerson(id) {
  const all = getPeople().filter(p => p.id !== id);
  savePeople(all);
}

// Entities
function getEntities() { return loadData().entities; }

function saveEntity(entity, data) {
  const all = getEntities();
  const idx = all.findIndex(e => e.id === entity?.id);
  if (idx >= 0) all[idx] = { ...all[idx], ...data };
  else all.push({ ...data, id: generateId('e') });
  saveEntities(all);
}

function deleteEntity(id) {
  const all = getEntities().filter(e => e.id !== id);
  saveEntities(all);
}

// Tags
function getTags() { return loadData().tags; }

function saveTag(tag, data) {
  const all = getTags();
  const idx = all.findIndex(t => t.id === tag?.id);
  if (idx >= 0) all[idx] = { ...all[idx], ...data };
  else all.push({ ...data, id: generateId('t') });
  saveTags(all);
}

function deleteTag(id) {
  saveTags(getTags().filter(t => t.id !== id));
  // Remove tag from all people
  const people = getPeople();
  people.forEach(p => { p.tags = (p.tags || []).filter(t => t !== id); });
  savePeople(people);
}

function getTagName(tagId, tags) {
  const t = tags.find(t => t.id === tagId);
  return t ? t.name : '';
}

function getTagById(tagId, tags) {
  return tags.find(t => t.id === tagId) || null;
}

// ── CSV IMPORT ─────────────────────────────────────────────────

function* parseCSV(text) {
  const lines = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if ((ch === ',' || ch === ';') && !inQuotes) {
      lines.push(current.trim());
      current = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (current.trim() || lines.length > 0) { lines.push(current.trim()); }
      if (lines.length > 0) yield lines.splice(0);
      current = '';
      if (ch === '\r' && text[i + 1] === '\n') i++;
    } else {
      current += ch;
    }
  }
  if (current.trim() || lines.length > 0) { lines.push(current.trim()); yield lines.splice(0); }
}

function* parseCSVGenerator(text) {
  const lines = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if ((ch === ',' || ch === ';') && !inQuotes) {
      lines.push(current.trim());
      current = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (current.trim() || lines.length > 0) { lines.push(current.trim()); }
      if (lines.length > 0) { const row = lines.splice(0); yield row; }
      current = '';
      if (ch === '\r' && text[i + 1] === '\n') i++;
    } else {
      current += ch;
    }
  }
  if (current.trim() || lines.length > 0) {
    lines.push(current.trim());
    yield lines.splice(0);
  }
}

function parseCSVFull(text) {
  const rows = [];
  for (const row of parseCSVGenerator(text)) {
    rows.push(row);
  }
  return rows;
}

function importPeopleFromCSV(rows, mapping) {
  const entities = getEntities();
  const tags = getTags();
  const people = getPeople();
  let imported = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const name = (row[mapping.name] || '').trim();
    if (!name) continue;

    const email = (row[mapping.email] || '').trim();

    // Find or create entity
    let entityId = '';
    if (mapping.entity !== undefined && mapping.entity >= 0) {
      const entName = (row[mapping.entity] || '').trim();
      if (entName) {
        let ent = entities.find(e => e.name.toLowerCase() === entName.toLowerCase());
        if (!ent) {
          ent = { id: generateId('e'), name: entName, type: 'Otro' };
          entities.push(ent);
        }
        entityId = ent.id;
      }
    }

    // Tags
    let personTags = [];
    if (mapping.tags !== undefined && mapping.tags >= 0) {
      const tagStr = (row[mapping.tags] || '').trim();
      if (tagStr) {
        tagStr.split(/[,;|]/).forEach(tName => {
          tName = tName.trim();
          if (!tName) return;
          let tag = tags.find(t => t.name.toLowerCase() === tName.toLowerCase());
          if (!tag) {
            tag = { id: generateId('t'), name: tName, color: TAG_COLORS[tags.length % TAG_COLORS.length] };
            tags.push(tag);
          }
          personTags.push(tag.id);
        });
      }
    }

    // Build verticals
    const verticals = {};
    VERTICALS.forEach(v => {
      verticals[v] = { active: false, role: '', groups: [] };
    });

    // Check for duplicate by email
    const existing = email ? people.findIndex(p => p.email.toLowerCase() === email.toLowerCase()) : -1;

    const person = {
      id: existing >= 0 ? people[existing].id : generateId('p'),
      name,
      email,
      phone: mapping.phone !== undefined && mapping.phone >= 0 ? (row[mapping.phone] || '').trim() : '',
      memberType: mapping.memberType !== undefined && mapping.memberType >= 0 ? (row[mapping.memberType] || '').trim() : '',
      communicationSystems: [],
      entityId,
      tags: personTags,
      verticals: existing >= 0 ? people[existing].verticals : verticals,
    };

    if (existing >= 0) {
      people[existing] = { ...people[existing], ...person };
    } else {
      people.push(person);
    }
    imported++;
  }

  savePeople(people);
  saveEntities(entities);
  saveTags(tags);
  return imported;
}

// ── HELPERS ─────────────────────────────────────────────────────

function getEntityName(entityId, entities) {
  const e = entities.find(e => e.id === entityId);
  return e ? e.name : '—';
}

function getVerticalBadgeClass(vertical) {
  const map = {
    AESEMI: 'vertical-aesemi',
    MicroNanoSpain: 'vertical-micronanospain',
    SemiConecta: 'vertical-semiconecta',
  };
  return map[vertical] || '';
}

function getVerticalColor(vertical) {
  const map = {
    AESEMI: '#1d4ed8',
    MicroNanoSpain: '#15803d',
    SemiConecta: '#7e22ce',
  };
  return map[vertical] || '#64748b';
}

function getCommBadgeColor(comm) {
  const map = {
    Email: 'bg-slate-100 text-slate-600',
    WhatsApp: 'bg-green-100 text-green-700',
    Telegram: 'bg-blue-100 text-blue-700',
    Slack: 'bg-amber-100 text-amber-700',
    Teams: 'bg-indigo-100 text-indigo-700',
    'Llamada telefónica': 'bg-rose-100 text-rose-700',
  };
  return map[comm] || 'bg-slate-100 text-slate-600';
}

function getMemberTypeBadgeColor(type) {
  const map = {
    'Coordinador/a': 'bg-violet-100 text-violet-700',
    'Socio': 'bg-blue-100 text-blue-700',
    'Investigador/a': 'bg-teal-100 text-teal-700',
    'Voluntario': 'bg-orange-100 text-orange-700',
    'Responsable de área': 'bg-pink-100 text-pink-700',
    'Colaborador/a externo/a': 'bg-slate-100 text-slate-600',
    'Observador/a': 'bg-gray-100 text-gray-600',
  };
  return map[type] || 'bg-slate-100 text-slate-600';
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
