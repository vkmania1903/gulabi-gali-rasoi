'use strict';
const MENU = [
  { cat: 'Chaat', name: 'Dilli Papdi Chaat', veg: true, price: 220, spice: 2, moods: ['teekha', 'halka'], desc: 'Crisp papdi, chilled dahi, tamarind and green chutney, pomegranate.' },
  { cat: 'Chaat', name: 'Aloo Tikki Chole', veg: true, price: 240, spice: 2, moods: ['bharpet', 'teekha'], desc: 'Griddled potato patties over spiced chickpeas, finished with ginger.' },
  { cat: 'Chaat', name: 'Dahi Bhalla', veg: true, price: 200, spice: 1, moods: ['halka'], desc: 'Soft lentil dumplings in whipped curd with roasted cumin.' },
  { cat: 'Chaat', name: 'Bedmi Puri and Aloo', veg: true, price: 260, spice: 2, moods: ['bharpet'], desc: 'Two spiced puris with a tangy, hing-scented potato curry.' },
  { cat: 'Kebab', name: 'Galouti Kebab', veg: false, price: 520, spice: 2, moods: ['bharpet'], desc: 'Minced mutton that melts on the tongue, served on ulte tawa parathas.' },
  { cat: 'Kebab', name: 'Tangdi Kebab', veg: false, price: 480, spice: 3, moods: ['teekha'], desc: 'Chicken drumsticks marinated in yoghurt and red chilli, cooked in the tandoor.' },
  { cat: 'Kebab', name: 'Subz Seekh', veg: true, price: 380, spice: 2, moods: ['halka'], desc: 'Seasonal vegetables and paneer on skewers, charred over coal.' },
  { cat: 'Kebab', name: 'Achari Paneer Tikka', veg: true, price: 360, spice: 3, moods: ['teekha'], desc: 'Paneer in a pickle-spice marinade, with mint chutney.' },
  { cat: 'Mains', name: 'Nihari Gosht', veg: false, price: 640, spice: 3, moods: ['bharpet', 'teekha'], desc: 'Slow-cooked mutton shank for 14 hours, served with a khameeri roti.' },
  { cat: 'Mains', name: 'Murgh Makhani', veg: false, price: 540, spice: 1, moods: ['bharpet'], desc: 'Tandoori chicken in a tomato and butter gravy, finished with kasuri methi.' },
  { cat: 'Mains', name: 'Dal Haveli', veg: true, price: 360, spice: 1, moods: ['halka', 'bharpet'], desc: 'Black lentils simmered overnight with butter and cream.' },
  { cat: 'Mains', name: 'Paneer Lahori', veg: true, price: 420, spice: 3, moods: ['teekha'], desc: 'Paneer in a bold onion, ginger and green chilli masala.' },
  { cat: 'Meetha', name: 'Daulat ki Chaat', veg: true, price: 280, spice: 0, moods: ['meetha', 'halka'], desc: 'A winter-only foam of milk, saffron and khoya, topped with pistachio. Served until February.' },
  { cat: 'Meetha', name: 'Jalebi with Rabri', veg: true, price: 260, spice: 0, moods: ['meetha'], desc: 'Hot saffron jalebis with thickened, chilled rabri.' },
  { cat: 'Meetha', name: 'Shahi Tukda', veg: true, price: 280, spice: 0, moods: ['meetha', 'bharpet'], desc: 'Ghee-fried bread soaked in sugar syrup, topped with rabri and nuts.' },
  { cat: 'Meetha', name: 'Kulfi Falooda', veg: true, price: 300, spice: 0, moods: ['meetha', 'halka'], desc: 'Pistachio kulfi, rose syrup, falooda noodles and basil seeds.' }
];
const CATS = ['All', ...new Set(MENU.map(d => d.cat))];
const $ = id => document.getElementById(id);
let cat = 'All', lastPick = null;

/* Menu */
function renderTabs() {
  const box = $('tabs');
  box.innerHTML = '';
  CATS.forEach(c => {
    const b = document.createElement('button');
    b.textContent = c;
    b.setAttribute('aria-pressed', c === cat);
    b.addEventListener('click', () => { cat = c; renderTabs(); renderMenu(); });
    box.appendChild(b);
  });
}
function renderMenu(highlight) {
  const list = $('dishes'), veg = $('vegOnly').checked;
  list.innerHTML = '';
  const items = MENU.filter(d => (cat === 'All' || d.cat === cat) && (!veg || d.veg));
  items.forEach(d => {
    const li = document.createElement('li');
    li.innerHTML = '<div class="line"><span class="mark' + (d.veg ? '' : ' nv') + '" title="' + (d.veg ? 'Vegetarian' : 'Non-vegetarian') + '"></span><h3></h3><span class="dots"></span><span class="price"></span></div><p></p>';
    li.querySelector('h3').textContent = d.name;
    li.querySelector('.price').textContent = '₹' + d.price;
    li.querySelector('p').textContent = d.desc + (d.spice >= 3 ? ' Spicy.' : '');
    if (d.name === highlight) { li.classList.add('flash'); li.id = 'hl'; }
    list.appendChild(li);
  });
  if (!items.length) list.innerHTML = '<li>No dishes match. Turn off the vegetarian filter or choose another section.</li>';
}
$('vegOnly').addEventListener('change', () => renderMenu());

/* Mood picker */
document.querySelectorAll('.moods button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.moods button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    const pool = MENU.filter(d => d.moods.includes(btn.dataset.mood) && d.name !== lastPick);
    const d = pool[Math.floor(Math.random() * pool.length)];
    lastPick = d.name;
    const box = $('pick');
    box.innerHTML = '<h3></h3><p></p><p class="price"></p><button type="button">Show it on the menu</button>';
    box.querySelector('h3').textContent = d.name;
    box.querySelectorAll('p')[0].textContent = d.desc;
    box.querySelector('.price').textContent = '₹' + d.price;
    box.querySelector('button').addEventListener('click', () => {
      cat = d.cat; $('vegOnly').checked = false;
      renderTabs(); renderMenu(d.name);
      $('hl').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
});

/* Mobile nav */
const burger = document.querySelector('.burger'), nav = $('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });

/* Reservation */
const pad = n => String(n).padStart(2, '0');
const todayStr = () => { const t = new Date(); return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate()); };
function fillTimes() {
  const sel = $('time'), now = new Date(), isToday = $('date').value === todayStr();
  sel.innerHTML = '';
  for (let m = 12 * 60; m <= 22 * 60 + 30; m += 30) {
    if (isToday && m <= now.getHours() * 60 + now.getMinutes() + 30) continue;
    const h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 || 12;
    const o = document.createElement('option');
    o.value = pad(h) + ':' + pad(mm);
    o.textContent = h12 + ':' + pad(mm) + (h < 12 ? ' am' : ' pm');
    sel.appendChild(o);
  }
  if (!sel.options.length) sel.innerHTML = '<option value="">No slots left today</option>';
}
for (let g = 1; g <= 8; g++) { const o = document.createElement('option'); o.value = g; o.textContent = g + (g === 1 ? ' guest' : ' guests'); $('guests').appendChild(o); }
$('date').min = $('date').value = todayStr();
$('date').addEventListener('change', fillTimes);
fillTimes();

$('form').addEventListener('submit', e => {
  e.preventDefault();
  const err = $('error'), done = $('done');
  const name = $('name').value.trim(), phone = $('phone').value.replace(/[\s-]/g, '').replace(/^(\+91|0)/, '');
  done.hidden = true;
  if (name.length < 2) return void (err.textContent = 'Enter your name.');
  if (!/^[6-9]\d{9}$/.test(phone)) return void (err.textContent = 'Enter a valid 10-digit Indian mobile number.');
  if (!$('date').value || $('date').value < todayStr()) return void (err.textContent = 'Choose today or a later date.');
  if (!$('time').value) return void (err.textContent = 'No slots are left on this date. Choose another day.');
  err.textContent = '';
  const when = new Date($('date').value + 'T' + $('time').value);
  const code = 'GG' + Math.floor(1000 + Math.random() * 9000);
  done.textContent = name + ', your request is in: ' + $('guests').value + ' guest(s) on ' +
    when.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + ' at ' +
    when.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }) +
    '. Reference ' + code + '. We will call ' + phone + ' to confirm.';
  done.hidden = false;
  done.focus();
});

$('year').textContent = new Date().getFullYear();
renderTabs(); renderMenu();
