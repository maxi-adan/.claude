#!/usr/bin/env node
/**
 * Descarga la carpeta .claude/ del repo claude-sdd al directorio actual.
 * Uso: node setup.js  (ejecutar desde la raíz del microfront)
 *
 * Requiere: GITHUB_PERSONAL_ACCESS_TOKEN en el entorno (si el repo es privado)
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const REPO = 'maxi-adan/claude-sdd';
const BRANCH = 'main';
const SOURCE = '.claude';
const EXCLUDE = ['settings.local.json'];

const TOKEN = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;

function get(url) {
  return new Promise((resolve, reject) => {
    const opts = {
      headers: {
        'User-Agent': 'maxi-claude-setup',
        'Accept': 'application/vnd.github.v3+json',
        ...(TOKEN ? { Authorization: `token ${TOKEN}` } : {}),
      },
    };
    https.get(url, opts, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const body = Buffer.concat(chunks).toString();
        if (res.statusCode >= 400) {
          return reject(new Error(`HTTP ${res.statusCode} en ${url}\n${body.slice(0, 300)}`));
        }
        try { resolve(JSON.parse(body)); }
        catch (e) { reject(new Error(`Respuesta inválida de GitHub: ${body.slice(0, 200)}`)); }
      });
    }).on('error', reject);
  });
}

async function getFiles() {
  const data = await get(
    `https://api.github.com/repos/${REPO}/git/trees/${BRANCH}?recursive=1`
  );
  return data.tree.filter(
    n => n.type === 'blob'
      && n.path.startsWith(`${SOURCE}/`)
      && !EXCLUDE.some(ex => n.path.endsWith(ex))
  );
}

async function downloadFile(filePath) {
  const data = await get(
    `https://api.github.com/repos/${REPO}/contents/${filePath}?ref=${BRANCH}`
  );
  return Buffer.from(data.content, 'base64');
}

async function main() {
  if (!TOKEN) {
    console.warn('⚠  GITHUB_PERSONAL_ACCESS_TOKEN no encontrado. Solo funciona con repos públicos.\n');
  }

  console.log(`Descargando ${SOURCE}/ desde github.com/${REPO} [${BRANCH}]...\n`);

  const files = await getFiles();

  if (files.length === 0) {
    console.log('No se encontraron archivos en .claude/');
    return;
  }

  for (const file of files) {
    const dest = path.join(process.cwd(), file.path);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const content = await downloadFile(file.path);
    fs.writeFileSync(dest, content);
    console.log(`  + ${file.path}`);
  }

  console.log(`\nListo! .claude/ instalado en:\n  ${process.cwd()}`);
  console.log('\nPróximo paso: agrega tu token en .claude/settings.local.json');
}

main().catch(err => {
  console.error('\nError:', err.message);
  if (!TOKEN) {
    console.error('Tip: exporta tu token antes de correr el script:');
    console.error('  $env:GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."  (PowerShell)');
    console.error('  export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."  (bash)');
  }
  process.exit(1);
});
