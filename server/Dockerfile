FROM node:24-alpine

WORKDIR /app

# Primero solo package*.json: así Docker cachea npm install
# y no lo repite salvo que cambien las dependencias
COPY package*.json ./
#ci instala las versiones exactas definidas en el package.json
RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]