# Mehdi Chamani GitHub Repositories Summary

GitHub Profile: https://github.com/mehdichamani
Repositories Page: https://github.com/mehdichamani?tab=repositories

---

## 1. clip-srt

**Repository:** https://github.com/mehdichamani/clip-srt
**Language:** Python
**Last Updated:** Jul 10, 2026

### Overview
A Telegram bot that downloads a video, transcribes its audio locally with Faster Whisper, translates the transcript to Persian, and returns an MKV file with soft subtitles.

### Key Features
- Accepts video URLs sent to a Telegram bot
- Downloads videos with yt-dlp
- Extracts audio and transcribes it locally using Faster Whisper
- Translates subtitles to Persian
- Muxes the subtitles into an MKV container
- Stores processed files in an archive folder and reuses cached results when possible

### Tech Stack
- Python 3.10+
- python-telegram-bot
- faster-whisper
- deep-translator
- yt-dlp
- ffmpeg

### Main Files
- `bot_test.py` — Telegram bot entry point and processing pipeline
- `download_model.py` — Downloads the local Whisper model
- `requirements.txt` — Python dependencies
- `docker-compose.yml` — Docker deployment
- `Dockerfile` — Container build

### Notes
- Optimized for local processing
- Does not depend on cloud speech APIs
- Uses Faster Whisper locally for privacy and speed

---

## 2. dotfiles

**Repository:** https://github.com/mehdichamani/dotfiles
**Language:** Python
**Description:** chezmoi repo for dotfiles
**Last Updated:** Jul 10, 2026

### Overview
A personal `chezmoi` dotfiles collection. It stores shell configuration, editor settings, and application configuration files for a Linux environment.

### Included Configurations
- Bash aliases (`dot_bash_aliases`)
- Bash shell initialization (`dot_bashrc`)
- Git configuration (`dot_gitconfig`)
- Login profile configuration (`dot_profile`)
- Neovim configuration
- Fish shell functions
- Starship prompt configuration
- Custom scripts

### Structure Highlights
- `dot_config/nvim/` — Neovim setup
- `dot_config/fish/` — Fish shell configuration
- `dot_config/scripts/` — Utility scripts
- `private_dot_local/` — Private/local-only configurations

### Usage
1. Install chezmoi
2. Run:

```bash
chezmoi init
chezmoi apply
```

### Notes
- Personal Linux environment management
- Organized separation between public and private configs
- Includes bilingual documentation (English + Persian)

---

## 3. HikStatus

**Repository:** https://github.com/mehdichamani/HikStatus
**Language:** JavaScript
**Last Updated:** Jul 10, 2026

### Overview
Real-time HikVision NVR/Camera monitoring dashboard with alert notifications via Email and Telegram.

### Key Features
- Real-time camera status monitoring (Online / Offline)
- Automatic camera name sync from NVR via Hikvision ISAPI
- Alert system with Email and Telegram notifications
- Configurable alert delays and muting thresholds
- Downtime tracking with statistics
- Camera importance levels
- Interactive map view with camera placement
- Database backup and restore from web UI
- Persian RTL web interface
- Responsive design

### Deployment Options
#### Docker
```bash
docker compose up -d
```

#### Native Python
```bash
./start.sh
```

### Backend Stack
- Python 3.12
- FastAPI
- Uvicorn
- SQLite
- SQLModel / SQLAlchemy

### Frontend Stack
- Vanilla HTML/CSS/JavaScript
- RTL support

### Important Files
- `main.py` — FastAPI app and routes
- `monitor.py` — Background polling loop
- `alerts.py` — Email and Telegram alerts
- `database.py` — Database models
- `static/index.html` — Dashboard UI

### API Endpoints
- `/api/health`
- `/api/auth/login`
- `/api/nvrs`
- `/api/cameras`
- `/api/settings`
- `/api/logs`
- `/api/stats/{cam_id}`

### Notes
- Supports Hikvision ISAPI authentication
- Includes setup guides in English and Persian
- Provides backup/restore and monitoring restart tools

---

## 4. myToolsDashboard

**Repository:** https://github.com/mehdichamani/myToolsDashboard
**Language:** JavaScript
**Description:** a cloudflare worker to homepage of my tools
**Last Updated:** Jun 26, 2026

### Overview
A self-hosted services dashboard built as a Cloudflare Worker. Displays self-hosted services as a responsive card grid with search, drag-and-drop reordering, and dark/light theme support.

### Features
- Service card grid
- CRUD operations
- Drag & drop ordering
- Search functionality
- Dark/light theme toggle
- Mobile responsive UI
- Cloudflare edge deployment

### Tech Stack
- Cloudflare Workers
- Workers KV
- Vanilla HTML/CSS/JS
- Tabler Icons
- Inter font

### Setup
#### Install Wrangler
```bash
npm install -g wrangler
```

#### Login
```bash
wrangler login
```

#### Run locally
```bash
wrangler dev
```

#### Deploy
```bash
wrangler deploy
```

### API
#### GET
`/api/services`

#### POST Actions
- add
- update
- delete
- reorder

### Important Files
- `worker.js`
- `services.json`
- `wrangler.toml`

---

## 5. sshkeys

**Repository:** https://github.com/mehdichamani/sshkeys
**Language:** PHP
**Description:** ssh keys and config secure transfer docker container
**Last Updated:** Jun 14, 2026

### Overview
A self-hosted, encrypted SSH key backup and restore service. Back up your `~/.ssh/` directory to a Docker container and restore it on any device with a single command.

### How It Works
1. Server reads local `~/.ssh/`
2. Creates tarball and encrypts with AES-256-CBC
3. Client-side scripts download and decrypt
4. Extracts directly into `~/.ssh/`

### Security Features
- AES-256-CBC encryption
- PBKDF2 key derivation
- Client-side decryption only
- Server never sees plaintext keys
- Password protected
- Read-only SSH mount

### Supported Platforms
- Linux
- macOS
- Windows
- Android (Termux)

### Usage
#### Linux/macOS/Termux
```bash
curl -sSL https://your-domain.com/f.sh | bash
```

#### Windows PowerShell
```powershell
irm "https://your-domain.com/f.ps1" | iex
```

### Configuration
```env
SSH_PASSWORD=your_password
BASE_URL=https://your-domain.com
```

### Stack
- PHP
- Docker
- OpenSSL

### Important Files
- `src/index.php`
- `src/f.sh`
- `src/f.ps1`
- `docker-compose.yml`

---

## 6. CiscoTools

**Repository:** https://github.com/mehdichamani/CiscoTools
**Language:** Python
**Description:** tools to batch work with cisco_ios_telnet
**Last Updated:** Jun 14, 2026

### Overview
A modular toolkit for scanning, analyzing, and visualizing Cisco network topology.

### Features
- Network scanning
- Switch discovery
- CDP analysis
- VLAN analysis
- Draw.io export
- Graphviz topology rendering
- Clock synchronization
- Bulk IP changes

### Workflow
1. Install dependencies
2. Scan network
3. Collect data
4. Analyze VLANs
5. Build maps
6. Export diagrams

### Supported Data Collection
- CDP neighbors
- MAC address tables
- ARP tables
- VLAN information
- Switch inventory

### Visualization
- Graphviz PNG topology diagrams
- Draw.io CSV exports
- VLAN bubble maps
- Radial and rack topology views

### Requirements
- PowerShell 5+
- Python 3.7+
- netmiko
- Graphviz
- Cisco IOS switches

### Configuration
```env
CISCO_USERNAME=
CISCO_PASSWORD=your_password
CISCO_DEVICE_TYPE=cisco_ios_telnet
```

### Main Scripts
- `start.ps1`
- `cisco_clock_update.py`
- `cisco_bulk_ip_changer.py`
- `scripts/collect-data.py`
- `scripts/create_maps.py`

### Output Files
- `network_radial.png`
- `network_rack.png`
- `drawio_import.txt`
- `vlan_summary.csv`

---

## Additional Repository Mentioned

### Bitwarden-compatible server for Cloudflare Workers

**Language:** Rust
**License:** MIT
**Last Updated:** May 10, 2026

Only partially visible from the repositories page. README was not fetched.

---

# Overall Repository Themes

### Main Focus Areas
- Self-hosted infrastructure
- Automation tools
- Networking and monitoring
- Privacy-first applications
- Local AI processing
- Security-focused tooling
- Cloudflare edge applications
- DevOps and Linux tooling

### Common Technologies
- Python
- JavaScript
- PHP
- Docker
- FastAPI
- Cloudflare Workers
- Telegram bots
- SQLite
- PowerShell

### Deployment Style
Most repositories include:
- Docker support
- Environment variable configuration
- Self-hosted deployment
- CLI or web-based interfaces
- Automation workflows

---

# Fetch Metadata

Data Source:
- GitHub repositories page
- Repository README files

Fetch Method:
- Multi-agent parallel README extraction
- Repository cloning and README parsing

Generated on:
2026-07-10
