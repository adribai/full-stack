FROM node:24-alpine

WORKDIR /app

# Primero solo package*.json: así Docker cachea npm install
# y no lo repite salvo que cambien las dependencias
COPY package*.json ./
#ci instala las versiones exactas definidas en el package.json
RUN npm ci

COPY . .

EXPOSE 5173

#"--", "--host", "0.0.0.0" -> para acceder a vite fuera del contenedor de docker

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]