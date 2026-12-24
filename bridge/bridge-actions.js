// Read-only actions Posko Tetangga shares with other agent websites.
// Public demo registry data only, so any caller origin may read.
import { getPoskoState, listShelterCapacity, checkResource } from "../site-actions.js";

export const BRIDGE_ACTIONS = {
  get_posko_state: { effect: "read", callerOrigins: ["*"], run: () => getPoskoState() },
  list_shelter_capacity: { effect: "read", callerOrigins: ["*"], run: () => listShelterCapacity() },
  check_resource: { effect: "read", callerOrigins: ["*"], run: (args) => checkResource(args || {}) },
};
