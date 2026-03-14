const { Op } = require('sequelize');
const { OnboardingCDR } = require('../models');
const asyncHandler = require('../utils/async-handler');

// GET /onboarding - list all with optional filters
const getAll = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search, onboarding_status, customer_type } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const where = {};
  if (search) {
    where[Op.or] = [
      { billing_name: { [Op.like]: `%${search}%` } },
      { sales_executive: { [Op.like]: `%${search}%` } },
      { phone_number: { [Op.like]: `%${search}%` } },
    ];
  }
  if (onboarding_status) where.onboarding_status = onboarding_status;
  if (customer_type) where.customer_type = customer_type;

  const { count, rows } = await OnboardingCDR.findAndCountAll({
    where,
    limit: parseInt(limit),
    offset,
    order: [['created_at', 'DESC']],
  });

  return res.status(200).json({
    success: true,
    data: {
      records: rows,
      total: count,
      page: parseInt(page),
      totalPages: Math.ceil(count / parseInt(limit)),
    },
  });
});

// GET /onboarding/:id
const getById = asyncHandler(async (req, res) => {
  const record = await OnboardingCDR.findByPk(req.params.id);
  if (!record) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }
  return res.status(200).json({ success: true, data: record });
});

// POST /onboarding
const create = asyncHandler(async (req, res) => {
  const {
    sale_date, sales_executive, billing_name, phone_number, location,
    package_type, add_ons, total_amount, paid_amount, invoice_link,
    onboarding_status, service_plan_status, access_status, customer_type,
  } = req.body;

  const record = await OnboardingCDR.create({
    sale_date, sales_executive, billing_name, phone_number, location,
    package_type, add_ons, total_amount, paid_amount, invoice_link,
    onboarding_status, service_plan_status, access_status, customer_type,
  });

  return res.status(201).json({ success: true, message: 'Record created', data: record });
});

// PUT /onboarding/:id
const update = asyncHandler(async (req, res) => {
  const record = await OnboardingCDR.findByPk(req.params.id);
  if (!record) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }

  const {
    sale_date, sales_executive, billing_name, phone_number, location,
    package_type, add_ons, total_amount, paid_amount, invoice_link,
    onboarding_status, service_plan_status, access_status, customer_type,
  } = req.body;

  await record.update({
    sale_date, sales_executive, billing_name, phone_number, location,
    package_type, add_ons, total_amount, paid_amount, invoice_link,
    onboarding_status, service_plan_status, access_status, customer_type,
  });

  return res.status(200).json({ success: true, message: 'Record updated', data: record });
});

// DELETE /onboarding/:id
const remove = asyncHandler(async (req, res) => {
  const record = await OnboardingCDR.findByPk(req.params.id);
  if (!record) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }
  await record.destroy();
  return res.status(200).json({ success: true, message: 'Record deleted' });
});

module.exports = { getAll, getById, create, update, remove };
