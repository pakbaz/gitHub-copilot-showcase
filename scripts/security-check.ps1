# Security Validation Script for Cooking Blog (PowerShell)
# This script validates that the repository follows security best practices

Write-Host "🔒 Security Validation for Cooking Blog" -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan

# Initialize counters
$ERRORS = 0
$WARNINGS = 0

# Function to log error
function Log-Error($message) {
    Write-Host "❌ ERROR: $message" -ForegroundColor Red
    $script:ERRORS++
}

# Function to log warning
function Log-Warning($message) {
    Write-Host "⚠️  WARNING: $message" -ForegroundColor Yellow
    $script:WARNINGS++
}

# Function to log success
function Log-Success($message) {
    Write-Host "✅ $message" -ForegroundColor Green
}

Write-Host ""
Write-Host "📋 Checking for hardcoded secrets..."

# Check for hardcoded passwords (basic check)
$hardcodedPasswords = Get-ChildItem -Recurse -Include *.js,*.ts,*.yml,*.yaml | 
    Where-Object { $_.Name -notlike "*.example" -and $_.Name -notlike "SECURITY*" -and $_.Name -notlike "PRODUCTION*" } |
    Select-String "password.*=" | 
    Where-Object { $_.Line -notmatch '\$\{' -and $_.Line -notmatch 'your_' }

if ($hardcodedPasswords) {
    Log-Error "Found potential hardcoded passwords in source code"
} else {
    Log-Success "No obvious hardcoded passwords found"
}

Write-Host ""
Write-Host "📁 Checking environment file configuration..."

# Check .env is not committed
if (Test-Path ".env") {
    Log-Error ".env file exists in repository - should be in .gitignore only"
} else {
    Log-Success ".env file not committed to repository"
}

# Check .env.example exists
if (Test-Path ".env.example") {
    Log-Success ".env.example template exists"
} else {
    Log-Error ".env.example template missing"
}

# Check .env.production.example exists
if (Test-Path ".env.production.example") {
    Log-Success ".env.production.example template exists"
} else {
    Log-Error ".env.production.example template missing"
}

# Check .gitignore includes .env
if (Test-Path ".gitignore") {
    $gitignoreContent = Get-Content ".gitignore"
    if ($gitignoreContent -contains ".env" -or $gitignoreContent -contains "*.env") {
        Log-Success ".env files are properly ignored in .gitignore"
    } else {
        Log-Error ".env not found in .gitignore"
    }
} else {
    Log-Error ".gitignore file missing"
}

Write-Host ""
Write-Host "📦 Checking Docker configuration..."

# Check Docker Compose files use environment variables
$dockerComposeFiles = @("docker-compose.yml", "docker-compose.prod.yml")
$allUseEnvVars = $true

foreach ($file in $dockerComposeFiles) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        if ($content -match '\$\{') {
            # Has environment variables
        } else {
            $allUseEnvVars = $false
        }
    }
}

if ($allUseEnvVars) {
    Log-Success "Docker Compose files use environment variables"
} else {
    Log-Error "Docker Compose files may have hardcoded values"
}

Write-Host ""
Write-Host "📋 Checking documentation..."

# Check security documentation exists
if (Test-Path "SECURITY.md") {
    Log-Success "SECURITY.md documentation exists"
} else {
    Log-Error "SECURITY.md documentation missing"
}

if (Test-Path "SECURITY_CHECKLIST.md") {
    Log-Success "SECURITY_CHECKLIST.md exists"
} else {
    Log-Warning "SECURITY_CHECKLIST.md recommended"
}

# Check deployment documentation exists
if (Test-Path "DEPLOYMENT.md") {
    Log-Success "DEPLOYMENT.md documentation exists"
} else {
    Log-Warning "DEPLOYMENT.md documentation recommended"
}

Write-Host ""
Write-Host "🔍 Checking dependencies..."

# Check for package-lock.json
if ((Test-Path "server/package-lock.json") -and (Test-Path "client/package-lock.json")) {
    Log-Success "Package lock files exist (prevents supply chain attacks)"
} else {
    Log-Warning "Package lock files missing - run npm install to generate"
}

Write-Host ""
Write-Host "======================================="
Write-Host "📊 Security Validation Summary" -ForegroundColor Cyan
Write-Host "======================================="

if ($ERRORS -eq 0 -and $WARNINGS -eq 0) {
    Write-Host "🎉 Perfect! No security issues found." -ForegroundColor Green
    exit 0
} elseif ($ERRORS -eq 0) {
    Write-Host "✅ Good! No critical errors found." -ForegroundColor Green
    Write-Host "⚠️  $WARNINGS warning(s) to address for optimal security." -ForegroundColor Yellow
    exit 0
} else {
    Write-Host "❌ Found $ERRORS critical security error(s) that must be fixed!" -ForegroundColor Red
    Write-Host "⚠️  Found $WARNINGS warning(s) to address." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please fix all errors before deploying to production." -ForegroundColor Red
    exit 1
}
