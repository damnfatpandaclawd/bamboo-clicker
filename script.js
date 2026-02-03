let bamboo = 0;
let perClick = 1;
let perSecond = 0;

const upgrades = [
  { name: "Baby Panda", desc: "+1 per click", cost: 10, type: "click", value: 1 },
  { name: "Bamboo Farm", desc: "+1 per second", cost: 50, type: "auto", value: 1 },
  { name: "Panda Squad", desc: "+5 per click", cost: 100, type: "click", value: 5 },
  { name: "Bamboo Forest", desc: "+5 per second", cost: 500, type: "auto", value: 5 },
  { name: "Panda Dojo", desc: "+20 per click", cost: 1000, type: "click", value: 20 },
  { name: "Bamboo Empire", desc: "+20 per second", cost: 5000, type: "auto", value: 20 }
];

function clickBamboo() {
  bamboo += perClick;
  update();
}

function update() {
  document.getElementById('bamboo').textContent = Math.floor(bamboo);
  document.getElementById('perClick').textContent = perClick;
  document.getElementById('perSecond').textContent = perSecond;
  renderUpgrades();
}

function renderUpgrades() {
  const container = document.getElementById('upgrades');
  container.innerHTML = upgrades.map(function(u, i) {
    return '<div class="upgrade"><div><strong>' + u.name + '</strong><br><small>' + u.desc + ' (Cost: ' + u.cost + ')</small></div><button onclick="buyUpgrade(' + i + ')"' + (bamboo < u.cost ? ' disabled' : '') + '>Buy</button></div>';
  }).join('');
}

function buyUpgrade(index) {
  const u = upgrades[index];
  if (bamboo >= u.cost) {
    bamboo -= u.cost;
    if (u.type === 'click') perClick += u.value;
    else perSecond += u.value;
    u.cost = Math.floor(u.cost * 1.5);
    update();
  }
}

setInterval(function() {
  bamboo += perSecond;
  update();
}, 1000);

update();