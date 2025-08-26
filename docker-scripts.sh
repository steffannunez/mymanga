#!/bin/bash

# Script para gestionar el proyecto MyManga con Docker

case "$1" in
  "build")
    echo "🔨 Construyendo imágenes Docker..."
    docker-compose build
    ;;
  "up")
    echo "🚀 Iniciando servicios..."
    docker-compose up
    ;;
  "down")
    echo "🛑 Deteniendo servicios..."
    docker-compose down
    ;;
  "restart")
    echo "🔄 Reiniciando servicios..."
    docker-compose down
    docker-compose up
    ;;
  "logs")
    echo "📋 Mostrando logs..."
    docker-compose logs -f
    ;;
  "frontend-logs")
    echo "📋 Logs del frontend..."
    docker-compose logs -f frontend
    ;;
  "backend-logs")
    echo "📋 Logs del backend..."
    docker-compose logs -f backend
    ;;
  "shell")
    echo "🐚 Abriendo shell en el contenedor frontend..."
    docker-compose exec frontend sh
    ;;
  "backend-shell")
    echo "🐚 Abriendo shell en el contenedor backend..."
    docker-compose exec backend sh
    ;;
  "clean")
    echo "🧹 Limpiando contenedores e imágenes..."
    docker-compose down -v
    docker system prune -f
    ;;
  *)
    echo "Uso: $0 {build|up|down|restart|logs|frontend-logs|backend-logs|shell|backend-shell|clean}"
    echo ""
    echo "Comandos disponibles:"
    echo "  build         - Construir imágenes Docker"
    echo "  up           - Iniciar servicios"
    echo "  down         - Detener servicios"
    echo "  restart      - Reiniciar servicios"
    echo "  logs         - Mostrar logs de todos los servicios"
    echo "  frontend-logs - Mostrar logs del frontend"
    echo "  backend-logs  - Mostrar logs del backend"
    echo "  shell        - Abrir shell en el contenedor frontend"
    echo "  backend-shell - Abrir shell en el contenedor backend"
    echo "  clean        - Limpiar contenedores e imágenes"
    exit 1
    ;;
esac
