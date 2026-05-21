# Maxi – Claude Code Setup

Repositorio de configuración compartida para Claude Code en los proyectos de Maxi.
Contiene slash commands, agentes y scripts listos para usar en cualquier microfront.

## Requisitos

- [Node.js](https://nodejs.org) instalado
- [Claude Code](https://claude.ai/code) instalado
- Tu GitHub Personal Access Token (ver instrucciones abajo)

## Instalación

### 1. Crear tu GitHub Token

Sigue las instrucciones en [`docs/crear-github-token.md`](docs/crear-github-token.md) para generar tu token personal. Pídele el archivo a tu líder de equipo — no está en el repo por seguridad.

### 2. Descargar la configuración en tu microfront

Desde la raíz de tu microfront, corre:

```powershell
# Setear tu token (solo esta vez por sesión de terminal)
$env:GITHUB_PERSONAL_ACCESS_TOKEN="ghp_tuTokenAqui"

# Descargar el .claude/
node -e "$(curl -s https://raw.githubusercontent.com/maxi-adan/claude-sdd/main/setup.js)"
```

Esto descarga la carpeta `.claude/` con todos los comandos y configuraciones.

### 3. Agregar tu token a la configuración local

Abre `.claude/settings.local.json` en tu microfront y reemplaza el token:

```json
{
  "env": {
    "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_tuTokenAqui"
  }
}
```

> Este archivo está en `.gitignore` — nunca se sube al repositorio.

### 4. Verificar que funciona

Abre Claude Code en tu microfront. Si el token es válido, el MCP de GitHub estará disponible (requiere Docker activo).

---

## Qué incluye el `.claude/`

| Carpeta | Contenido |
|---|---|
| `commands/` | Slash commands disponibles en Claude Code |
| `agents/` | Definiciones de agentes Claude |
| `scripts/` | Scripts de generación (microfronts, etc.) |
| `settings.json` | Configuración base del proyecto |

## Actualizar la configuración

Cuando haya cambios en este repo, vuelve a correr el comando del paso 2 en tu microfront para obtener la versión más reciente.

## Comandos disponibles

- `/create-microfront` — Genera un nuevo microfront Single-SPA estándar de Maxi
