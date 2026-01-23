FROM node:18

WORKDIR /app

COPY package.json ./
RUN npm install

COPY src ./src
COPY tests ./tests

EXPOSE 8080

CMD ["node", "src/index.js"]
