import { store } from "@/context";
import { utils } from ".";

import { getConfigApi } from "@/apies";

export default (() => {
  const initAppConfig = async () => {
    try {
      const configData = await getConfigApi();

      if (configData && !utils.isEmpty(configData)) {
        const { token, user } = configData.data;

        store.update({
          token: token ?? null,
          user: user ?? null,
        });
      }
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return {
    initAppConfig,
  };
})();
