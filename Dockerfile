# Usar Node.js 20 como imagen base
FROM node:20-alpine

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar archivos de configuración de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci --only=production

# Copiar el código fuente
COPY . .

# Crear directorio para archivos PDF
RUN mkdir -p archives

# Exponer puertos
EXPOSE 3002 5173

# Comando por defecto
CMD ["npm", "run", "dev"]
