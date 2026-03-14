const sequelize = require('../config/db');
const User = require('./user.model');
const OnboardingCDR = require('./onboarding_cdr.model');
const SmoCDR = require('./smodb_cdr.model');

const models = {
  User: User(sequelize),
  OnboardingCDR: OnboardingCDR(sequelize),
  SmoCDR: SmoCDR(sequelize),
};

module.exports = {
  sequelize,
  ...models,
};
