const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const SmoCDR = sequelize.define(
    'SmoCDR',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      coordinator_cls: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      page_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      client_input: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      library: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      library_file_upload: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      photoshoot_images: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      photoshoot_videos: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      graphics_designer_ca: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      posting_qc: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      content_qc: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      posting_dms: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      marketer_dms: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      technical_dms: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      content_dms: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      design_qc: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      sm_analyst: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      facebook: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      instagram: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      youtube: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      gmb: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      vendor_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      contact_person_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      contact_person_phone_number: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      package: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      language: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      website: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      logo: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      business_description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      products_or_services_offered: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      focus_product_or_service: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      offers_or_discounts: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      gmb_addon: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      status: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      subscription_date: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
    },
    {
      tableName: 'smodb_cdr',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return SmoCDR;
};
