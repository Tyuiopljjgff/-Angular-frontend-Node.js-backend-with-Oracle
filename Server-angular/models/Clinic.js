import { Model } from 'sequelize';

export default (sequelize, DataTypes) => {
  class Clinic extends Model {
    static associate(models) {
      // Define associations here if needed
      Clinic.hasMany(models.Payment, { foreignKey: 'clinicId', as: 'payments' });
    }
  }

  Clinic.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      name: { 
        type: DataTypes.STRING(200), 
        allowNull: false 
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: { isEmail: true }
      },
      phoneNumber: { 
        type: DataTypes.STRING(50), 
        allowNull: true 
      },
      location: { 
        type: DataTypes.STRING(500), 
        allowNull: true 
      },
      workingHours: {
        type: DataTypes.CLOB,
        allowNull: true,
        get() {
          const rawValue = this.getDataValue('workingHours');
          return rawValue ? JSON.parse(rawValue) : null;
        },
        set(value) {
          this.setDataValue('workingHours', value ? JSON.stringify(value) : null);
        }
      },
      openDays: {
        type: DataTypes.CLOB,
        allowNull: true,
        get() {
          const rawValue = this.getDataValue('openDays');
          return rawValue ? JSON.parse(rawValue) : null;
        },
        set(value) {
          this.setDataValue('openDays', value ? JSON.stringify(value) : null);
        }
      },
      closedDays: {
        type: DataTypes.CLOB,
        allowNull: true,
        get() {
          const rawValue = this.getDataValue('closedDays');
          return rawValue ? JSON.parse(rawValue) : null;
        },
        set(value) {
          this.setDataValue('closedDays', value ? JSON.stringify(value) : null);
        }
      },
      plan: {
        type: DataTypes.STRING(50),
        defaultValue: 'full'
      },
      clinicType: {
        type: DataTypes.STRING(50),
        defaultValue: 'veterinary'
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      verificationToken: {
        type: DataTypes.STRING(500),
        allowNull: true
      },
      verificationTokenExpiresAt: {
        type: DataTypes.DATE,
        allowNull: true
      },
      passwordHash: {
        type: DataTypes.STRING(500),
        allowNull: true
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
      modelName: 'Clinic',
      tableName: 'Clinics',
      timestamps: true
    }
  );

  return Clinic;
};
