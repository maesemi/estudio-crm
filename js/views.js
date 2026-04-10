// ============================================================
// VIEWS.JS — Render functions for each CRM view
// ============================================================

// ── DASHBOARD ──────────────────────────────────────────────────

function renderDashboard() {
  const people = getPeople();
  const entities = getEntities();

  const totalPeople = people.length;
  const totalEntities = entities.length;

  const verticalStats = VERTICALS.map(v => {
    const members = people.filter(p => p.verticals[v]?.active);
    return { name: v, count: members.length };
  });

  const memberTypeStats = {};
  MEMBER_TYPES.forEach(t => { memberTypeStats[t] = 0; });
  people.forEach(p => { if (memberTypeStats[p.memberType] !== undefined) memberTypeStats[p.memberType]++; });

  const entityTypeStats = {};
  ENTITY_TYPES.forEach(t => { entityTypeStats[t] = 0; });
  entities.forEach(e => { if (entityTypeStats[e.type] !== undefined) entityTypeStats[e.type]++; });

  return `
    <div class="p-8">
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p class="text-slate-500 text-sm mt-1">Resumen general del CRM</p>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div class="card p-5">
          <div class="text-sm text-slate-500 font-medium">Total Personas</div>
          <div class="text-3xl font-bold text-slate-800 mt-1">${totalPeople}</div>
        </div>
        <div class="card p-5">
          <div class="text-sm text-slate-500 font-medium">Total Entidades</div>
          <div class="text-3xl font-bold text-slate-800 mt-1">${totalEntities}</div>
        </div>
        ${verticalStats.map(v => `
          <div class="card p-5">
            <div class="text-sm text-slate-500 font-medium">${escapeHtml(v.name)}</div>
            <div class="text-3xl font-bold mt-1" style="color:${getVerticalColor(v.name)}">${v.count}</div>
            <div class="text-xs text-slate-400 mt-1">miembros activos</div>
          </div>
        `).join('')}
      </div>

      <!-- Two-column detail -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Member types -->
        <div class="card p-6">
          <h2 class="text-sm font-semibold text-slate-700 mb-4">Personas por tipo de miembro</h2>
          <div class="space-y-3">
            ${Object.entries(memberTypeStats).filter(([,c]) => c > 0).map(([type, count]) => `
              <div class="flex items-center justify-between">
                <span class="badge ${getMemberTypeBadgeColor(type)}">${escapeHtml(type)}</span>
                <span class="text-sm font-semibold text-slate-700">${count}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Entity types -->
        <div class="card p-6">
          <h2 class="text-sm font-semibold text-slate-700 mb-4">Entidades por tipo</h2>
          <div class="space-y-3">
            ${Object.entries(entityTypeStats).filter(([,c]) => c > 0).map(([type, count]) => `
              <div class="flex items-center justify-between">
                <span class="text-sm text-slate-600">${escapeHtml(type)}</span>
                <span class="text-sm font-semibold text-slate-700">${count}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── PERSONAS LIST ──────────────────────────────────────────────

function renderPersonas(filters = {}) {
  const people = getPeople();
  const entities = getEntities();

  let filtered = people;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      getEntityName(p.entityId, entities).toLowerCase().includes(q)
    );
  }
  if (filters.vertical) {
    filtered = filtered.filter(p => p.verticals[filters.vertical]?.active);
  }
  if (filters.memberType) {
    filtered = filtered.filter(p => p.memberType === filters.memberType);
  }

  return `
    <div class="p-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-800">Personas</h1>
          <p class="text-slate-500 text-sm mt-1">${filtered.length} registro${filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button class="btn-primary" onclick="openPersonModal()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Nueva persona
        </button>
      </div>

      <!-- Filters -->
      <div class="card p-4 mb-6">
        <div class="flex flex-wrap gap-3">
          <input type="text" id="filter-search" class="input max-w-xs" placeholder="Buscar por nombre, email o entidad..." value="${escapeHtml(filters.search || '')}">
          <select id="filter-vertical" class="input max-w-[180px]">
            <option value="">Todas las verticales</option>
            ${VERTICALS.map(v => `<option value="${v}" ${filters.vertical === v ? 'selected' : ''}>${v}</option>`).join('')}
          </select>
          <select id="filter-memberType" class="input max-w-[200px]">
            <option value="">Todos los tipos</option>
            ${MEMBER_TYPES.map(t => `<option value="${t}" ${filters.memberType === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Table -->
      <div class="card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Nombre</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Email</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Entidad</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Tipo</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Verticales</th>
                <th class="text-right px-4 py-3 font-semibold text-slate-600">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filtered.length === 0 ? `
                <tr><td colspan="6" class="px-4 py-8 text-center text-slate-400">No se encontraron personas</td></tr>
              ` : filtered.map(p => `
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="px-4 py-3 font-medium text-slate-800">${escapeHtml(p.name)}</td>
                  <td class="px-4 py-3 text-slate-500">${escapeHtml(p.email)}</td>
                  <td class="px-4 py-3 text-slate-600">${escapeHtml(getEntityName(p.entityId, entities))}</td>
                  <td class="px-4 py-3"><span class="badge ${getMemberTypeBadgeColor(p.memberType)}">${escapeHtml(p.memberType)}</span></td>
                  <td class="px-4 py-3">
                    <div class="flex gap-1 flex-wrap">
                      ${VERTICALS.filter(v => p.verticals[v]?.active).map(v =>
                        `<span class="badge ${getVerticalBadgeClass(v)}">${v}</span>`
                      ).join('')}
                    </div>
                  </td>
                  <td class="px-4 py-3 text-right">
                    <div class="flex gap-2 justify-end">
                      <button class="btn-edit" onclick="openPersonModal('${p.id}')">Editar</button>
                      <button class="btn-danger" onclick="confirmDeletePerson('${p.id}')">Eliminar</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// ── ENTIDADES LIST ─────────────────────────────────────────────

function renderEntidades(filters = {}) {
  const entities = getEntities();
  const people = getPeople();

  let filtered = entities;
  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(e => e.name.toLowerCase().includes(q));
  }
  if (filters.type) {
    filtered = filtered.filter(e => e.type === filters.type);
  }

  return `
    <div class="p-8">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="text-2xl font-bold text-slate-800">Entidades</h1>
          <p class="text-slate-500 text-sm mt-1">${filtered.length} registro${filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button class="btn-primary" onclick="openEntityModal()">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Nueva entidad
        </button>
      </div>

      <!-- Filters -->
      <div class="card p-4 mb-6">
        <div class="flex flex-wrap gap-3">
          <input type="text" id="filter-entity-search" class="input max-w-xs" placeholder="Buscar por nombre..." value="${escapeHtml(filters.search || '')}">
          <select id="filter-entity-type" class="input max-w-[220px]">
            <option value="">Todos los tipos</option>
            ${ENTITY_TYPES.map(t => `<option value="${t}" ${filters.type === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Table -->
      <div class="card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Nombre</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Tipo</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Personas vinculadas</th>
                <th class="text-right px-4 py-3 font-semibold text-slate-600">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${filtered.length === 0 ? `
                <tr><td colspan="4" class="px-4 py-8 text-center text-slate-400">No se encontraron entidades</td></tr>
              ` : filtered.map(e => {
                const linked = people.filter(p => p.entityId === e.id);
                return `
                  <tr class="hover:bg-slate-50 transition-colors">
                    <td class="px-4 py-3 font-medium text-slate-800">${escapeHtml(e.name)}</td>
                    <td class="px-4 py-3 text-slate-600">${escapeHtml(e.type)}</td>
                    <td class="px-4 py-3 text-slate-500">${linked.length} persona${linked.length !== 1 ? 's' : ''}</td>
                    <td class="px-4 py-3 text-right">
                      <div class="flex gap-2 justify-end">
                        <button class="btn-edit" onclick="openEntityModal('${e.id}')">Editar</button>
                        <button class="btn-danger" onclick="confirmDeleteEntity('${e.id}')">Eliminar</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// ── VERTICAL VIEW ──────────────────────────────────────────────

function renderVertical(vertical) {
  const people = getPeople();
  const entities = getEntities();
  const members = people.filter(p => p.verticals[vertical]?.active);

  // Collect groups
  const groupMap = {};
  members.forEach(p => {
    const vData = p.verticals[vertical];
    (vData.groups || []).forEach(g => {
      if (!groupMap[g]) groupMap[g] = [];
      groupMap[g].push(p);
    });
  });

  const colorClass = getVerticalBadgeClass(vertical);
  const color = getVerticalColor(vertical);

  return `
    <div class="p-8">
      <div class="mb-8">
        <div class="flex items-center gap-3">
          <span class="badge ${colorClass} text-base px-3 py-1">${escapeHtml(vertical)}</span>
        </div>
        <p class="text-slate-500 text-sm mt-2">${members.length} miembro${members.length !== 1 ? 's' : ''} activo${members.length !== 1 ? 's' : ''}</p>
      </div>

      <!-- Members table -->
      <div class="card overflow-hidden mb-8">
        <div class="px-5 py-4 border-b border-slate-200">
          <h2 class="text-sm font-semibold text-slate-700">Miembros</h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead class="bg-slate-50 border-b border-slate-200">
              <tr>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Nombre</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Entidad</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Rol</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Grupos</th>
                <th class="text-left px-4 py-3 font-semibold text-slate-600">Contacto</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${members.length === 0 ? `
                <tr><td colspan="5" class="px-4 py-8 text-center text-slate-400">Sin miembros activos</td></tr>
              ` : members.map(p => {
                const vData = p.verticals[vertical];
                return `
                  <tr class="hover:bg-slate-50 transition-colors">
                    <td class="px-4 py-3">
                      <div class="font-medium text-slate-800">${escapeHtml(p.name)}</div>
                      <div class="text-xs text-slate-400">${escapeHtml(p.memberType)}</div>
                    </td>
                    <td class="px-4 py-3 text-slate-600">${escapeHtml(getEntityName(p.entityId, entities))}</td>
                    <td class="px-4 py-3 text-slate-700 font-medium">${escapeHtml(vData.role || '—')}</td>
                    <td class="px-4 py-3">
                      <div class="flex gap-1 flex-wrap">
                        ${(vData.groups || []).map(g => `<span class="badge bg-slate-100 text-slate-600">${escapeHtml(g)}</span>`).join('')}
                      </div>
                    </td>
                    <td class="px-4 py-3">
                      <div class="flex gap-1 flex-wrap">
                        ${(p.communicationSystems || []).map(c => `<span class="badge ${getCommBadgeColor(c)}">${escapeHtml(c)}</span>`).join('')}
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Groups -->
      ${Object.keys(groupMap).length > 0 ? `
        <div class="card p-6">
          <h2 class="text-sm font-semibold text-slate-700 mb-4">Grupos de trabajo</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${Object.entries(groupMap).map(([group, members]) => `
              <div class="border border-slate-200 rounded-lg p-4">
                <div class="font-medium text-slate-800 mb-2" style="border-left: 3px solid ${color}; padding-left: 8px;">${escapeHtml(group)}</div>
                <div class="space-y-1">
                  ${members.map(m => `<div class="text-sm text-slate-600">&bull; ${escapeHtml(m.name)}</div>`).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// ── PERSON MODAL ───────────────────────────────────────────────

function renderPersonModal(personId) {
  const people = getPeople();
  const entities = getEntities();
  const person = personId ? people.find(p => p.id === personId) : null;
  const isEdit = !!person;

  const name = person?.name || '';
  const email = person?.email || '';
  const phone = person?.phone || '';
  const memberType = person?.memberType || '';
  const entityId = person?.entityId || '';
  const commSystems = person?.communicationSystems || [];

  return `
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
      <div class="modal">
        <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-800">${isEdit ? 'Editar persona' : 'Nueva persona'}</h2>
          <button onclick="closeModal()" class="text-slate-400 hover:text-slate-600">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form id="person-form" class="p-6 space-y-4">
          <input type="hidden" id="person-id" value="${personId || ''}">

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="label">Nombre completo *</label>
              <input type="text" id="person-name" class="input" value="${escapeHtml(name)}" required>
            </div>
            <div>
              <label class="label">Email *</label>
              <input type="email" id="person-email" class="input" value="${escapeHtml(email)}" required>
            </div>
            <div>
              <label class="label">Tel&eacute;fono</label>
              <input type="text" id="person-phone" class="input" value="${escapeHtml(phone)}">
            </div>
            <div>
              <label class="label">Tipo de miembro</label>
              <select id="person-memberType" class="input">
                <option value="">Seleccionar...</option>
                ${MEMBER_TYPES.map(t => `<option value="${t}" ${memberType === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="label">Entidad</label>
              <select id="person-entityId" class="input">
                <option value="">Sin entidad</option>
                ${entities.map(e => `<option value="${e.id}" ${entityId === e.id ? 'selected' : ''}>${escapeHtml(e.name)}</option>`).join('')}
              </select>
            </div>
          </div>

          <!-- Communication systems -->
          <div>
            <label class="label">Canales de comunicaci&oacute;n</label>
            <div class="flex flex-wrap gap-2">
              ${COMM_SYSTEMS.map(c => `
                <label class="flex items-center gap-1.5 text-sm text-slate-600 cursor-pointer">
                  <input type="checkbox" name="comm" value="${c}" ${commSystems.includes(c) ? 'checked' : ''} class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                  ${escapeHtml(c)}
                </label>
              `).join('')}
            </div>
          </div>

          <!-- Verticals -->
          <div>
            <label class="label">Verticales</label>
            <div class="space-y-4">
              ${VERTICALS.map(v => {
                const vData = person?.verticals?.[v] || { active: false, role: '', groups: [] };
                return `
                  <div class="border border-slate-200 rounded-lg p-4">
                    <div class="flex items-center gap-3 mb-3">
                      <label class="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" id="v-active-${v}" ${vData.active ? 'checked' : ''} class="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500">
                        <span class="badge ${getVerticalBadgeClass(v)}">${v}</span>
                      </label>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label class="label">Rol en ${v}</label>
                        <input type="text" id="v-role-${v}" class="input" value="${escapeHtml(vData.role)}" placeholder="Ej: Coordinador/a">
                      </div>
                      <div>
                        <label class="label">Grupos (separados por coma)</label>
                        <input type="text" id="v-groups-${v}" class="input" value="${escapeHtml((vData.groups || []).join(', '))}" placeholder="Ej: Grupo I+D, Comit&eacute; T&eacute;cnico">
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
            <button type="submit" class="btn-primary">${isEdit ? 'Guardar cambios' : 'Crear persona'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}

// ── ENTITY MODAL ───────────────────────────────────────────────

function renderEntityModal(entityId) {
  const entities = getEntities();
  const entity = entityId ? entities.find(e => e.id === entityId) : null;
  const isEdit = !!entity;

  return `
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
      <div class="modal max-w-md">
        <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 class="text-lg font-bold text-slate-800">${isEdit ? 'Editar entidad' : 'Nueva entidad'}</h2>
          <button onclick="closeModal()" class="text-slate-400 hover:text-slate-600">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>
        <form id="entity-form" class="p-6 space-y-4">
          <input type="hidden" id="entity-id" value="${entityId || ''}">
          <div>
            <label class="label">Nombre *</label>
            <input type="text" id="entity-name" class="input" value="${escapeHtml(entity?.name || '')}" required>
          </div>
          <div>
            <label class="label">Tipo</label>
            <select id="entity-type" class="input">
              <option value="">Seleccionar...</option>
              ${ENTITY_TYPES.map(t => `<option value="${t}" ${entity?.type === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
          </div>
          <div class="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button type="button" class="btn-secondary" onclick="closeModal()">Cancelar</button>
            <button type="submit" class="btn-primary">${isEdit ? 'Guardar cambios' : 'Crear entidad'}</button>
          </div>
        </form>
      </div>
    </div>
  `;
}
