FROM node

ENV MONGO_DB_USERNAME=root \
    MONGO_DB_PASSWORD=example

RUN mkdir -p /home/node/app

COPY . /home/node/app

CMD ["node", "/home/node/app/server.js"]