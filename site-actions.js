// Posko Tetangga site actions — partner desk registry (fictional demo data).
// Capability and zone only; no owner names or phone numbers exist here.

export const POSKO_RESOURCES = [
  { capability: "shelter", label: "RW hall shelter", zone: "RW 06", capacity_people: 120, status: "available" },
  { capability: "shelter", label: "School classroom shelter", zone: "RW 07", capacity_people: 60, status: "on_request" },
  { capability: "boat", label: "Motor boat (perahu motor)", zone: "RW 06", capacity: "10 people per trip", status: "available" },
  { capability: "generator", label: "5 kVA generator", zone: "RW 07", capacity: "hall lights + medicine fridge", status: "available" },
  { capability: "medicine_fridge", label: "Posko medicine fridge", zone: "RW 06", capacity: "labelled bags, logged in/out", status: "available" },
  { capability: "first_aid", label: "Posko health post team", zone: "RW 06", capacity: "daytime basic care", status: "available" },
  { capability: "clean_water", label: "Water tank refill", zone: "RW 07", capacity: "while tank lasts", status: "on_request" },
];

export function getPoskoState() {
  return {
    ok: true,
    desk: "Posko Tetangga partner neighborhood post",
    demo_data: true,
    note: "Registry is fictional demo data for the Open Agentic Web Challenge.",
    zones: ["RW 06", "RW 07"],
    capabilities: [...new Set(POSKO_RESOURCES.map((r) => r.capability))],
    cannot_do: ["dispatch rescue teams (call 112)", "share names or phone numbers", "promise a resource before posko confirmation"],
  };
}

export function listShelterCapacity() {
  const shelters = POSKO_RESOURCES.filter((r) => r.capability === "shelter")
    .map((r) => ({ ...r, demo_data: true }));
  return {
    ok: true,
    shelters,
    total_capacity_people: shelters.reduce((a, s) => a + (s.capacity_people || 0), 0),
    next_step: "Request through the posko desk in person; capacity is confirmed on arrival, not reserved by chat.",
  };
}

export function checkResource(args = {}) {
  const need = String(args.need || args.capability || "").toLowerCase();
  const matches = POSKO_RESOURCES.filter((r) =>
    need.includes(r.capability.replace("_", " ")) || need.includes(r.capability) ||
    (r.capability === "medicine_fridge" && /medicine|insulin|fridge|obat/.test(need)) ||
    (r.capability === "boat" && /perahu/.test(need)) ||
    (r.capability === "generator" && /genset/.test(need)) ||
    (r.capability === "shelter" && /hall|mengungsi|pengungsian/.test(need)));
  if (!matches.length) {
    return { ok: false, reason: `No posko resource matches "${need}". Capabilities: ${[...new Set(POSKO_RESOURCES.map((r) => r.capability))].join(", ")}.` };
  }
  return { ok: true, matches: matches.map((r) => ({ ...r, demo_data: true })), privacy: "Capability and zone only." };
}

export const ACTIONS = {
  get_posko_state: {
    effect: "read",
    description: "Read the posko desk's zones, capabilities, and limits (demo registry).",
    parameters: { type: "object", properties: {}, additionalProperties: false },
    run: () => getPoskoState(),
  },
  list_shelter_capacity: {
    effect: "read",
    description: "List posko shelter spaces with capacity in people, zone, and status (demo registry).",
    parameters: { type: "object", properties: {}, additionalProperties: false },
    run: () => listShelterCapacity(),
  },
  check_resource: {
    effect: "read",
    description: "Check whether the posko can offer a capability such as boat, generator, or medicine fridge (demo registry).",
    parameters: {
      type: "object",
      properties: { need: { type: "string", description: "Capability needed." } },
      required: ["need"],
      additionalProperties: false,
    },
    run: (args) => checkResource(args),
  },
};
