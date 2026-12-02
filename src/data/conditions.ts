import type { Condition } from "@/types";

export const conditions: Record<Condition, { label: string; note: string }> = {
  "open-box": { label: "New – Open Box", note: "Unused appliance with opened or damaged packaging." },
  "like-new": { label: "Like New", note: "Fully functional with little to no visible wear." },
  "tested-return": { label: "Customer Return – Tested", note: "Tested for operation. Minor signs of use may be present." },
  "scratch-dent": { label: "Scratch & Dent", note: "Fully functional with cosmetic marks. Ask the outlet about the specific unit." },
};
