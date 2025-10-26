import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";
import GovernanceModule from "./02-governance.js";

export default buildModule("Governanted", (m) => {
  const governanted = m.contract("Governanted");

  const { governance } = m.useModule(GovernanceModule);

  m.call(governanted, "transferOwnership", [governance]);

  return { governanted };
});
