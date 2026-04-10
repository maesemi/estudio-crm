// ============================================================
// APP.JS — Router, event handlers & modal management
// ============================================================

// ── STATE ─────────────────────────────────────────────────────

let currentRoute = '/';
let personasFilters = {};
let entidadesFilters = {};

// ── ROUTER ────────────────────────────────────────────────────

function getRoute() {
  const hash = window.location.hash.replace('#', '') || '/';
  return hash;
}

function navigate(route) {
  window.location.hash = '#' + route;
}

function renderRoute() {
  currentRoute = getRoute();
  const main = document.getElementById('main-content');

  switch (currentRoute) {
    case '/':
      main.innerHTML = renderDashboard();
      break;
    case '/personas':
      main.innerHTML = renderPersonas(personasFilters);
      bindPersonasFilters();
      break;
    case '/entidades':
      main.innerHTML = renderEntidades(entidadesFilters);
      bindEntidadesFilters();
      break;
    case '/aesemi':
      main.innerHTML = renderVertical('AESEMI');
      break;
    case '/micronanospain':
      main.innerHTML = renderVertical('MicroNanoSpain');
      break;
    case '/semiconecta':
      main.innerHTML = renderVertical('SemiConecta');
      break;
    default:
      main.innerHTML = renderDashboard();
      break;
  }

  updateSidebarActive();
}

// ── SIDEBAR ───────────────────────────────────────────────────

function updateSidebarActive() {
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const route = link.getAttribute('data-route');
    if (route === currentRoute) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ── FILTERS ───────────────────────────────────────────────────

function bindPersonasFilters() {
  const search = document.getElementById('filter-search');
  const vertical = document.getElementById('filter-vertical');
  const memberType = document.getElementById('filter-memberType');

  if (search) {
    search.addEventListener('input', () => {
      personasFilters.search = search.value;
      renderRoute();
      // Re-focus and restore cursor
      const el = document.getElementById('filter-search');
      if (el) { el.focus(); el.selectionStart = el.selectionEnd = el.value.length; }
    });
  }
  if (vertical) {
    vertical.addEventListener('change', () => {
      personasFilters.vertical = vertical.value;
      renderRoute();
    });
  }
  if (memberType) {
    memberType.addEventListener('change', () => {
      personasFilters.memberType = memberType.value;
      renderRoute();
    });
  }
}

function bindEntidadesFilters() {
  const search = document.getElementById('filter-entity-search');
  const type = document.getElementById('filter-entity-type');

  if (search) {
    search.addEventListener('input', () => {
      entidadesFilters.search = search.value;
      renderRoute();
      const el = document.getElementById('filter-entity-search');
      if (el) { el.focus(); el.selectionStart = el.selectionEnd = el.value.length; }
    });
  }
  if (type) {
    type.addEventListener('change', () => {
      entidadesFilters.type = type.value;
      renderRoute();
    });
  }
}

// ── MODALS ────────────────────────────────────────────────────

function openPersonModal(personId) {
  const container = document.getElementById('modal-container');
  container.innerHTML = renderPersonModal(personId || null);
  bindPersonForm();
}

function openEntityModal(entityId) {
  const container = document.getElementById('modal-container');
  container.innerHTML = renderEntityModal(entityId || null);
  bindEntityForm();
}

function closeModal() {
  document.getElementById('modal-container').innerHTML = '';
}

// ── FORM HANDLERS ─────────────────────────────────────────────

function bindPersonForm() {
  const form = document.getElementById('person-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('person-id').value;
    const name = document.getElementById('person-name').value.trim();
    const email = document.getElementById('person-email').value.trim();
    const phone = document.getElementById('person-phone').value.trim();
    const memberType = document.getElementById('person-memberType').value;
    const entityId = document.getElementById('person-entityId').value;

    if (!name || !email) return;

    const communicationSystems = [];
    document.querySelectorAll('input[name="comm"]:checked').forEach(cb => {
      communicationSystems.push(cb.value);
    });

    const verticals = {};
    VERTICALS.forEach(v => {
      const active = document.getElementById('v-active-' + v)?.checked || false;
      const role = document.getElementById('v-role-' + v)?.value.trim() || '';
      const groupsStr = document.getElementById('v-groups-' + v)?.value || '';
      const groups = groupsStr.split(',').map(g => g.trim()).filter(Boolean);
      verticals[v] = { active, role, groups };
    });

    const tags = id ? (getPeople().find(p => p.id === id)?.tags || []) : [];

    const data = { name, email, phone, memberType, entityId, communicationSystems, verticals, tags };
    savePerson(id ? { id } : {}, data);

    closeModal();
    renderRoute();
  });
}

function bindEntityForm() {
  const form = document.getElementById('entity-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('entity-id').value;
    const name = document.getElementById('entity-name').value.trim();
    const type = document.getElementById('entity-type').value;

    if (!name) return;

    const data = { name, type };
    saveEntity(id ? { id } : null, data);

    closeModal();
    renderRoute();
  });
}

// ── DELETE CONFIRMATIONS ──────────────────────────────────────

function confirmDeletePerson(id) {
  const people = getPeople();
  const person = people.find(p => p.id === id);
  if (!person) return;

  if (confirm('¿Eliminar a ' + person.name + '? Esta acción no se puede deshacer.')) {
    deletePerson(id);
    renderRoute();
  }
}

function confirmDeleteEntity(id) {
  const entities = getEntities();
  const entity = entities.find(e => e.id === id);
  if (!entity) return;

  const people = getPeople();
  const linked = people.filter(p => p.entityId === id);

  let msg = '¿Eliminar "' + entity.name + '"?';
  if (linked.length > 0) {
    msg += '\n\nHay ' + linked.length + ' persona(s) vinculada(s). Se desvinculará(n) de esta entidad.';
  }

  if (confirm(msg)) {
    // Unlink people from this entity
    linked.forEach(p => {
      savePerson(p, { ...p, entityId: '' });
    });
    deleteEntity(id);
    renderRoute();
  }
}

// ── INIT ──────────────────────────────────────────────────────

window.addEventListener('hashchange', renderRoute);

document.addEventListener('DOMContentLoaded', () => {
  renderRoute();
});
