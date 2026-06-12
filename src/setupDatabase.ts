import mongoose from "mongoose";
import Logger from "bunyan";
import { config } from "./config";

const log: Logger = config.createLogger("setupDatabase");

export default () => {
  const connect = () => {
    mongoose
      .connect("mongodb://localhost:27017/chattyapp-backend")
      .then(() => {
        log.info("Database connected successfully");
      })
      .catch((error) => {
        log.error("Database connection failed. Retrying...", error);
        return process.exit(1);
      });
  };
  connect();
  mongoose.connection.on("disconnected", connect); //try to connect again if disconnected
};
