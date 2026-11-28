const get = (id) => document.getElementById(id);
const menus = {
  truck: [{ name: '烤飯糰', price: 45 }, { name: '冷泡茶', price: 35 }],
  table: [{ name: '示範湯品', price: 75 }, { name: '季節小菜', price: 40 }],
  takeout: [{ name: '示範便當', price: 110 }, { name: '無糖茶', price: 30 }]
};
const orderLabels = { truck: '餐車取餐號', table: '桌號 T03 · 模擬單號', takeout: '外帶取餐號' };
const cart = new Map();
let orderNumber = 1;

function renderCart() {
  const list = document.createElement('ul');
  let amount = 0;
  for (const [item, quantity] of cart) {
    const line = document.createElement('li');
    line.textContent = item.name + ' × ' + quantity;
    amount += item.price * quantity;
    list.append(line);
  }
  get('cart').replaceChildren(cart.size ? list : '尚未加入餐點。');
  get('total').textContent = '展示合計 NT$ ' + amount;
  get('checkout').disabled = cart.size === 0;
  get('reset-cart').disabled = cart.size === 0;
}

function setupMenu() {
  cart.clear();
  get('order-status').textContent = '';
  const buttons = menus[get('mode').value].map((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn outline';
    button.textContent = '加入' + item.name + ' · NT$ ' + item.price;
    button.addEventListener('click', () => {
      cart.set(item, (cart.get(item) || 0) + 1);
      renderCart();
    });
    return button;
  });
  get('menu-items').replaceChildren(...buttons);
  renderCart();
}

get('mode').addEventListener('change', setupMenu);
get('checkout').addEventListener('click', () => {
  const order = 'DEMO-' + String(orderNumber++).padStart(3, '0');
  const description = [...cart].map(([item, qty]) => item.name + ' × ' + qty).join('、');
  get('order-status').textContent = orderLabels[get('mode').value] + ' ' + order + '｜' + description + '｜此單據僅供展示。';
  cart.clear();
  renderCart();
  get('mode').focus({ preventScroll: true });
});
get('reset-cart').addEventListener('click', () => {
  cart.clear();
  get('order-status').textContent = '已清空購物車。';
  renderCart();
  get('mode').focus({ preventScroll: true });
});
setupMenu();

get('preview-course').addEventListener('click', () => {
  get('course-status').textContent = get('course').value + '｜示範場次 09:00｜狀態：預約摘要已產生。';
});
get('course').addEventListener('change', () => {
  get('course-status').textContent = '請產生所選課程的預約摘要。';
});

const seed = [
  { id: '021', group: 'OPEN', laps: 3, time: 252 },
  { id: '052', group: 'OPEN', laps: 3, time: 261 },
  { id: '107', group: 'NOVICE', laps: 3, time: 280 },
  { id: '113', group: 'NOVICE', laps: 2, time: 186 }
];
let riders = seed.map((rider) => ({ ...rider }));
let passage = 0;
const formatTime = (seconds) => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');

function renderRace() {
  const group = get('group').value;
  const standings = riders.filter((rider) => group === 'all' || rider.group === group);
  standings.sort((first, second) => second.laps - first.laps || first.time - second.time || first.id.localeCompare(second.id));
  const rows = standings.map((rider, index) => {
    const row = document.createElement('tr');
    for (const value of [index + 1, rider.id, rider.group, rider.laps, formatTime(rider.time)]) {
      row.insertCell().textContent = value;
    }
    return row;
  });
  get('leaderboard').replaceChildren(...rows);
}
get('group').addEventListener('change', () => {
  get('race-status').textContent = '';
  renderRace();
});
get('tick').addEventListener('click', () => {
  const group = get('group').value;
  const pool = riders.filter((rider) => group === 'all' || rider.group === group);
  const rider = pool[passage % pool.length];
  rider.laps++;
  rider.time += 80 + (passage % 7) * 2;
  passage++;
  renderRace();
  get('race-status').textContent = '車號 ' + rider.id + ' 通過計時點，已完成 ' + rider.laps + ' 圈。';
});
get('reset-race').addEventListener('click', () => {
  passage = 0;
  riders = seed.map((rider) => ({ ...rider }));
  renderRace();
  get('race-status').textContent = '已重設模擬成績。';
});
renderRace();

get('quote').addEventListener('submit', (event) => {
  event.preventDefault();
  const sku = get('sku');
  const quantity = get('qty').valueAsNumber;
  const amount = new Intl.NumberFormat('zh-TW').format(Number(sku.value) * quantity);
  get('quote-status').textContent = sku.selectedOptions[0].textContent + ' × ' + quantity + '｜展示合計 NT$ ' + amount;
});
