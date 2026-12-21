FROM node:24-alpine
WORKDIR /srv
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts
COPY --chown=node:node . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]
