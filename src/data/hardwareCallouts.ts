/**
 * Verified hardware inspection callout pins for CAD Blueprint Mode (`Shift+B`).
 * STRICT RULE: Every pin describes ONLY assemblies clearly visible in the photo
 * or explicitly verified in the uploaded project documentation. Zero invented specs.
 */

export interface HardwareCalloutPin {
  id: string;
  /** Position in percent inside the displayed image container */
  x: number;
  y: number;
  label: string;
  detail: string;
  accent?: "teal" | "amber";
}

export const hardwareCalloutsBySrc: Record<string, HardwareCalloutPin[]> = {
  // ── OVSI Oxygen Concentrator ──
  "/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg": [
    {
      id: "ovsi-flowmeter",
      x: 54,
      y: 22,
      label: "Oxygen Flowmeter",
      detail: "Front-mounted vertical flow indicator aligned along the angled instrument panel.",
      accent: "teal",
    },
    {
      id: "ovsi-display-bay",
      x: 45,
      y: 16,
      label: "Display Bay",
      detail: "Recessed front panel cutout prepared for instrumentation readout.",
      accent: "amber",
    },
    {
      id: "ovsi-vent-fan",
      x: 72,
      y: 49,
      label: "Thermal Ventilation",
      detail: "Side fan aperture and slotted sheet-metal louvers for internal cooling airflow.",
      accent: "teal",
    },
  ],
  "/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg": [
    {
      id: "ovsi-surge-tank",
      x: 40,
      y: 66,
      label: "Surge / Pressure Tank",
      detail: "Blue internal tank integrated within the slotted steel chassis frame.",
      accent: "teal",
    },
    {
      id: "ovsi-copper-coil",
      x: 59,
      y: 44,
      label: "Copper Cooling Coil",
      detail: "Coiled copper tubing acting as heat exchanger for compressed air.",
      accent: "amber",
    },
    {
      id: "ovsi-chassis-frame",
      x: 24,
      y: 36,
      label: "Slotted Steel Frame",
      detail: "Locally serviceable internal chassis simplifying maintenance access.",
      accent: "teal",
    },
  ],
  "/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg": [
    {
      id: "ovsi-psa-columns",
      x: 48,
      y: 46,
      label: "Twin PSA Sieve Columns",
      detail: "Parallel aluminum adsorption columns used in pressure swing adsorption.",
      accent: "teal",
    },
    {
      id: "ovsi-manifold",
      x: 52,
      y: 22,
      label: "Pneumatic Manifold",
      detail: "Upper valve/tubing routing linking the twin sieve beds.",
      accent: "amber",
    },
  ],

  // ── Local-Material CNC PCB Milling Machine ──
  "/images/projects/cnc-pcb-mill/full-frame-overview.jpg": [
    {
      id: "cnc-spindle",
      x: 49,
      y: 41,
      label: "Z-Axis Rotary Spindle",
      detail: "Vertical milling spindle mounted on the 3D-printed Z-axis carriage.",
      accent: "teal",
    },
    {
      id: "cnc-workbed",
      x: 51,
      y: 55,
      label: "MDF Workbed",
      detail: "Sacrificial MDF surface supporting copper-clad PCB stock during milling.",
      accent: "amber",
    },
    {
      id: "cnc-linear-rail",
      x: 72,
      y: 63,
      label: "Linear Rail & Leadscrew",
      detail: "Smooth guide rods paired with threaded leadscrew axis drive.",
      accent: "teal",
    },
    {
      id: "cnc-acrylic-box",
      x: 22,
      y: 72,
      label: "Acrylic PCB MILL Controller",
      detail: "Clear acrylic protective enclosure housing driver electronics and wiring.",
      accent: "teal",
    },
  ],
  "/images/projects/cnc-pcb-mill/estop-and-z-axis-detail.jpg": [
    {
      id: "cnc-estop",
      x: 50,
      y: 54,
      label: "Emergency Stop Switch",
      detail: "Industrial latching red E-stop button positioned for instant reach.",
      accent: "amber",
    },
    {
      id: "cnc-operator-btns",
      x: 34,
      y: 74,
      label: "3-Button Operator Panel",
      detail: "Tactile red, green, and yellow manual control switches.",
      accent: "teal",
    },
    {
      id: "cnc-z-carriage",
      x: 50,
      y: 34,
      label: "Z-Axis Carriage",
      detail: "3D-printed carriage assembly guiding the vertical milling axis.",
      accent: "teal",
    },
  ],

  // ── CleanSlice Autonomous Floor-Cleaning Robot ──
  "/images/projects/cleanslice-robot/chassis-front-three-quarter.jpg": [
    {
      id: "cs-chassis",
      x: 47,
      y: 34,
      label: "Orange / Black 2-Wheel Body",
      detail: "Compact differential-drive prototype chassis shell.",
      accent: "amber",
    },
    {
      id: "cs-regulator",
      x: 47,
      y: 23,
      label: "Power Regulator Module",
      detail: "Top-mounted blue DC-DC power stage distributing regulated rails.",
      accent: "teal",
    },
    {
      id: "cs-wheels",
      x: 39,
      y: 65,
      label: "3D-Printed Drive Wheels",
      detail: "Custom green differential-drive wheels paired with white stepper mounts.",
      accent: "teal",
    },
  ],
  "/images/projects/cleanslice-robot/rear-embedded-electronics.jpg": [
    {
      id: "cs-perfboard",
      x: 55,
      y: 44,
      label: "Raspberry Pi Pico WH + Perfboard",
      detail: "Rear green perfboard carrier mounting the embedded microcontroller.",
      accent: "teal",
    },
    {
      id: "cs-drivers",
      x: 65,
      y: 47,
      label: "Dual Stepper Drivers",
      detail: "Heatsinked stepper motor driver modules controlling left/right wheel axes.",
      accent: "amber",
    },
  ],

  // ── AI-Based Automatic Colour-Mixing Machine ──
  "/images/projects/colour-mixing-machine/front-cmyk-dosing.jpg": [
    {
      id: "cm-reservoirs",
      x: 51,
      y: 28,
      label: "Four CMYK Reservoirs",
      detail: "Four orange vertical pigment reservoirs visibly arranged C, M, Y, and K.",
      accent: "amber",
    },
    {
      id: "cm-nozzles",
      x: 51,
      y: 53,
      label: "Dispensing Manifold",
      detail: "Curved outlet nozzles converging over the central dosing station.",
      accent: "teal",
    },
    {
      id: "cm-scale",
      x: 49,
      y: 69,
      label: "Gravimetric Weighing Platform",
      detail: "Circular platform integrated with HX711 load-cell mass feedback.",
      accent: "teal",
    },
  ],
  "/images/projects/colour-mixing-machine/rear-enclosure-ventilation.jpg": [
    {
      id: "cm-rear-vents",
      x: 52,
      y: 52,
      label: "Honeycomb Ventilation Enclosure",
      detail: "3D-printed rear housing enclosing control electronics and pumps.",
      accent: "teal",
    },
  ],
};
