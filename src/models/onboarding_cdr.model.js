const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OnboardingCDR = sequelize.define(
    'OnboardingCDR',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      sale_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      sales_executive: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      billing_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      location: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      package_type: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      add_ons: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      total_amount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.0,
      },
      paid_amount: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.0,
      },
      due_amount: {
        type: DataTypes.VIRTUAL,
        get() {
          return (
            parseFloat(this.total_amount || 0) -
            parseFloat(this.paid_amount || 0)
          );
        },
      },
      invoice_link: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      onboarding_status: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      service_plan_status: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      access_status: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      customer_type: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
    },
    {
      tableName: 'onboarding_cdr',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return OnboardingCDR;
};
