
const bcrypt = require('bcryptjs');

const username = process.env.USERNAME || "porkung";
const passwordPlain = process.env.PASSWORD || "2u01541";
const passwordHash = process.env.PASSWORD_HASH || bcrypt.hashSync(passwordPlain, 8);

module.exports = {
  flowFile: 'flows.json',
  flowFilePretty: true,
  ui: { path: "ui" },

  adminAuth: {
    type: "credentials",
    users: [{
      username: username,
      password: passwordHash,
      permissions: "*"
    }]
  },

  credentialSecret: process.env.CREDENTIAL_SECRET || "siseli-node-red-secret",

  httpNodeRoot: "/",
  httpStatic: false,
  functionGlobalContext: {},
  logging: {
    console: { level: "info", metrics: false, audit: false }
  }
};
