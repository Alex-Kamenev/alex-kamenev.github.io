import {loadSnapshot} from './data.mjs';
import {marketPlaces} from './model.mjs';
import {rankLeases} from './rank.mjs';
import {study} from './config.mjs';
import {storefrontHref} from './session.mjs';

const report = document.getElementById('release-report');

function drawRanks(leases) {
  const table = document.createElement('table');
  table.createCaption().textContent = `Example settings · Coffee shop · ${study.defaultRadius} mi radius · ${study.defaultBudget.toLocaleString('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 0})}/mo base rent`;
  const labels = table.createTHead().insertRow();
  for (const text of ['Storefront', 'Map fit and rent', 'With Google search interest', 'With travel access too']) {
    const label = document.createElement('th');
    label.scope = 'col';
    label.textContent = text;
    labels.append(label);
  }
  const body = table.createTBody();
  for (const lease of leases) {
    const row = body.insertRow();
    const title = document.createElement('th');
    title.scope = 'row';
    const link = document.createElement('a');
    link.href = storefrontHref(lease.id, 'selection');
    link.textContent = lease.name;
    title.append(link);
    row.append(title);
    for (const value of [lease.before, lease.after, lease.finalRank]) row.insertCell().textContent = String(value);
  }
  document.getElementById('rank-proof').replaceChildren(table);
}

/** Verify this served release and recalculate its public example with the shared model. */
async function checkRelease() {
  const {places, market, trends, access, unavailable} = await loadSnapshot();
  if (unavailable.length) {
    report.textContent = `The full data check is incomplete. ${unavailable.length} files are unavailable. The map and rent comparison can still use the remaining data.`;
    return;
  }
  const result = rankLeases({catalog: market, places: marketPlaces(places.records, study.defaultCategory),
    radius: study.defaultRadius, bounds: places.bounds, budget: study.defaultBudget, search: trends[study.defaultCategory], access: access.sites});
  const without = result.ranked.find(lease => lease.before === 1);
  const withSearch = result.ranked.find(lease => lease.after === 1);
  if (!without || !withSearch || !result.useSearch || !result.useAccess) throw new Error('Default comparison is incomplete.');
  report.textContent = without.id === withSearch.id ? `${without.name} leads on map fit and rent and stays first when Google search interest is included.` :
    `${without.name} starts first. Including Google search interest by city moves ${withSearch.name} into first place.`;
  drawRanks(result.ranked);
}

checkRelease().catch(() => { report.textContent = 'The browser couldn’t check this release. Reload and try again.'; });
