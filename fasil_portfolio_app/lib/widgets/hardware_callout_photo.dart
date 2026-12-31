import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../theme/app_theme.dart';

class HardwareCalloutPin {
  const HardwareCalloutPin({
    required this.xFrac,
    required this.yFrac,
    required this.label,
    required this.detail,
    this.isAmber = false,
  });

  final double xFrac;
  final double yFrac;
  final String label;
  final String detail;
  final bool isAmber;
}

/// Verified hardware inspection callout pins matching the web portfolio.
/// STRICT RULE: Describes ONLY assemblies visibly present in each photo.
const Map<String, List<HardwareCalloutPin>> hardwareCalloutsByAsset = {
  'assets/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg': [
    HardwareCalloutPin(
      xFrac: 0.54,
      yFrac: 0.22,
      label: 'Oxygen Flowmeter',
      detail: 'Front-mounted vertical flow indicator on the angled panel.',
    ),
    HardwareCalloutPin(
      xFrac: 0.45,
      yFrac: 0.16,
      label: 'Display Bay',
      detail: 'Recessed cutout prepared for front instrumentation readout.',
      isAmber: true,
    ),
    HardwareCalloutPin(
      xFrac: 0.72,
      yFrac: 0.49,
      label: 'Thermal Ventilation',
      detail: 'Side fan aperture and slotted sheet-metal louvers.',
    ),
  ],
  'assets/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg': [
    HardwareCalloutPin(
      xFrac: 0.40,
      yFrac: 0.66,
      label: 'Surge / Pressure Tank',
      detail: 'Blue internal tank mounted in the slotted steel frame.',
    ),
    HardwareCalloutPin(
      xFrac: 0.59,
      yFrac: 0.44,
      label: 'Copper Cooling Coil',
      detail: 'Coiled copper tubing acting as compressed-air heat exchanger.',
      isAmber: true,
    ),
    HardwareCalloutPin(
      xFrac: 0.24,
      yFrac: 0.36,
      label: 'Slotted Steel Frame',
      detail: 'Locally serviceable frame simplifying maintenance access.',
    ),
  ],
  'assets/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg': [
    HardwareCalloutPin(
      xFrac: 0.48,
      yFrac: 0.46,
      label: 'Twin PSA Sieve Columns',
      detail: 'Parallel aluminum adsorption columns for oxygen separation.',
    ),
    HardwareCalloutPin(
      xFrac: 0.52,
      yFrac: 0.22,
      label: 'Pneumatic Manifold',
      detail: 'Upper tubing and valve routing connecting the twin columns.',
      isAmber: true,
    ),
  ],
  'assets/images/projects/cnc-pcb-mill/full-frame-overview.jpg': [
    HardwareCalloutPin(
      xFrac: 0.49,
      yFrac: 0.41,
      label: 'Z-Axis Rotary Spindle',
      detail: 'Vertical spindle mounted on the 3D-printed Z carriage.',
    ),
    HardwareCalloutPin(
      xFrac: 0.51,
      yFrac: 0.55,
      label: 'MDF Workbed',
      detail: 'Sacrificial MDF surface supporting copper-clad PCB stock.',
      isAmber: true,
    ),
    HardwareCalloutPin(
      xFrac: 0.22,
      yFrac: 0.72,
      label: 'Acrylic PCB MILL Box',
      detail: 'Clear protective enclosure housing driver electronics.',
    ),
  ],
  'assets/images/projects/cnc-pcb-mill/estop-and-z-axis-detail.jpg': [
    HardwareCalloutPin(
      xFrac: 0.50,
      yFrac: 0.54,
      label: 'Emergency Stop',
      detail: 'Industrial latching red E-stop button.',
      isAmber: true,
    ),
    HardwareCalloutPin(
      xFrac: 0.34,
      yFrac: 0.74,
      label: '3-Button Panel',
      detail: 'Red, green, and yellow manual operator switches.',
    ),
  ],
  'assets/images/projects/cleanslice-robot/chassis-front-three-quarter.jpg': [
    HardwareCalloutPin(
      xFrac: 0.47,
      yFrac: 0.34,
      label: '2-Wheel Body',
      detail: 'Orange/black compact differential-drive chassis.',
      isAmber: true,
    ),
    HardwareCalloutPin(
      xFrac: 0.47,
      yFrac: 0.23,
      label: 'Power Regulator',
      detail: 'Top-mounted blue DC-DC power module.',
    ),
    HardwareCalloutPin(
      xFrac: 0.39,
      yFrac: 0.65,
      label: 'Drive Wheels',
      detail: 'Green 3D-printed wheels with white stepper mounts.',
    ),
  ],
  'assets/images/projects/cleanslice-robot/rear-embedded-electronics.jpg': [
    HardwareCalloutPin(
      xFrac: 0.55,
      yFrac: 0.44,
      label: 'Pico WH + Perfboard',
      detail: 'Rear green perfboard mounting Raspberry Pi Pico WH.',
    ),
    HardwareCalloutPin(
      xFrac: 0.65,
      yFrac: 0.47,
      label: 'Dual Stepper Drivers',
      detail: 'Heatsinked driver modules for differential wheel axes.',
      isAmber: true,
    ),
  ],
  'assets/images/projects/colour-mixing-machine/front-cmyk-dosing.jpg': [
    HardwareCalloutPin(
      xFrac: 0.51,
      yFrac: 0.28,
      label: 'CMYK Reservoirs',
      detail: 'Four orange vertical C, M, Y, K pigment reservoirs.',
      isAmber: true,
    ),
    HardwareCalloutPin(
      xFrac: 0.51,
      yFrac: 0.53,
      label: 'Dispensing Manifold',
      detail: 'Curved nozzles converging over the dosing station.',
    ),
    HardwareCalloutPin(
      xFrac: 0.49,
      yFrac: 0.69,
      label: 'Weighing Platform',
      detail: 'Circular gravimetric load-cell platform (HX711).',
    ),
  ],
};

/// Uncropped hardware photograph that displays verified interactive callout pins
/// when CAD Blueprint Mode is enabled.
class HardwareCalloutPhoto extends StatefulWidget {
  const HardwareCalloutPhoto({
    super.key,
    required this.assetPath,
    required this.blueprintMode,
    this.padding = const EdgeInsets.all(6),
  });

  final String assetPath;
  final bool blueprintMode;
  final EdgeInsets padding;

  @override
  State<HardwareCalloutPhoto> createState() => _HardwareCalloutPhotoState();
}

class _HardwareCalloutPhotoState extends State<HardwareCalloutPhoto> {
  int? _activeIdx;

  @override
  Widget build(BuildContext context) {
    final pins = hardwareCalloutsByAsset[widget.assetPath] ?? const [];
    final activePin = (_activeIdx != null && _activeIdx! < pins.length)
        ? pins[_activeIdx!]
        : null;

    return LayoutBuilder(
      builder: (context, constraints) => Stack(
        fit: StackFit.expand,
        children: [
          Padding(
            padding: widget.padding,
            child: ColorFiltered(
              colorFilter: widget.blueprintMode
                  ? const ColorFilter.matrix(<double>[
                      0.82, 0.08, 0.05, 0, 0,
                      0.05, 0.88, 0.08, 0, 0,
                      0.05, 0.12, 0.90, 0, 0,
                      0, 0, 0, 1, 0,
                    ])
                  : const ColorFilter.mode(Colors.transparent, BlendMode.dst),
              child: Image.asset(widget.assetPath, fit: BoxFit.contain),
            ),
          ),
          if (widget.blueprintMode && pins.isNotEmpty) ...[
            for (var i = 0; i < pins.length; i++)
              Positioned(
                left: (constraints.maxWidth * pins[i].xFrac - 12)
                    .clamp(4.0, (constraints.maxWidth - 28).clamp(4.0, 999.0)),
                top: (constraints.maxHeight * pins[i].yFrac - 12)
                    .clamp(4.0, (constraints.maxHeight - 28).clamp(4.0, 999.0)),
                child: GestureDetector(
                  onTap: () {
                    HapticFeedback.selectionClick();
                    setState(() => _activeIdx = _activeIdx == i ? null : i);
                  },
                  child: Container(
                    width: 24,
                    height: 24,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(
                      color: const Color(0xE60A0D12),
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: pins[i].isAmber
                            ? AppColors.amber
                            : AppColors.tealBright,
                        width: _activeIdx == i ? 2.2 : 1.4,
                      ),
                    ),
                    child: Text(
                      '${i + 1}',
                      style: AppTheme.mono(
                        size: 9.5,
                        color: pins[i].isAmber
                            ? AppColors.amber
                            : AppColors.tealBright,
                        weight: FontWeight.w700,
                      ),
                    ),
                  ),
                ),
              ),
            if (activePin != null)
              Positioned(
                left: 8,
                right: 8,
                bottom: 8,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
                  decoration: BoxDecoration(
                    color: const Color(0xF00A0D12),
                    borderRadius: BorderRadius.circular(10),
                    border: Border.all(
                      color: AppColors.tealBright.withAlpha(130),
                    ),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        activePin.label.toUpperCase(),
                        style: AppTheme.mono(
                          size: 9,
                          color: AppColors.tealBright,
                          weight: FontWeight.w700,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        activePin.detail,
                        style: const TextStyle(fontSize: 10.5, color: Colors.white),
                      ),
                    ],
                  ),
                ),
              ),
          ],
        ],
      ),
    );
  }
}
