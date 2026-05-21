# Maxi – Scripts & AI Tools

## Qué es este proyecto

Repositorio de scripts de automatización y herramientas de IA para el equipo de desarrollo de Maxi.
Combina utilidades internas (generadores, CI/CD) con agentes y comandos MCP basados en Claude.

## Arquitectura frontend de Maxi

- **Framework**: Single-SPA (micro-frontends)
- **Organización**: `@maxi/<nombre-microfront>`
- **Stack**: React 17, Webpack 5, Babel, Jest, ESLint, Husky
- **Patrón de nombres**: `maxi-<projectName>.<REACT_APP_HASH>.js`

## Contenido actual

| Carpeta | Descripción |
|---|---|
| `.claude/scripts/` | Scripts Node.js ejecutables |
| `.claude/commands/` | Slash commands de Claude Code |
| `.claude/agents/` | Definiciones de agentes Claude |
| `.claude/mcp/` | Documentación de servidores MCP |

### Scripts disponibles
- `create-microfront.js` — Genera un microfront Single-SPA estándar de Maxi (pregunta nombre y puerto)

### Slash commands
- `/create-microfront` — Ejecuta el generador de microfronts

## MCP Servers configurados

- **github** — `ghcr.io/github/github-mcp-server` via Docker. Permite crear repos, leer archivos, gestionar issues y PRs.

## GitHub API — acceso directo sin Docker

El MCP de GitHub requiere Docker activo. Si no está disponible, usar la API de GitHub directamente via `curl` con el token del `.claude/settings.json`.

**Token:** está en `.claude/settings.json` bajo `mcpServers.github.env.GITHUB_PERSONAL_ACCESS_TOKEN`.  
**Usuario propietario del token:** `maxi-adan`

### Operaciones comunes

```bash
# Leer un archivo
curl -s -H "Authorization: token <TOKEN>" -H "Accept: application/vnd.github.v3.raw" \
  "https://api.github.com/repos/<owner>/<repo>/contents/<path>"

# Listar repos del usuario autenticado
curl -s -H "Authorization: token <TOKEN>" \
  "https://api.github.com/user/repos?per_page=100"

# Listar repos de una org
curl -s -H "Authorization: token <TOKEN>" \
  "https://api.github.com/orgs/<org>/repos?per_page=100"

# Crear un archivo / commit
curl -s -X PUT -H "Authorization: token <TOKEN>" -H "Content-Type: application/json" \
  "https://api.github.com/repos/<owner>/<repo>/contents/<path>" \
  -d '{"message":"<commit msg>","content":"<base64 content>"}'

# Crear issue
curl -s -X POST -H "Authorization: token <TOKEN>" -H "Content-Type: application/json" \
  "https://api.github.com/repos/<owner>/<repo>/issues" \
  -d '{"title":"<title>","body":"<body>"}'

# Listar PRs abiertos
curl -s -H "Authorization: token <TOKEN>" \
  "https://api.github.com/repos/<owner>/<repo>/pulls?state=open"
```

> Siempre leer el token desde `.claude/settings.json` antes de ejecutar, no hardcodearlo en scripts.

## Roadmap

- Más generadores de código (root-config, librerías compartidas)
- Agentes Claude para tareas del equipo
- Scripts de CI/CD y despliegue
- Comandos MCP para automatizar flujos con GitHub

## Convenciones

- Org name siempre: `maxi`
- Package manager: `npm`
- Los scripts interactivos usan `readline` y validan entradas antes de ejecutar
- Los slash commands en `.claude/commands/` en la raíz se invocan como `/nombre`; en subcarpetas como `subcarpeta:nombre`
