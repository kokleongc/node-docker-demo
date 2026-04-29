FROM node:25-alpine

COPY . .

RUN npm install

ENTRYPOINT ["npm", "start"]
