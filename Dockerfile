
FROM nodered/node-red:3.1.9

USER root
RUN npm install -g bcryptjs

USER node-red

COPY settings.js /data/settings.js
COPY flows.json /data/flows.json

ENV TZ=Asia/Bangkok
EXPOSE 1880
