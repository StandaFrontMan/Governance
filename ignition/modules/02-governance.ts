import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

import MyTokenModule from "./01-token.js";

export default buildModule("Governance", (m) => {
  const { token } = m.useModule(MyTokenModule);

  const governance = m.contract("Governance", [token]);

  return { governance };
});
