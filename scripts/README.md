# Helper Scripts

This folder contains utility scripts for the Culinary Chronicles food blog.

## Available Scripts

### Security Scripts
- **security-check.sh** - Security validation script for Linux/macOS
- **security-check.ps1** - Security validation script for Windows PowerShell

### Startup Scripts  
- **start.sh** - Startup script for Linux/macOS with multiple options
- **start.bat** - Startup script for Windows with multiple options

## Usage

### Security Validation

**Linux/macOS:**
```bash
./scripts/security-check.sh
```

**Windows:**
```powershell
.\scripts\security-check.ps1
```

### Startup Scripts

**Linux/macOS:**
```bash
# Start development environment
./scripts/start.sh dev

# Start production environment  
./scripts/start.sh prod

# Clean and restart
./scripts/start.sh clean
```

**Windows:**
```cmd
# Start development environment
.\scripts\start.bat dev

# Start production environment
.\scripts\start.bat prod

# Clean and restart
.\scripts\start.bat clean
```

## Note

These scripts are provided for convenience. The recommended approach is to use Docker Compose directly:

```bash
# Development (recommended)
docker-compose up -d

# Production
docker-compose -f docker-compose.prod.yml up -d
```
