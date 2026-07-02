import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Payment extends Model {
    static associate(models) {
      Payment.belongsTo(models.Clinic, { foreignKey: 'clinicId', as: 'clinic' });
    }
  }

  Payment.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      clinicId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Clinics',
          key: 'id'
        }
      },
      clinicEmail: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      planId: {
        type: DataTypes.STRING(50),
        allowNull: false
      },
      amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },
      currency: {
        type: DataTypes.STRING(3),
        allowNull: false,
        defaultValue: 'USD'
      },
      paypalOrderId: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true
      },
      paypalCaptureId: {
        type: DataTypes.STRING(255),
        allowNull: true
      },
      paymentMethod: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: 'paypal'
      },
      status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: 'pending',
        validate: {
          isIn: [['pending', 'completed', 'failed', 'refunded']]
        }
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
      }
    },
    {
      sequelize,
      modelName: 'Payment',
      tableName: 'Payments',
      timestamps: true
    }
  );

  return Payment;
};
