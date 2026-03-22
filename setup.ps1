# AI Browse - Quick Setup Script
# Run this to install dependencies and compile

Write-Host "🌐 AI Browse - Setup Starting..." -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found! Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm found: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ npm install failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Dependencies installed" -ForegroundColor Green
Write-Host ""

Write-Host "Compiling TypeScript..." -ForegroundColor Yellow
npm run compile

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Compilation failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Compilation successful" -ForegroundColor Green
Write-Host ""

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "✓ Setup Complete!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Open project in VS Code: code ." -ForegroundColor White
Write-Host "2. Press F5 to run extension" -ForegroundColor White
Write-Host "3. In new window: Ctrl+Shift+P → 'AI Browse: Open Browser'" -ForegroundColor White
Write-Host ""
Write-Host "Or install as extension:" -ForegroundColor Yellow
Write-Host "  npm install -g vsce" -ForegroundColor White
Write-Host "  vsce package" -ForegroundColor White
Write-Host "  code --install-extension ai-browse-0.1.0.vsix" -ForegroundColor White
Write-Host ""
Write-Host "Documentation:" -ForegroundColor Yellow
Write-Host "  README.md - Main docs" -ForegroundColor White
Write-Host "  QUICKSTART.md - 5-minute guide" -ForegroundColor White
Write-Host "  EXAMPLES.md - Use cases" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Happy browsing with AI!" -ForegroundColor Cyan
