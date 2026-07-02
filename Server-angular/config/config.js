import dotenv from 'dotenv';
dotenv.config();

export const development = {
  username: process.env.DB_USER || 'your_username',
  password: process.env.DB_PASSWORD || 'your_password',
  database: process.env.DB_NAME || 'ORCL',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 1521,
  dialect: 'oracle',
  dialectOptions: {
    connectString: `(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=${process.env.DB_HOST || 'localhost'})(PORT=${process.env.DB_PORT || 1521}))(CONNECT_DATA=(SERVER=DEDICATED)(SERVICE_NAME=${process.env.DB_NAME || 'ORCL'})))`
  },
  logging: false,
  define: {
    timestamps: true,
    underscored: false,
    freezeTableName: false
  }
};

export const production = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 1521,
  dialect: 'oracle',
  dialectOptions: {
    connectString: `(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=${process.env.DB_HOST})(PORT=${process.env.DB_PORT || 1521}))(CONNECT_DATA=(SERVER=DEDICATED)(SERVICE_NAME=${process.env.DB_NAME})))`
  },
  logging: false,
  define: {
    timestamps: true,
    underscored: false
  }
};
