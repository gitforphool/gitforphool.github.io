const $ = id => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = n => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(n);
const button = (label, onClick) => {
  const b = document.createElement('button');
  b.type = 'button';
  if (label) b.textContent = label;
  if (onClick) b.addEventListener('click', onClick);
  return b;
};

const menu = $('menu'), nav = $('nav');
if (menu && nav) menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

/* Pixel companion + flower magic */
const companion = $('companion'), magic = $('magic'), petals = $('petals');
let enabled = true;
try { enabled = sessionStorage.getItem('groveMagic') !== 'off'; } catch (e) {}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let x = 12, y = Math.max(4, innerHeight - 58), tx = x, ty = y, lastPose = 'idle', celebrateUntil = 0;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
function toggleMagic() {
  if (!magic || !companion || !petals) return;
  magic.setAttribute('aria-pressed', String(enabled));
  companion.hidden = !enabled;
  petals.hidden = !enabled;
  try { sessionStorage.setItem('groveMagic', enabled ? 'on' : 'off'); } catch (e) {}
}
if (magic && companion && petals) {
  magic.addEventListener('click', () => { enabled = !enabled; toggleMagic(); });
  toggleMagic();
  function target(px, py) {
    const w = companion.offsetWidth || 28, h = companion.offsetHeight || 50;
    tx = clamp(px + 12, 4, Math.max(4, innerWidth - w - 4));
    ty = clamp(py + 10, 4, Math.max(4, innerHeight - h - 4));
  }
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') target(e.clientX, e.clientY);
  }, { passive: true });
  addEventListener('resize', () => target(tx, ty));
  function frame(now) {
    if (enabled && !reduced.matches) {
      const dx = tx - x, dy = ty - y;
      x += dx * .095; y += dy * .095;
      const pose = now < celebrateUntil ? 'flower' : Math.abs(dx) > 2 ? (dx < 0 ? 'left' : 'right') : 'idle';
      if (pose !== lastPose) {
        companion.src = `assets/${pose}@3x.png`;
        lastPose = pose;
      }
      companion.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  function bloom(px, py) {
    if (!enabled || reduced.matches) return;
    target(px, py);
    celebrateUntil = performance.now() + 650;
    const palette = ['#edb2cc', '#f5d583', '#b4a0e5', '#f0e6d2'];
    for (let i = 0; i < 8; i++) {
      const el = document.createElement('i'), a = i * Math.PI / 4;
      el.className = 'petal';
      el.style.left = px + 'px';
      el.style.top = py + 'px';
      el.style.setProperty('--flower', palette[i % 4]);
      el.style.setProperty('--dx', Math.round(Math.cos(a) * (25 + Math.random() * 45)) + 'px');
      el.style.setProperty('--dy', Math.round(Math.sin(a) * (25 + Math.random() * 45) - 15) + 'px');
      petals.append(el);
      setTimeout(() => el.remove(), 900);
    }
  }
  document.addEventListener('click', e => {
    if (!enabled) return;
    if (e.detail === 0) {
      const r = e.target.getBoundingClientRect();
      bloom(r.x + r.width / 2, r.y + r.height / 2);
    } else bloom(e.clientX, e.clientY);
  });
}

/* Decorative floaters */
all('.floaty').forEach((el, i) => {
  el.style.animationDelay = `${(i % 5) * -1.2}s`;
});

/* Analytics demo: monthly revenue trend and mix */
if ($('revenue-chart')) {
  const months = GROVE.analytics.revenue.months;
  const series = GROVE.analytics.revenue.series;
  const totals = months.map((_, i) => Object.values(series).reduce((sum, arr) => sum + arr[i], 0));
  const max = Math.ceil(Math.max(...totals)/100000)*100000, min = 0;
  const points = totals.map((v, i) => {
    const x = 74 + i * ((560 - 74) / (months.length - 1));
    const y = 200 - (v / max) * 165;
    return [x, y];
  });
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 600 230');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Monthly revenue trend over six months');
  for (let i = 0; i <= 4; i++) {
    const y = 35 + i * 165/4;
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', '74'); line.setAttribute('x2', '560');
    line.setAttribute('y1', y); line.setAttribute('y2', y);
    line.setAttribute('stroke', '#d9d5bf');
    svg.append(line);
    const t=document.createElementNS(ns,'text');t.setAttribute('x','66');t.setAttribute('y',y+4);t.setAttribute('text-anchor','end');t.setAttribute('font-size','11');t.setAttribute('fill','#657169');t.textContent='£'+Math.round(max*(1-i/4)/1000)+'k';svg.append(t);
  }
  const poly = document.createElementNS(ns, 'polyline');
  poly.setAttribute('fill', 'none'); poly.setAttribute('stroke', '#567c6d'); poly.setAttribute('stroke-width', '4');
  poly.setAttribute('points', points.map(p => p.join(',')).join(' '));
  svg.append(poly);
  points.forEach((p, i) => {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]); c.setAttribute('r', '5'); c.setAttribute('fill', '#e3bd79');
    svg.append(c);
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', p[0]); t.setAttribute('y', '220'); t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-size', '12'); t.setAttribute('fill', '#657169'); t.textContent = months[i];
    svg.append(t);
  });
  $('revenue-chart').append(svg);
  const mix = $('revenue-mix');
  const totalLatest = Object.values(series).reduce((sum, arr) => sum + arr[arr.length - 1], 0);
  Object.entries(series).forEach(([name, arr], i) => {
    const latest = arr[arr.length - 1];
    const row = document.createElement('button');
    row.type = 'button'; row.className = 'barrow';
    const label = document.createElement('span'); label.textContent = name;
    const track = document.createElement('span'); track.className = 'track';
    const fill = document.createElement('span'); fill.className = 'fill';
    fill.style.width = `${(latest / totalLatest) * 100}%`;
    fill.style.background = ['#567c6d', '#749788', '#9bb4a3', '#c7c3a2', '#d9b36a'][i];
    track.append(fill);
    const value = document.createElement('span'); value.className = 'barvalue'; value.textContent = money(latest);
    row.append(label, track, value);
    row.addEventListener('click', () => {
      $('revenue-note').textContent = `${name} contributes ${((latest / totalLatest) * 100).toFixed(1)}% of the latest-month revenue mix in this demo dataset.`;
      all('button', mix).forEach(b => b.setAttribute('aria-pressed', String(b === row)));
    });
    mix.append(row);
  });
  mix.querySelector('button')?.dispatchEvent(new Event('click'));
  $('revenue-total').textContent = money(totalLatest);
}

/* Bottlenecks */
if ($('bottleneck-bars')) {
  const rows = GROVE.analytics.bottlenecks.rows;
  const maxH = Math.max(...rows.map(r => r[1]));
  rows.forEach((r, i) => {
    const row = document.createElement('button'); row.type = 'button'; row.className = 'barrow';
    const label = document.createElement('span'); label.textContent = r[0];
    const track = document.createElement('span'); track.className = 'track';
    const fill = document.createElement('span'); fill.className = 'fill';
    fill.style.width = `${(r[1] / maxH) * 100}%`;
    fill.style.background = r[2] > 20 ? '#c38d63' : '#73968a';
    track.append(fill);
    const value = document.createElement('span'); value.className = 'barvalue'; value.textContent = `${r[1]}h`;
    row.append(label, track, value);
    row.addEventListener('click', () => {
      $('bottleneck-note').textContent = `${r[0]} averages ${r[1]} cycle hours with ${r[2]}% of items delayed. Primary owner in this model: ${r[3]}.`;
      all('button', $('bottleneck-bars')).forEach(b => b.setAttribute('aria-pressed', String(b === row)));
    });
    $('bottleneck-bars').append(row);
  });
  $('bottleneck-bars').querySelector('button')?.dispatchEvent(new Event('click'));
}

/* Supply chain lane comparison */
if ($('supply-table')) {
  const tb = $('supply-table');
  GROVE.analytics.supply.rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<th scope="row"><button type="button" class="lane-select">${r[0]}</button></th><td>${r[1]}%</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td>`;
    tr.addEventListener('click', () => {
      $('supply-note').textContent = `${r[0]} has OTIF ${r[1]}%, average delay ${r[2]} days and cost index ${r[3]} in this sample dataset.`;
      all('tr', tb).forEach(x => x.classList.toggle('active', x === tr));
    });
    tb.append(tr);
  });
  tb.querySelector('tr')?.dispatchEvent(new Event('click'));
}

/* Performance scorecard */
if ($('perf-cards')) {
  const wrap = $('perf-cards');
  GROVE.analytics.performance.rows.forEach(r => {
    const div = document.createElement('div');
    div.innerHTML = `<span>${r[0]}</span><strong>${r[1]}${r[3]}</strong><small>Target ${r[2]}${r[3]}</small>`;
    const good = (r[3] === '%') ? r[1] >= r[2] : r[1] <= r[2];
    div.className = good ? 'kpi good' : 'kpi warn';
    wrap.append(div);
  });
}

/* Product demo */
if ($('product-bars')) {
  const rows = GROVE.analytics.product.rows;
  const maxRev = Math.max(...rows.map(r => r[1]));
  rows.forEach(r => {
    const row = document.createElement('button'); row.type = 'button'; row.className = 'barrow';
    const label = document.createElement('span'); label.textContent = r[0];
    const track = document.createElement('span'); track.className = 'track';
    const fill = document.createElement('span'); fill.className = 'fill';
    fill.style.width = `${(r[1] / maxRev) * 100}%`;
    track.append(fill);
    const value = document.createElement('span'); value.className = 'barvalue'; value.textContent = money(r[1]);
    row.append(label, track, value);
    row.addEventListener('click', () => {
      $('product-note').textContent = `${r[0]} generates ${money(r[1])} revenue with ${r[2]}% gross margin and ${r[3]}% return rate in this portfolio demo.`;
      all('button', $('product-bars')).forEach(b => b.setAttribute('aria-pressed', String(b === row)));
    });
    $('product-bars').append(row);
  });
  $('product-bars').querySelector('button')?.dispatchEvent(new Event('click'));
}

/* Birds */
if ($('birds')) {
  const groups = GROVE.birds.groups, colors = ['#6c968c', '#d4b16f', '#aaa0ce'];
  const total = groups.reduce((s, g) => s + g[1], 0);
  let start = 0;
  const stops = groups.map((g, i) => {
    const end = start + g[1] / total * 100;
    const stop = `${colors[i]} ${start}% ${end}%`;
    start = end;
    return stop;
  });
  $('bird-donut').style.background = `conic-gradient(${stops.join(',')})`;
  const strong = document.createElement('strong');
  $('bird-donut').append(strong);
  const opts = $('bird-options');
  function pick(i) {
    strong.textContent = groups[i][1] + '%';
    $('bird-insight').textContent = `${groups[i][0]} accounted for ${groups[i][1]}% of the reported species categories in this winter survey.`;
    all('button', opts).forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  }
  groups.forEach((g, i) => opts.append(button(g[0], () => pick(i))));
  pick(0);
}

/* Crops */
if ($('crops')) {
  const rows = GROVE.crops.rows; let metric = 'income', selected = 0;
  const bars = $('crop-bars');
  function details() {
    const r = rows[selected];
    $('crop-detail').textContent = `${r[0]} · Net income ₹${r[1]}–${r[2]} thousand/acre · Water ${r[3]}–${r[4]} m³ · Gestation ${r[5]}.`;
    all('button', bars).forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)));
  }
  function render() {
    const idx = metric === 'income' ? 1 : 3;
    const max = Math.max(...rows.map(r => (r[idx] + r[idx + 1]) / 2));
    $('crop-title').textContent = metric === 'income' ? 'Net income (₹ thousands per acre)' : 'Water use (m³, reported range midpoint)';
    bars.replaceChildren();
    rows.forEach((r, i) => {
      const mid = (r[idx] + r[idx + 1]) / 2, b = button('', () => { selected = i; details(); });
      b.className = 'barrow';
      const name = document.createElement('span'); name.textContent = r[0];
      const track = document.createElement('span'); track.className = 'track';
      const fill = document.createElement('span'); fill.className = 'fill';
      fill.style.width = (mid / max * 100) + '%';
      track.append(fill);
      const value = document.createElement('span'); value.className = 'barvalue'; value.textContent = mid.toLocaleString('en-GB');
      b.append(name, track, value);
      b.setAttribute('aria-label', `${r[0]} midpoint ${mid}`);
      bars.append(b);
    });
    details();
  }
  all('[data-metric]').forEach(b => b.addEventListener('click', () => {
    metric = b.dataset.metric;
    all('[data-metric]').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
    render();
  }));
  render();
}

/* Contact form: open mail client */
if ($('contact-form')) {
  $('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('senderName').value.trim();
    const email = $('senderEmail').value.trim();
    const message = $('senderMessage').value.trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || 'website visitor'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    location.href = `mailto:sdipti.ds16@gmail.com?subject=${subject}&body=${body}`;
  });
}

/* Additional interactive portfolio models. All inputs are synthetic. */
function metricCards(container, items) {
  container.replaceChildren(...items.map(([label,value])=>{
    const card=document.createElement('div'), caption=document.createElement('span'), number=document.createElement('strong');
    caption.textContent=label; number.textContent=value; card.append(caption,number); return card;
  }));
}
if ($('orders')) {
  const ids=['orders','price','cost','delay'];
  function updateProfit(){
    const [n,p,c,d]=ids.map(id=>Number($(id).value));
    ids.forEach(id=>$(id+'-v').textContent=$(id).value+(id==='delay'?'%':''));
    const revenue=n*p, variable=n*c, delayCost=n*d/100*15, cost=variable+12000+delayCost, profit=revenue-cost;
    metricCards($('scenario-metrics'),[['Revenue',money(revenue)],['Operating cost',money(cost)],['Operating profit',money(profit)],['Operating margin',(profit/revenue*100).toFixed(1)+'%']]);
    $('scenario-note').textContent=`Delay-related costs: ${money(delayCost)}. ${profit>=0?'This scenario generates an operating profit.':'This scenario generates an operating loss.'} Tax and financing costs are excluded.`;
  }
  ids.forEach(id=>$(id).addEventListener('input',updateProfit)); updateProfit();
}
if ($('funnel-options')) {
  const data=GROVE.analytics.funnel, stages=['Visitors','Product views','Add to cart','Checkout','Purchases'];
  function updateFunnel(device){
    const rows=device==='All devices'?stages.map((_,i)=>Object.values(data).reduce((s,r)=>s+r[i],0)):data[device];
    const rate=rows[4]/rows[0]*100, drops=rows.slice(1).map((v,i)=>100*(rows[i]-v)/rows[i]);
    const worst=drops.indexOf(Math.max(...drops));
    $('funnel-bars').replaceChildren(...rows.map((v,i)=>{const el=document.createElement('div');el.className='funnel-bar';const l=document.createElement('span'), t=document.createElement('span'), f=document.createElement('span'), r=document.createElement('span');l.textContent=stages[i];t.className='track';f.className='fill';f.style.width=(v/rows[0]*100)+'%';r.className='barvalue';r.textContent=v.toLocaleString('en-GB');t.append(f);el.append(l,t,r);return el;}));
    metricCards($('funnel-metrics'),[['Purchases',rows[4].toLocaleString('en-GB')],['Conversion rate',rate.toFixed(1)+'%']]);
    $('funnel-note').textContent=`Largest proportional drop-off: ${stages[worst]} → ${stages[worst+1]} (${drops[worst].toFixed(1)}%). Investigate friction here before deciding on changes.`;
    all('button',$('funnel-options')).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===device)));
  }
  ['All devices',...Object.keys(data)].forEach(d=>$('funnel-options').append(button(d,()=>updateFunnel(d))));updateFunnel('All devices');
}

/* Keep decorative frame animations in sync with the existing Magic button. */
(function(){const btn=document.getElementById('magic');if(!btn)return;const sync=()=>document.body.classList.toggle('motion-paused',btn.getAttribute('aria-pressed')==='false');sync();new MutationObserver(sync).observe(btn,{attributes:true,attributeFilter:['aria-pressed']});})();
