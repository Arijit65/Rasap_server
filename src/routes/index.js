const { Router } = require('express');

const healthRoutes = require('./health.routes');
const authRoutes = require('./auth.routes');
const onboardingRoutes = require('./onboarding.routes');
const smoRoutes = require('./smo.routes');

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/onboarding', onboardingRoutes);
router.use('/smo', smoRoutes);

module.exports = router;
