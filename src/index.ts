import app from "./app"
import { logger } from "./lib/logger";

const PORT = 3000;

app.listen(PORT, () => {
  logger.info(`Server started on port ${PORT} \n http://localhost:${PORT}`);
  // logger.warn("I warn you!");
  // logger.error("I warn you!");
  // logger.trace("I warn you!");
  // logger.debug("I warn you!");
  // logger.fatal("I warn you!");
});
