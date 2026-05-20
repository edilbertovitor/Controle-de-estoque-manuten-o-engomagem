import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCppsC073Sh1Qm8DVT6uCeGm0INaKkVOp8",
  authDomain: "estoque-manutencao-engomagem.firebaseapp.com",
  projectId: "estoque-manutencao-engomagem",
  storageBucket: "estoque-manutencao-engomagem.firebasestorage.app",
  messagingSenderId: "677999637012",
  appId: "1:677999637012:web:841bf4e44a2f0225c96d01",
  measurementId: "G-VJV1PM3Z0X"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const DATA_DOC = doc(db, 'estoque', 'principal');

const ROLE_KEY = 'estoque-role';
const ADMIN_PASSWORD = 'adm123';

const icons = {
  home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"></path><path d="M5 10v10h14V10"></path></svg>',
  out: '<svg viewBox="0 0 24 24"><path d="M14 3h7v7"></path><path d="M21 3l-9 9"></path><path d="M5 7v14h14"></path></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M4 7h16"></path><path d="M4 12h16"></path><path d="M4 17h16"></path></svg>',
  clock: '<svg viewBox="0 0 24 24"><path d="M12 8v5l3 2"></path><path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 4v5h5"></path></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M20 10l-8 8-8-8"></path><path d="M4 6h16"></path></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1.5-4 14.5-4 16 0"></path></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a8 8 0 0 0-1.7-1L14.5 3h-5l-.3 3.1a8 8 0 0 0-1.7 1l-2.4-1-2 3.4L5.1 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 1.7 1l.3 3.1h5l.3-3.1a8 8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5a7 7 0 0 0 .1-1z"></path></svg>'
};

const defaultCategories = [
  { id: uid(), name: 'Rolamentos', photo: '' },
  { id: uid(), name: 'Engrenagens', photo: '' },
  { id: uid(), name: 'Correias', photo: '' },
  { id: uid(), name: 'Parafusos', photo: '' },
  { id: uid(), name: 'Porcas', photo: '' },
  { id: uid(), name: 'Elétrica', photo: '' },
  { id: uid(), name: 'Hidráulica', photo: '' },
  { id: uid(), name: 'Ferramentas', photo: '' },
  { id: uid(), name: 'Outros', photo: '' }
];

const demoItems = [
  { id: uid(), name: 'Rolamento 6203', code: 'ROL6203', category: 'Rolamentos', quantity: 45, minimum: 10, unit: 'un', location: 'A1', photos: [] },
  { id: uid(), name: 'Engrenagem Z20', code: 'ENGZ20', category: 'Engrenagens', quantity: 18, minimum: 20, unit: 'un', location: 'B2', photos: [] },
  { id: uid(), name: 'Correia B48', code: 'CORB48', category: 'Correias', quantity: 0, minimum: 5, unit: 'un', location: 'C1', photos: [] }
];

let data = { items: [], movements: [], categories: defaultCategories, mechanics: ['João Silva', 'Maria Souza', 'Carlos Lima'] };
let currentPage = 'dashboard';
let currentRole = sessionStorage.getItem(ROLE_KEY) || '';
let selectedLoginRole = 'mecanico';
let saving = false;

const el = {
  loginScreen: document.querySelector('#loginScreen'),
  loginBtn: document.querySelector('#loginBtn'),
  loginError: document.querySelector('#loginError'),
  loginOptions: document.querySelectorAll('.login-option'),
  adminPassword: document.querySelector('#adminPassword'),
  adminPasswordLabel: document.querySelector('#adminPasswordLabel'),
  roleAvatar: document.querySelector('#roleAvatar'),
  roleName: document.querySelector('#roleName'),
  sidebarRoleName: document.querySelector('#sidebarRoleName'),
  sidebarRoleInfo: document.querySelector('#sidebarRoleInfo'),
  logoutBtn: document.querySelector('#logoutBtn'),
  pages: document.querySelectorAll('.page'),
  navButtons: document.querySelectorAll('.nav button'),
  totalItems: document.querySelector('#totalItems'),
  totalWithdrawals: document.querySelector('#totalWithdrawals'),
  lowItems: document.querySelector('#lowItems'),
  outItems: document.querySelector('#outItems'),
  dashboardStock: document.querySelector('#dashboardStock'),
  dashboardEmpty: document.querySelector('#dashboardEmpty'),
  recentList: document.querySelector('#recentList'),
  recentEmpty: document.querySelector('#recentEmpty'),
  lowList: document.querySelector('#lowList'),
  lowEmpty: document.querySelector('#lowEmpty'),
  itemForm: document.querySelector('#itemForm'),
  formTitle: document.querySelector('#formTitle'),
  editingId: document.querySelector('#editingId'),
  name: document.querySelector('#name'),
  code: document.querySelector('#code'),
  category: document.querySelector('#category'),
  quantity: document.querySelector('#quantity'),
  minimum: document.querySelector('#minimum'),
  unit: document.querySelector('#unit'),
  photos: document.querySelector('#photos'),
  editPhotoStrip: document.querySelector('#editPhotoStrip'),
  location: document.querySelector('#location'),
  cancelEditBtn: document.querySelector('#cancelEditBtn'),
  withdrawForm: document.querySelector('#withdrawForm'),
  withdrawItem: document.querySelector('#withdrawItem'),
  withdrawQty: document.querySelector('#withdrawQty'),
  withdrawPreview: document.querySelector('#withdrawPreview'),
  workOrder: document.querySelector('#workOrder'),
  responsible: document.querySelector('#responsible'),
  reason: document.querySelector('#reason'),
  search: document.querySelector('#search'),
  statusFilter: document.querySelector('#statusFilter'),
  categoryFilter: document.querySelector('#categoryFilter'),
  stockTable: document.querySelector('#stockTable'),
  stockEmpty: document.querySelector('#stockEmpty'),
  historyList: document.querySelector('#historyList'),
  historyEmpty: document.querySelector('#historyEmpty'),
  historySearch: document.querySelector('#historySearch'),
  historyDate: document.querySelector('#historyDate'),
  clearHistorySearchBtn: document.querySelector('#clearHistorySearchBtn'),
  categoryForm: document.querySelector('#categoryForm'),
  newCategory: document.querySelector('#newCategory'),
  newCategoryPhoto: document.querySelector('#newCategoryPhoto'),
  categoryCards: document.querySelector('#categoryCards'),
  mechanicForm: document.querySelector('#mechanicForm'),
  newMechanic: document.querySelector('#newMechanic'),
  mechanicList: document.querySelector('#mechanicList'),
  exportBtn: document.querySelector('#exportBtn'),
  importBtn: document.querySelector('#importBtn'),
  importFile: document.querySelector('#importFile'),
  printWithdrawalsBtn: document.querySelector('#printWithdrawalsBtn'),
  printMechanicsBtn: document.querySelector('#printMechanicsBtn'),
  pdfWithdrawalsBtn: document.querySelector('#pdfWithdrawalsBtn'),
  clearHistoryBtn: document.querySelector('#clearHistoryBtn'),
  imageModal: document.querySelector('#imageModal'),
  imageModalPhoto: document.querySelector('#imageModalPhoto'),
  closeImageModal: document.querySelector('#closeImageModal')
};

function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
}

function showLoading(msg) {
  let overlay = document.querySelector('#loadingOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.45);color:#fff;font-size:18px;font-weight:800;letter-spacing:1px;';
    document.body.appendChild(overlay);
  }
  overlay.textContent = msg || 'Carregando...';
  overlay.style.display = 'flex';
}

function hideLoading() {
  const overlay = document.querySelector('#loadingOverlay');
  if (overlay) overlay.style.display = 'none';
}

async function loadData() {
  showLoading('Carregando dados...');
  try {
    const snap = await getDoc(DATA_DOC);
    if (snap.exists()) {
      data = normalizeData(snap.data());
    } else {
      data = { items: demoItems, movements: [], categories: defaultCategories, mechanics: ['João Silva', 'Maria Souza', 'Carlos Lima'] };
      await persist();
    }
  } catch (e) {
    console.error('Erro ao carregar dados:', e);
    alert('Erro ao conectar com o banco de dados. Verifique sua conexão.');
  }
  hideLoading();
}

function normalizeData(raw) {
  const items = Array.isArray(raw.items) ? raw.items.map((item) => ({
    ...item,
    photos: Array.isArray(item.photos) ? item.photos : (item.photo ? [item.photo] : [])
  })) : [];
  const categoryNames = items.map((item) => item.category).filter(Boolean);
  const categories = Array.isArray(raw.categories) && raw.categories.length ? raw.categories : defaultCategories;
  const normalizedCategories = categories.map((category) => typeof category === 'string'
    ? { id: uid(), name: category, photo: '' }
    : { id: category.id || uid(), name: category.name || 'Sem nome', photo: category.photo || '' });
  categoryNames.forEach((name) => {
    if (!normalizedCategories.some((category) => category.name === name)) normalizedCategories.push({ id: uid(), name, photo: '' });
  });
  return {
    items,
    movements: Array.isArray(raw.movements) ? raw.movements : [],
    categories: normalizedCategories,
    mechanics: Array.isArray(raw.mechanics) && raw.mechanics.length ? raw.mechanics : ['João Silva', 'Maria Souza', 'Carlos Lima']
  };
}

async function persist() {
  if (saving) return;
  saving = true;
  try {
    await setDoc(DATA_DOC, data);
  } catch (e) {
    console.error('Erro ao salvar dados:', e);
    alert('Erro ao salvar no banco de dados. Verifique sua conexão.');
  }
  saving = false;
}

function html(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function isAdmin() {
  return currentRole === 'admin';
}

function canOpen(page) {
  return isAdmin() || !['cadastro', 'historico', 'categorias', 'mecanicos', 'config'].includes(page);
}

function updateLoginMode() {
  el.loginOptions.forEach((button) => button.classList.toggle('active', button.dataset.loginRole === selectedLoginRole));
  el.adminPasswordLabel.style.display = selectedLoginRole === 'admin' ? 'grid' : 'none';
  el.loginError.classList.remove('active');
}

function applyRole() {
  const admin = isAdmin();
  el.loginScreen.classList.toggle('active', !currentRole);
  el.roleAvatar.textContent = admin ? 'A' : 'M';
  el.roleName.textContent = admin ? 'Administrador' : 'Mecânico';
  el.sidebarRoleName.textContent = admin ? 'Administrador' : 'Mecânico';
  el.sidebarRoleInfo.textContent = admin ? 'acesso completo' : 'acesso comum';
  document.querySelectorAll('[data-admin-only]').forEach((node) => {
    node.style.display = admin ? '' : 'none';
  });
  if (!canOpen(currentPage)) showPage('dashboard');
  render();
}

function login() {
  if (selectedLoginRole === 'admin' && el.adminPassword.value !== ADMIN_PASSWORD) {
    el.loginError.classList.add('active');
    return;
  }
  currentRole = selectedLoginRole;
  sessionStorage.setItem(ROLE_KEY, currentRole);
  el.adminPassword.value = '';
  applyRole();
  showPage('dashboard');
}

function logout() {
  currentRole = '';
  sessionStorage.removeItem(ROLE_KEY);
  selectedLoginRole = 'mecanico';
  updateLoginMode();
  applyRole();
}

function showPage(page) {
  if (page === 'estoque-low') {
    page = 'estoque';
    el.statusFilter.value = 'low';
  }
  if (!canOpen(page)) page = 'dashboard';
  currentPage = page;
  el.pages.forEach((section) => section.classList.toggle('active', section.id === page));
  el.navButtons.forEach((button) => button.classList.toggle('active', button.dataset.page === page));
  render();
}

function render() {
  renderCategoryOptions();
  renderMechanicOptions();
  renderMetrics();
  renderDashboardStock();
  renderRecent();
  renderLowList();
  renderWithdrawOptions();
  renderWithdrawPreview();
  renderStock();
  renderHistory();
  renderCategoryCards();
  renderMechanicList();
}

function statusFor(item) {
  if (Number(item.quantity) <= 0) return 'out';
  if (Number(item.quantity) <= Number(item.minimum)) return 'low';
  return 'ok';
}

function statusLabel(status) {
  return { ok: 'Normal', low: 'Baixo', out: 'Zerado' }[status];
}

function firstPhoto(item) {
  return item?.photos?.[0] || '';
}

function itemPhoto(item) {
  const photo = firstPhoto(item);
  return photo
    ? `<button class="photo-button" data-photo="${html(photo)}" type="button"><img class="part-img" src="${html(photo)}" alt="Foto de ${html(item.name || 'item')}"></button>`
    : '<span class="part-img empty"></span>';
}

function renderMetrics() {
  const thisMonth = new Date().toISOString().slice(0, 7);
  el.totalItems.textContent = data.items.length;
  el.totalWithdrawals.textContent = data.movements.filter((m) => m.type === 'saida' && String(m.date).slice(0, 7) === thisMonth).length;
  el.lowItems.textContent = data.items.filter((item) => statusFor(item) === 'low').length;
  el.outItems.textContent = data.items.filter((item) => statusFor(item) === 'out').length;
}

function itemRow(item, withActions = false) {
  const status = statusFor(item);
  return `
    <tr>
      <td><div class="part">${itemPhoto(item)}<strong>${html(item.name)}</strong></div></td>
      <td>${html(item.code || '-')}</td>
      <td>${html(item.category || '-')}</td>
      <td>${Number(item.quantity || 0)} ${html(item.unit || 'un')}</td>
      ${withActions ? `<td>${Number(item.minimum || 0)}</td><td>${html(item.location || '-')}</td>` : ''}
      <td><span class="status ${status}">${statusLabel(status)}</span></td>
      ${withActions ? `<td>${isAdmin() ? `<div class="row-actions"><button class="light" data-action="edit" data-id="${item.id}" type="button">Editar</button><button class="danger" data-action="delete" data-id="${item.id}" type="button">Excluir</button></div>` : ''}</td>` : ''}
    </tr>
  `;
}

function renderDashboardStock() {
  const items = data.items.slice(0, 5);
  el.dashboardStock.innerHTML = items.map((item) => itemRow(item)).join('');
  el.dashboardEmpty.style.display = items.length ? 'none' : 'block';
}

function renderRecent() {
  const withdrawals = data.movements.filter((m) => m.type === 'saida').slice(-5).reverse();
  el.recentList.innerHTML = withdrawals.map((movement) => {
    const item = data.items.find((entry) => entry.id === movement.itemId);
    return `
      <div class="recent-row">
        ${itemPhoto(item || {})}
        <div><strong>${html(movement.itemName)}</strong><br><span>Quantidade: ${Number(movement.quantity)} un</span></div>
        <div><small>${new Date(movement.date).toLocaleString('pt-BR')}</small><br><small>${html(movement.responsible || '-')}</small></div>
      </div>
    `;
  }).join('');
  el.recentEmpty.style.display = withdrawals.length ? 'none' : 'block';
}

function renderLowList() {
  const items = data.items.filter((item) => statusFor(item) !== 'ok').slice(0, 5);
  el.lowList.innerHTML = items.map((item) => `
    <div class="low-row">
      <strong>${html(item.name)}</strong>
      <span>${Number(item.quantity || 0)} ${html(item.unit || 'un')}</span>
      <span class="min-tag">Min: ${Number(item.minimum || 0)}</span>
    </div>
  `).join('');
  el.lowEmpty.style.display = items.length ? 'none' : 'block';
}

function renderCategoryOptions() {
  const selected = el.category.value || data.categories[0]?.name || '';
  el.category.innerHTML = data.categories.map((category) => `<option value="${html(category.name)}">${html(category.name)}</option>`).join('');
  el.category.value = data.categories.some((category) => category.name === selected) ? selected : data.categories[0]?.name || '';

  const filterSelected = el.categoryFilter.value || 'all';
  el.categoryFilter.innerHTML = '<option value="all">Todas as categorias</option>' + data.categories.map((category) => `<option value="${html(category.name)}">${html(category.name)}</option>`).join('');
  el.categoryFilter.value = filterSelected === 'all' || data.categories.some((category) => category.name === filterSelected) ? filterSelected : 'all';
}

function renderMechanicOptions() {
  const selected = el.responsible.value;
  el.responsible.innerHTML = '<option value="">Selecione o mecânico</option>' + data.mechanics.map((name) => `<option value="${html(name)}">${html(name)}</option>`).join('');
  el.responsible.value = data.mechanics.includes(selected) ? selected : '';
}

function renderWithdrawOptions() {
  const selected = el.withdrawItem.value;
  el.withdrawItem.innerHTML = '';
  if (!data.items.length) {
    el.withdrawItem.innerHTML = '<option value="">Cadastre um item primeiro</option>';
    return;
  }
  data.items.slice().sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).forEach((item) => {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = `${item.name} - ${item.quantity} ${item.unit || 'un'}`;
    el.withdrawItem.appendChild(option);
  });
  if (data.items.some((item) => item.id === selected)) el.withdrawItem.value = selected;
}

function renderWithdrawPreview() {
  const item = data.items.find((entry) => entry.id === el.withdrawItem.value);
  if (!item) {
    el.withdrawPreview.innerHTML = 'Selecione um item para ver a foto e o saldo.';
    return;
  }
  const photo = firstPhoto(item);
  el.withdrawPreview.innerHTML = `
    ${photo ? `<button class="photo-button" data-photo="${html(photo)}" type="button"><img src="${html(photo)}" alt="Foto de ${html(item.name)}"></button>` : ''}
    <div><strong>${html(item.name)}</strong><br><span>Saldo atual: ${Number(item.quantity || 0)} ${html(item.unit || 'un')}</span><br><span>Local: ${html(item.location || '-')}</span></div>
  `;
}

function filteredItems() {
  const term = el.search.value.trim().toLowerCase();
  const status = el.statusFilter.value;
  const category = el.categoryFilter.value;
  return data.items
    .filter((item) => !term || [item.name, item.code, item.location].join(' ').toLowerCase().includes(term))
    .filter((item) => status === 'all' || statusFor(item) === status)
    .filter((item) => category === 'all' || item.category === category)
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
}

function renderStock() {
  const items = filteredItems();
  el.stockTable.innerHTML = items.map((item) => itemRow(item, true)).join('');
  el.stockEmpty.style.display = items.length ? 'none' : 'block';
}

function filteredHistory() {
  const term = el.historySearch.value.trim().toLowerCase();
  const date = el.historyDate.value;
  return data.movements
    .filter((movement) => movement.type === 'saida')
    .filter((movement) => !term || [movement.itemName, movement.responsible, movement.workOrder].join(' ').toLowerCase().includes(term))
    .filter((movement) => !date || String(movement.date).slice(0, 10) === date)
    .slice();
}

function renderHistory() {
  const movements = filteredHistory().reverse();
  el.historyList.innerHTML = movements.map((movement) => {
    const item = data.items.find((entry) => entry.id === movement.itemId);
    return `
      <div class="recent-row">
        ${itemPhoto(item || {})}
        <div><strong>Retirada - ${html(movement.itemName)}</strong><br><span>Quantidade: ${Number(movement.quantity)} un | OS: ${html(movement.workOrder || '-')}</span></div>
        <div><small>${new Date(movement.date).toLocaleString('pt-BR')}</small><br><small>${html(movement.responsible || '-')}</small><br><button class="danger" data-history-delete="${movement.id}" type="button">Excluir</button></div>
      </div>
    `;
  }).join('');
  el.historyEmpty.style.display = movements.length ? 'none' : 'block';
}

function renderCategoryCards() {
  el.categoryCards.innerHTML = data.categories.map((category) => `
    <div class="quick-card">
      ${category.photo ? `<button class="photo-button" data-photo="${html(category.photo)}" type="button"><img class="category-photo" src="${html(category.photo)}" alt="Foto de ${html(category.name)}"></button>` : '<div class="metric-icon">≡</div>'}
      <div><strong>${html(category.name)}</strong><span>${data.items.filter((item) => item.category === category.name).length} itens cadastrados</span></div>
      <button class="danger" data-category-delete="${category.id}" type="button">Remover</button>
    </div>
  `).join('');
}

function renderMechanicList() {
  el.mechanicList.innerHTML = data.mechanics.map((name) => `
    <div class="quick-card">
      <div class="metric-icon">M</div>
      <div><strong>${html(name)}</strong><span>Mecânico cadastrado</span></div>
      <button class="danger" data-mechanic-delete="${html(name)}" type="button">Remover</button>
    </div>
  `).join('');
}

function resetForm() {
  el.itemForm.reset();
  el.editingId.value = '';
  el.quantity.value = 0;
  el.minimum.value = 1;
  el.photos.value = '';
  el.editPhotoStrip.innerHTML = '';
  el.formTitle.textContent = 'Novo item';
}

function readFiles(files) {
  return Promise.all([...files].map((file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  })));
}

async function saveItem(event) {
  event.preventDefault();
  if (!isAdmin()) return;
  const existing = data.items.find((entry) => entry.id === el.editingId.value);
  const newPhotos = el.photos.files.length ? await readFiles(el.photos.files) : [];
  const item = {
    id: el.editingId.value || uid(),
    name: el.name.value.trim(),
    code: el.code.value.trim(),
    category: el.category.value,
    quantity: Number(el.quantity.value || 0),
    minimum: Number(el.minimum.value || 0),
    unit: el.unit.value,
    location: el.location.value.trim(),
    photos: newPhotos.length ? newPhotos : (existing?.photos || [])
  };
  if (!item.name) return;
  const index = data.items.findIndex((entry) => entry.id === item.id);
  if (index >= 0) data.items[index] = item;
  else data.items.push(item);
  showLoading('Salvando...');
  await persist();
  hideLoading();
  resetForm();
  showPage('estoque');
}

function editItem(itemId) {
  if (!isAdmin()) return;
  const item = data.items.find((entry) => entry.id === itemId);
  if (!item) return;
  el.editingId.value = item.id;
  el.name.value = item.name || '';
  el.code.value = item.code || '';
  el.category.value = item.category || data.categories[0]?.name || '';
  el.quantity.value = item.quantity || 0;
  el.minimum.value = item.minimum || 0;
  el.unit.value = item.unit || 'un';
  el.location.value = item.location || '';
  el.photos.value = '';
  el.editPhotoStrip.innerHTML = (item.photos || []).map((photo) => `<button class="photo-button" data-photo="${html(photo)}" type="button"><img src="${html(photo)}" alt="Foto atual"></button>`).join('');
  el.formTitle.textContent = 'Editar item';
  showPage('cadastro');
}

async function deleteItem(itemId) {
  if (!isAdmin()) return;
  const item = data.items.find((entry) => entry.id === itemId);
  if (!item || !confirm(`Excluir "${item.name}"?`)) return;
  data.items = data.items.filter((entry) => entry.id !== itemId);
  showLoading('Salvando...');
  await persist();
  hideLoading();
  render();
}

async function saveWithdrawal(event) {
  event.preventDefault();
  const item = data.items.find((entry) => entry.id === el.withdrawItem.value);
  const qty = Number(el.withdrawQty.value || 0);
  if (!item || qty <= 0) return;
  if (!el.workOrder.value.trim() || !el.responsible.value) {
    alert('Informe a OS e selecione o mecânico.');
    return;
  }
  if (qty > Number(item.quantity || 0)) {
    alert('Quantidade maior que o estoque disponível.');
    return;
  }
  item.quantity = Number(item.quantity || 0) - qty;
  data.movements.push({
    id: uid(),
    itemId: item.id,
    itemName: item.name,
    type: 'saida',
    quantity: qty,
    workOrder: el.workOrder.value.trim(),
    responsible: el.responsible.value,
    reason: el.reason.value.trim(),
    date: new Date().toISOString()
  });
  showLoading('Salvando...');
  await persist();
  hideLoading();
  el.withdrawForm.reset();
  el.withdrawQty.value = 1;
  showPage('dashboard');
}

async function addCategory(event) {
  event.preventDefault();
  if (!isAdmin()) return;
  const name = el.newCategory.value.trim();
  if (!name) return;
  if (data.categories.some((category) => category.name.toLowerCase() === name.toLowerCase())) {
    alert('Esta categoria já existe.');
    return;
  }
  const [photo = ''] = el.newCategoryPhoto.files.length ? await readFiles(el.newCategoryPhoto.files) : [];
  data.categories.push({ id: uid(), name, photo });
  showLoading('Salvando...');
  await persist();
  hideLoading();
  el.categoryForm.reset();
  render();
}

async function deleteCategory(categoryId) {
  if (!isAdmin()) return;
  const category = data.categories.find((entry) => entry.id === categoryId);
  if (!category) return;
  if (data.items.some((item) => item.category === category.name)) {
    alert('Esta categoria tem itens cadastrados. Altere os itens antes de remover.');
    return;
  }
  if (!confirm(`Remover a categoria "${category.name}"?`)) return;
  data.categories = data.categories.filter((entry) => entry.id !== categoryId);
  showLoading('Salvando...');
  await persist();
  hideLoading();
  render();
}

async function addMechanic(event) {
  event.preventDefault();
  if (!isAdmin()) return;
  const name = el.newMechanic.value.trim();
  if (!name) return;
  if (data.mechanics.some((mechanic) => mechanic.toLowerCase() === name.toLowerCase())) {
    alert('Este mecânico já existe.');
    return;
  }
  data.mechanics.push(name);
  showLoading('Salvando...');
  await persist();
  hideLoading();
  el.mechanicForm.reset();
  render();
}

async function deleteMechanic(name) {
  if (!isAdmin()) return;
  if (data.movements.some((movement) => movement.responsible === name)) {
    alert('Este mecânico já possui retiradas no histórico. Exclua ou mantenha o cadastro.');
    return;
  }
  if (!confirm(`Remover o mecânico "${name}"?`)) return;
  data.mechanics = data.mechanics.filter((mechanic) => mechanic !== name);
  showLoading('Salvando...');
  await persist();
  hideLoading();
  render();
}

async function deleteMovement(movementId) {
  if (!isAdmin()) return;
  if (!confirm('Excluir esta retirada do histórico?')) return;
  data.movements = data.movements.filter((movement) => movement.id !== movementId);
  showLoading('Salvando...');
  await persist();
  hideLoading();
  render();
}

async function clearHistory() {
  if (!isAdmin() || !data.movements.length) return;
  if (!confirm('Excluir todo o histórico de retiradas?')) return;
  data.movements = [];
  showLoading('Salvando...');
  await persist();
  hideLoading();
  render();
}

function reportRow(movement) {
  return `<tr><td>${new Date(movement.date).toLocaleString('pt-BR')}</td><td>${html(movement.itemName)}</td><td>${Number(movement.quantity)}</td><td>${html(movement.workOrder || '-')}</td><td>${html(movement.responsible || '-')}</td></tr>`;
}

function printReport(type) {
  if (!isAdmin()) return;
  const withdrawals = filteredHistory();
  const rows = type === 'mechanics'
    ? Object.entries(withdrawals.reduce((groups, movement) => {
      const name = movement.responsible || 'Sem mecânico informado';
      groups[name] = groups[name] || [];
      groups[name].push(movement);
      return groups;
    }, {})).flatMap(([mechanic, list]) => [`<tr><th colspan="5">${html(mechanic)}</th></tr>`, ...list.map(reportRow)]).join('')
    : withdrawals.map(reportRow).join('');
  const title = type === 'mechanics' ? 'Relatório de peças retiradas por mecânico' : 'Relatório de peças retiradas';
  const report = window.open('', '_blank');
  report.document.write(`
    <!doctype html>
    <html><head><title>${title}</title>
    <style>
      body{font-family:Arial,sans-serif;margin:28px;color:#111}
      h1{font-size:22px;margin:0 0 18px}
      table{width:100%;border-collapse:collapse;font-size:13px}
      th,td{border:1px solid #ccc;padding:8px;text-align:left}
      th{background:#d90716;color:#fff}
    </style></head><body>
    <h1>${title}</h1>
    <table>
      <thead><tr><th>Data</th><th>Item</th><th>Quantidade</th><th>OS</th><th>Mecânico</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="5">Nenhuma retirada registrada.</td></tr>'}</tbody>
    </table>
    </body></html>
  `);
  report.document.close();
  report.focus();
  report.print();
}

function exportData() {
  if (!isAdmin()) return;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `backup-cambos-estoque-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

async function importData(file) {
  if (!isAdmin()) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      data = normalizeData(JSON.parse(reader.result));
      showLoading('Importando...');
      await persist();
      hideLoading();
      render();
      alert('Backup importado com sucesso.');
    } catch {
      alert('Não foi possível importar este arquivo.');
    }
  };
  reader.readAsText(file);
}

function openPhoto(src) {
  el.imageModalPhoto.src = src;
  el.imageModal.classList.add('active');
}

function closePhoto() {
  el.imageModal.classList.remove('active');
  el.imageModalPhoto.src = '';
}

function handlePhotoClick(event) {
  const button = event.target.closest('button[data-photo]');
  if (button) openPhoto(button.dataset.photo);
}

// Inicialização
document.querySelectorAll('.nav-icon').forEach((node) => {
  node.innerHTML = icons[node.dataset.icon] || '';
});

document.querySelectorAll('[data-page]').forEach((button) => {
  button.addEventListener('click', () => showPage(button.dataset.page));
});

document.querySelectorAll('[data-goto]').forEach((button) => {
  button.addEventListener('click', () => showPage(button.dataset.goto));
});

el.loginOptions.forEach((button) => {
  button.addEventListener('click', () => {
    selectedLoginRole = button.dataset.loginRole;
    updateLoginMode();
  });
});
el.loginBtn.addEventListener('click', login);
el.adminPassword.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') login();
});
el.logoutBtn.addEventListener('click', logout);
el.itemForm.addEventListener('submit', saveItem);
el.cancelEditBtn.addEventListener('click', resetForm);
el.withdrawForm.addEventListener('submit', saveWithdrawal);
el.withdrawItem.addEventListener('change', renderWithdrawPreview);
el.search.addEventListener('input', renderStock);
el.statusFilter.addEventListener('change', renderStock);
el.categoryFilter.addEventListener('change', renderStock);
el.historySearch.addEventListener('input', renderHistory);
el.historyDate.addEventListener('change', renderHistory);
el.clearHistorySearchBtn.addEventListener('click', () => {
  el.historySearch.value = '';
  el.historyDate.value = '';
  renderHistory();
});
el.stockTable.addEventListener('click', (event) => {
  handlePhotoClick(event);
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  if (button.dataset.action === 'edit') editItem(button.dataset.id);
  if (button.dataset.action === 'delete') deleteItem(button.dataset.id);
});
el.dashboardStock.addEventListener('click', handlePhotoClick);
el.recentList.addEventListener('click', handlePhotoClick);
el.withdrawPreview.addEventListener('click', handlePhotoClick);
el.editPhotoStrip.addEventListener('click', handlePhotoClick);
el.historyList.addEventListener('click', (event) => {
  handlePhotoClick(event);
  const button = event.target.closest('button[data-history-delete]');
  if (button) deleteMovement(button.dataset.historyDelete);
});
el.categoryForm.addEventListener('submit', addCategory);
el.categoryCards.addEventListener('click', (event) => {
  handlePhotoClick(event);
  const button = event.target.closest('button[data-category-delete]');
  if (button) deleteCategory(button.dataset.categoryDelete);
});
el.mechanicForm.addEventListener('submit', addMechanic);
el.mechanicList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-mechanic-delete]');
  if (button) deleteMechanic(button.dataset.mechanicDelete);
});
el.printWithdrawalsBtn.addEventListener('click', () => printReport('withdrawals'));
el.printMechanicsBtn.addEventListener('click', () => printReport('mechanics'));
el.pdfWithdrawalsBtn.addEventListener('click', () => printReport('withdrawals'));
el.clearHistoryBtn.addEventListener('click', clearHistory);
el.exportBtn.addEventListener('click', exportData);
el.importBtn.addEventListener('click', () => el.importFile.click());
el.importFile.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) importData(file);
  event.target.value = '';
});
el.closeImageModal.addEventListener('click', closePhoto);
el.imageModal.addEventListener('click', (event) => {
  if (event.target === el.imageModal) closePhoto();
});

// Carrega dados do Firebase e inicia o app
updateLoginMode();
loadData().then(() => {
  applyRole();
});
