'use strict';

/* Renders the model catalogue from models.json. No tracking, no external calls. */

function formatBytes(bytes) {
  if (!bytes) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  const power = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  return (bytes / 1024 ** power).toFixed(power ? 1 : 0) + ' ' + units[power];
}

async function loadModels() {
  const container = document.getElementById('modelCards');
  try {
    const response = await fetch('models.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const catalogue = await response.json();
    container.innerHTML = '';
    for (const model of catalogue.models) {
      const card = document.createElement('article');
      card.className = 'model-card';

      const head = document.createElement('div');
      head.className = 'model-card-head';
      const title = document.createElement('h2');
      title.textContent = model.name;
      const version = document.createElement('span');
      version.className = 'pill';
      version.textContent = 'v' + model.version;
      head.append(title, version);

      const description = document.createElement('p');
      description.className = 'muted';
      description.textContent = model.description || '';

      const meta = document.createElement('dl');
      meta.className = 'model-meta';
      const rows = [
        ['Download size', formatBytes(model.size)],
        ['Hardware', model.hardware],
        ['Capabilities', (model.capabilities || []).join(' · ')],
        ['Checksum', model.sha256 ? model.sha256.slice(0, 16) + '…' : ''],
      ];
      for (const [label, value] of rows) {
        if (!value) continue;
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        meta.append(dt, dd);
      }

      const actions = document.createElement('div');
      actions.className = 'model-card-actions';
      const download = document.createElement('a');
      download.className = 'btn btn-primary';
      download.href = model.download_url;
      download.textContent = 'Download model ↓';
      const release = document.createElement('a');
      release.className = 'btn btn-secondary';
      release.href = model.release_url || 'https://github.com/itsfrogousofficial/AstraAI/releases';
      release.target = '_blank';
      release.rel = 'noopener';
      release.textContent = 'GitHub release ↗';
      actions.append(download, release);

      card.append(head, description, meta, actions);
      container.append(card);
    }
  } catch (error) {
    container.innerHTML = '';
    const message = document.createElement('p');
    message.className = 'muted';
    message.textContent = 'Could not load the model catalogue (' + error.message + '). Use the GitHub releases page instead.';
    container.append(message);
  }
}

loadModels();
