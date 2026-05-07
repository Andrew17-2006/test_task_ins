import app from "./app";

import { sequelize } from "./config/db";

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();

    console.log("База даних підключена");

    await sequelize.sync();

    console.log("База даних синхронізована");

    app.listen(PORT, () => {
      console.log(`Сервер працює на ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();