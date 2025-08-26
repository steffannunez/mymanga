# Script para gestionar el proyecto MyManga con Docker (PowerShell)

param(
    [Parameter(Position=0)]
    [string]$Command
)

switch ($Command) {
    "build" {
        Write-Host "🔨 Construyendo imágenes Docker..." -ForegroundColor Green
        docker-compose build
    }
    "up" {
        Write-Host "🚀 Iniciando servicios..." -ForegroundColor Green
        docker-compose up
    }
    "down" {
        Write-Host "🛑 Deteniendo servicios..." -ForegroundColor Yellow
        docker-compose down
    }
    "restart" {
        Write-Host "🔄 Reiniciando servicios..." -ForegroundColor Cyan
        docker-compose down
        docker-compose up
    }
    "logs" {
        Write-Host "📋 Mostrando logs..." -ForegroundColor Blue
        docker-compose logs -f
    }
    "frontend-logs" {
        Write-Host "📋 Logs del frontend..." -ForegroundColor Blue
        docker-compose logs -f frontend
    }
    "backend-logs" {
        Write-Host "📋 Logs del backend..." -ForegroundColor Blue
        docker-compose logs -f backend
    }
    "shell" {
        Write-Host "🐚 Abriendo shell en el contenedor frontend..." -ForegroundColor Magenta
        docker-compose exec frontend sh
    }
    "backend-shell" {
        Write-Host "🐚 Abriendo shell en el contenedor backend..." -ForegroundColor Magenta
        docker-compose exec backend sh
    }
    "clean" {
        Write-Host "🧹 Limpiando contenedores e imágenes..." -ForegroundColor Red
        docker-compose down -v
        docker system prune -f
    }
    "status" {
        Write-Host "📊 Estado de los contenedores..." -ForegroundColor Green
        docker-compose ps
    }
    default {
        Write-Host "Uso: .\docker-scripts.ps1 {build|up|down|restart|logs|frontend-logs|backend-logs|shell|backend-shell|clean|status}" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Comandos disponibles:" -ForegroundColor White
        Write-Host "  build         - Construir imágenes Docker" -ForegroundColor Gray
        Write-Host "  up           - Iniciar servicios" -ForegroundColor Gray
        Write-Host "  down         - Detener servicios" -ForegroundColor Gray
        Write-Host "  restart      - Reiniciar servicios" -ForegroundColor Gray
        Write-Host "  logs         - Mostrar logs de todos los servicios" -ForegroundColor Gray
        Write-Host "  frontend-logs - Mostrar logs del frontend" -ForegroundColor Gray
        Write-Host "  backend-logs  - Mostrar logs del backend" -ForegroundColor Gray
        Write-Host "  shell        - Abrir shell en el contenedor frontend" -ForegroundColor Gray
        Write-Host "  backend-shell - Abrir shell en el contenedor backend" -ForegroundColor Gray
        Write-Host "  clean        - Limpiar contenedores e imágenes" -ForegroundColor Gray
        Write-Host "  status       - Ver estado de los contenedores" -ForegroundColor Gray
    }
}
