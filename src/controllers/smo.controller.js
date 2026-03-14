const { Op } = require('sequelize');
const { SmoCDR } = require('../models');
const asyncHandler = require('../utils/async-handler');

// GET /smo - list all with optional filters/pagination
const getAll = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search, status } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const where = {};
  if (search) {
    where[Op.or] = [
      { vendor_name: { [Op.like]: `%${search}%` } },
      { contact_person_name: { [Op.like]: `%${search}%` } },
      { page_name: { [Op.like]: `%${search}%` } },
      { phone_number: { [Op.like]: `%${search}%` } },
    ];
  }
  if (status) where.status = status;

  const { count, rows } = await SmoCDR.findAndCountAll({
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

// GET /smo/:id
const getById = asyncHandler(async (req, res) => {
  const record = await SmoCDR.findByPk(req.params.id);
  if (!record) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }
  return res.status(200).json({ success: true, data: record });
});

// POST /smo
const create = asyncHandler(async (req, res) => {
  const {
    coordinator_cls, page_name, client_input, library, library_file_upload,
    photoshoot_images, photoshoot_videos, graphics_designer_ca, posting_qc,
    content_qc, posting_dms, marketer_dms, technical_dms, content_dms,
    design_qc, sm_analyst, facebook, instagram, youtube, gmb,
    vendor_name, contact_person_name, contact_person_phone_number,
    package: pkg, language, phone_number, email, address, website, logo,
    business_description, products_or_services_offered, focus_product_or_service,
    offers_or_discounts, gmb_addon, status, subscription_date,
  } = req.body;

  const record = await SmoCDR.create({
    coordinator_cls, page_name, client_input, library, library_file_upload,
    photoshoot_images, photoshoot_videos, graphics_designer_ca, posting_qc,
    content_qc, posting_dms, marketer_dms, technical_dms, content_dms,
    design_qc, sm_analyst, facebook, instagram, youtube, gmb,
    vendor_name, contact_person_name, contact_person_phone_number,
    package: pkg, language, phone_number, email, address, website, logo,
    business_description, products_or_services_offered, focus_product_or_service,
    offers_or_discounts, gmb_addon, status, subscription_date,
  });

  return res.status(201).json({ success: true, message: 'Record created', data: record });
});

// PUT /smo/:id
const update = asyncHandler(async (req, res) => {
  const record = await SmoCDR.findByPk(req.params.id);
  if (!record) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }

  const {
    coordinator_cls, page_name, client_input, library, library_file_upload,
    photoshoot_images, photoshoot_videos, graphics_designer_ca, posting_qc,
    content_qc, posting_dms, marketer_dms, technical_dms, content_dms,
    design_qc, sm_analyst, facebook, instagram, youtube, gmb,
    vendor_name, contact_person_name, contact_person_phone_number,
    package: pkg, language, phone_number, email, address, website, logo,
    business_description, products_or_services_offered, focus_product_or_service,
    offers_or_discounts, gmb_addon, status, subscription_date,
  } = req.body;

  await record.update({
    coordinator_cls, page_name, client_input, library, library_file_upload,
    photoshoot_images, photoshoot_videos, graphics_designer_ca, posting_qc,
    content_qc, posting_dms, marketer_dms, technical_dms, content_dms,
    design_qc, sm_analyst, facebook, instagram, youtube, gmb,
    vendor_name, contact_person_name, contact_person_phone_number,
    package: pkg, language, phone_number, email, address, website, logo,
    business_description, products_or_services_offered, focus_product_or_service,
    offers_or_discounts, gmb_addon, status, subscription_date,
  });

  return res.status(200).json({ success: true, message: 'Record updated', data: record });
});

// DELETE /smo/:id
const remove = asyncHandler(async (req, res) => {
  const record = await SmoCDR.findByPk(req.params.id);
  if (!record) {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }
  await record.destroy();
  return res.status(200).json({ success: true, message: 'Record deleted' });
});

module.exports = { getAll, getById, create, update, remove };
