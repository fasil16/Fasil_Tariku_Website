import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../data/portfolio_data.dart';
import '../../theme/app_theme.dart';

/// Six live, touch-interactive procedural CAD schematics rendered via CustomPainter.
/// Zero stock imagery — crisp at any DPI and interactive right inside cards & spec sheets:
///  • Oxygen Concentrator → tap to boost airflow speed
///  • Delta 3D Printer    → drag finger to steer effector print head
///  • CNC PCB Mill        → animated gantry carving glowing traces + micro-sparks
///  • Assistive Suite     → acoustic heartbeat wave + ultrasonic Smart Cane rings
///  • Turbo Ventilator    → swipe horizontally to impart physics spin momentum
///  • COVID-19 PPE        → sequential shield assembly + counter rising to 2,000+
class InteractiveSchematic extends StatefulWidget {
  const InteractiveSchematic({
    super.key,
    required this.kind,
    this.height = 170,
    this.interactive = true,
    this.showHint = false,
  });

  final SchematicKind kind;
  final double height;
  final bool interactive;
  final bool showHint;

  @override
  State<InteractiveSchematic> createState() => _InteractiveSchematicState();
}

class _InteractiveSchematicState extends State<InteractiveSchematic>
    with SingleTickerProviderStateMixin {
  late final AnimationController _ticker = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 6),
  )..repeat();

  double _time = 0;
  double _lastTick = 0;

  // Oxygen boost state
  double _flowBoost = 1.0;

  // Delta printer finger steering target (normalized -1..1)
  Offset _deltaTarget = Offset.zero;
  bool _isDraggingDelta = false;

  // Turbine physics momentum state
  double _turbineAngle = 0;
  double _turbineVelocity = 1.6;

  @override
  void initState() {
    super.initState();
    _ticker.addListener(_onTick);
  }

  void _onTick() {
    final now = _ticker.value;
    var dt = now - _lastTick;
    if (dt < 0) dt += 1.0;
    _lastTick = now;
    final dtSec = (dt * 6.0).clamp(0.0, 0.08);

    _time += dtSec * _flowBoost;
    _flowBoost = 1.0 + (_flowBoost - 1.0) * 0.96;

    // Turbine angular physics decay back toward gentle breeze
    _turbineAngle += _turbineVelocity * dtSec;
    _turbineVelocity = 1.6 + (_turbineVelocity - 1.6) * 0.985;
  }

  @override
  void dispose() {
    _ticker.dispose();
    super.dispose();
  }

  void _onTap() {
    if (!widget.interactive) return;
    if (widget.kind == SchematicKind.oxygen) {
      HapticFeedback.lightImpact();
      setState(() => _flowBoost = 3.2);
    } else if (widget.kind == SchematicKind.turbine) {
      HapticFeedback.lightImpact();
      setState(() => _turbineVelocity += 5.5);
    } else if (widget.kind == SchematicKind.ppe) {
      HapticFeedback.selectionClick();
      _time = 0;
    }
  }

  void _onPanUpdate(DragUpdateDetails d, Size size) {
    if (!widget.interactive) return;
    if (widget.kind == SchematicKind.delta) {
      final nx = ((d.localPosition.dx / size.width) * 2 - 1).clamp(-0.65, 0.65);
      final ny = ((d.localPosition.dy / size.height) * 2 - 1).clamp(-0.45, 0.45);
      setState(() {
        _isDraggingDelta = true;
        _deltaTarget = Offset(nx, ny);
      });
    } else if (widget.kind == SchematicKind.turbine) {
      setState(() => _turbineVelocity = (_turbineVelocity + d.delta.dx * 0.12).clamp(-18.0, 18.0));
    }
  }

  void _onPanEnd(_) {
    if (widget.kind == SchematicKind.delta) {
      setState(() => _isDraggingDelta = false);
    }
  }

  String get _hintLabel => switch (widget.kind) {
        SchematicKind.oxygen => 'TAP TO BOOST O₂ FLOW',
        SchematicKind.delta => 'DRAG TO STEER NOZZLE',
        SchematicKind.turbine => 'SWIPE TO SPIN ROTOR',
        SchematicKind.ppe => 'TAP TO REPLAY BATCH',
        SchematicKind.cnc => 'LIVE TRACE MILLING',
        SchematicKind.assistive => 'ACOUSTIC + ULTRASONIC',
        SchematicKind.evkart => 'IN SIZING · EV ARCHITECTURE',
        SchematicKind.nexasense => 'EDGE HUB · MVP ARCHITECTURE',
      };

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final size = Size(constraints.maxWidth, widget.height);
        return GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: widget.interactive ? _onTap : null,
          onPanUpdate: widget.interactive ? (d) => _onPanUpdate(d, size) : null,
          onPanEnd: widget.interactive ? _onPanEnd : null,
          child: ClipRRect(
            borderRadius: BorderRadius.circular(14),
            child: Container(
              height: widget.height,
              width: double.infinity,
              color: const Color(0xFF0A0D12),
              child: Stack(
                fit: StackFit.expand,
                children: [
                  RepaintBoundary(
                    child: AnimatedBuilder(
                      animation: _ticker,
                      builder: (context, _) => CustomPaint(
                        painter: _SchematicPainter(
                          kind: widget.kind,
                          t: _time,
                          boost: _flowBoost,
                          deltaTarget: _deltaTarget,
                          manualDelta: _isDraggingDelta,
                          turbineAngle: _turbineAngle,
                          turbineSpeed: _turbineVelocity.abs(),
                        ),
                      ),
                    ),
                  ),
                  if (widget.showHint)
                    Positioned(
                      right: 10,
                      bottom: 8,
                      child: Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 8,
                          vertical: 3,
                        ),
                        decoration: BoxDecoration(
                          color: const Color(0xFF121720).withAlpha(220),
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(
                            color: AppColors.tealBright.withAlpha(80),
                          ),
                        ),
                        child: Text(
                          _hintLabel,
                          style: AppTheme.mono(
                            size: 8.5,
                            color: AppColors.tealBright,
                            letterSpacing: 0.9,
                          ),
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _SchematicPainter extends CustomPainter {
  _SchematicPainter({
    required this.kind,
    required this.t,
    required this.boost,
    required this.deltaTarget,
    required this.manualDelta,
    required this.turbineAngle,
    required this.turbineSpeed,
  });

  final SchematicKind kind;
  final double t;
  final double boost;
  final Offset deltaTarget;
  final bool manualDelta;
  final double turbineAngle;
  final double turbineSpeed;

  static const _bg = Color(0xFF0A0D12);
  static const _panel = Color(0xFF131924);
  static const _stroke = Color(0xFFE2E8F0);
  static const _muted = Color(0xFF708096);
  static const _teal = Color(0xFF2DD4BF);
  static const _amber = Color(0xFFF59E0B);

  @override
  void paint(Canvas canvas, Size size) {
    final scaleX = size.width / 400.0;
    final scaleY = size.height / 240.0;
    final s = math.min(scaleX, scaleY);
    final ox = (size.width - 400 * s) / 2;
    final oy = (size.height - 240 * s) / 2;

    // Background drafting grid (full bleed)
    final gridPaint = Paint()
      ..color = const Color(0xFF94A3B8).withAlpha(18)
      ..strokeWidth = 0.6;
    for (double x = 0; x < size.width; x += 20) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), gridPaint);
    }
    for (double y = 0; y < size.height; y += 20) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y), gridPaint);
    }

    canvas.save();
    canvas.translate(ox, oy);
    canvas.scale(s, s);

    // Subtle border frame
    canvas.drawRRect(
      RRect.fromRectAndRadius(
        const Rect.fromLTWH(10, 10, 380, 220),
        const Radius.circular(6),
      ),
      Paint()
        ..color = const Color(0xFF94A3B8).withAlpha(42)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 0.9,
    );

    switch (kind) {
      case SchematicKind.oxygen:
        _paintOxygen(canvas);
      case SchematicKind.delta:
        _paintDelta(canvas);
      case SchematicKind.cnc:
        _paintCnc(canvas);
      case SchematicKind.assistive:
        _paintAssistive(canvas);
      case SchematicKind.turbine:
        _paintTurbine(canvas);
      case SchematicKind.ppe:
        _paintPpe(canvas);
      case SchematicKind.evkart:
        _paintEvKart(canvas);
      case SchematicKind.nexasense:
        _paintNexaSense(canvas);
    }

    canvas.restore();
  }

  void _label(Canvas canvas, String text, Offset pos, Color color,
      {double size = 8.5, TextAlign align = TextAlign.left}) {
    final tp = TextPainter(
      text: TextSpan(
        text: text,
        style: TextStyle(
          color: color,
          fontSize: size,
          fontFamily: 'monospace',
          letterSpacing: 0.8,
          fontWeight: FontWeight.w600,
        ),
      ),
      textDirection: TextDirection.ltr,
      textAlign: align,
    )..layout();
    var dx = pos.dx;
    if (align == TextAlign.center) dx -= tp.width / 2;
    if (align == TextAlign.right) dx -= tp.width;
    tp.paint(canvas, Offset(dx, pos.dy));
  }

  void _paintOxygen(Canvas canvas) {
    final line = Paint()
      ..color = _stroke
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5;
    final tealLine = Paint()
      ..color = _teal
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.6;
    final fill = Paint()..color = _panel;

    _label(canvas, 'FIG.01 · OVSI PSA O₂ SCHEMATIC', const Offset(22, 18), _muted,
        size: 7.5);
    _label(canvas, '10 LPM · 90±3%', const Offset(378, 18), _teal,
        size: 7.5, align: TextAlign.right);

    // Filter
    final filterRect = RRect.fromRectAndRadius(
      const Rect.fromLTWH(28, 92, 38, 44),
      const Radius.circular(4),
    );
    canvas.drawRRect(filterRect, fill);
    canvas.drawRRect(filterRect, line);
    for (var i = 0; i < 4; i++) {
      final x = 36.0 + i * 7.5;
      canvas.drawLine(
        Offset(x, 100),
        Offset(x, 128),
        Paint()..color = _muted..strokeWidth = 1.0,
      );
    }
    _label(canvas, '0.5µm', const Offset(47, 142), _muted,
        size: 6.8, align: TextAlign.center);

    // Rotating compressor
    const compCenter = Offset(108, 114);
    canvas.drawCircle(compCenter, 22, fill);
    canvas.drawCircle(compCenter, 22, line);
    canvas.save();
    canvas.translate(compCenter.dx, compCenter.dy);
    canvas.rotate(t * 2.2);
    canvas.drawLine(const Offset(-16, 0), const Offset(16, 0), tealLine);
    canvas.drawLine(const Offset(0, -16), const Offset(0, 16), tealLine);
    canvas.restore();
    canvas.drawCircle(compCenter, 5, fill);
    canvas.drawCircle(compCenter, 5, tealLine);
    _label(canvas, 'COMP', const Offset(108, 142), _muted,
        size: 6.8, align: TextAlign.center);

    // Twin PSA Zeolite Sieve Beds
    for (var b = 0; b < 2; b++) {
      final x = 162.0 + b * 54.0;
      final activeBed = (t * 0.6).floor() % 2 == b;
      final rect = RRect.fromRectAndRadius(
        Rect.fromLTWH(x, 60, 40, 102),
        const Radius.circular(16),
      );
      canvas.drawRRect(rect, fill);
      canvas.drawRRect(
        rect,
        Paint()
          ..color = activeBed ? _teal : _stroke.withAlpha(150)
          ..style = PaintingStyle.stroke
          ..strokeWidth = activeBed ? 1.8 : 1.2,
      );
      _label(canvas, b == 0 ? 'BED A' : 'BED B', Offset(x + 20, 72),
          activeBed ? _teal : _muted,
          size: 6.6, align: TextAlign.center);
      for (var r = 0; r < 5; r++) {
        canvas.drawLine(
          Offset(x + 9, 92.0 + r * 12),
          Offset(x + 31, 92.0 + r * 12),
          Paint()
            ..color = (activeBed ? _teal : _muted).withAlpha(140)
            ..strokeWidth = 1.2,
        );
      }
    }

    // Surge Tank
    final tank = RRect.fromRectAndRadius(
      const Rect.fromLTWH(286, 76, 42, 74),
      const Radius.circular(12),
    );
    canvas.drawRRect(tank, fill);
    canvas.drawRRect(tank, tealLine);
    _label(canvas, 'O₂', const Offset(307, 104), _teal,
        size: 13, align: TextAlign.center);
    _label(canvas, '20 PSI', const Offset(307, 155), _muted,
        size: 6.8, align: TextAlign.center);

    // Connecting pipes
    canvas.drawLine(const Offset(66, 114), const Offset(86, 114), tealLine);
    canvas.drawLine(const Offset(130, 114), const Offset(162, 114), tealLine);
    canvas.drawLine(const Offset(256, 114), const Offset(286, 114), tealLine);
    canvas.drawLine(const Offset(328, 114), const Offset(372, 114), tealLine);

    // Animated glowing airflow particles
    final pPaint = Paint()..color = _teal;
    final pGlow = Paint()..color = _teal.withAlpha(75);
    for (var i = 0; i < 6; i++) {
      final frac = ((t * 0.45 + i / 6.0) % 1.0);
      final px = 68.0 + frac * 300.0;
      canvas.drawCircle(Offset(px, 114), 4.5 + (boost - 1) * 0.8, pGlow);
      canvas.drawCircle(Offset(px, 114), 2.3, pPaint);
    }

    // Live animated pressure waveform across bottom
    final wavePath = Path();
    for (double x = 28; x <= 372; x += 4) {
      final y = 198 +
          math.sin(x * 0.065 - t * 5.0) * (7.5 + (boost - 1) * 2.5) *
              math.sin((x - 28) / 344 * math.pi);
      if (x == 28) {
        wavePath.moveTo(x, y);
      } else {
        wavePath.lineTo(x, y);
      }
    }
    canvas.drawPath(wavePath, Paint()..color = _teal.withAlpha(190)..style = PaintingStyle.stroke..strokeWidth = 1.6);
    _label(canvas, '110–260V PROTECTED · 40°C / 95% RH', const Offset(200, 212),
        _muted, size: 6.5, align: TextAlign.center);
  }

  void _paintDelta(Canvas canvas) {
    _label(canvas, 'FIG.05 · DELTA 3D KINEMATICS', const Offset(22, 18), _muted,
        size: 7.5);
    _label(canvas, '3-TOWER FFF', const Offset(378, 18), _teal,
        size: 7.5, align: TextAlign.right);

    const plateCenter = Offset(200, 188);
    canvas.drawOval(
      Rect.fromCenter(center: plateCenter, width: 170, height: 34),
      Paint()..color = _panel,
    );
    canvas.drawOval(
      Rect.fromCenter(center: plateCenter, width: 170, height: 34),
      Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.4,
    );

    // Top crown ellipse
    canvas.drawOval(
      Rect.fromCenter(center: const Offset(200, 50), width: 172, height: 22),
      Paint()..color = _stroke.withAlpha(110)..style = PaintingStyle.stroke..strokeWidth = 1.1,
    );

    // 3 towers
    const txA = 114.0;
    const txB = 286.0;
    const txC = 200.0;
    final towerPaint = Paint()..color = _stroke..strokeWidth = 3.0;
    canvas.drawLine(const Offset(txA, 50), const Offset(txA, 188), towerPaint);
    canvas.drawLine(const Offset(txB, 50), const Offset(txB, 188), towerPaint);
    canvas.drawLine(
      const Offset(txC, 39),
      const Offset(txC, 174),
      Paint()..color = _muted..strokeWidth = 1.8,
    );

    // Compute effector position (auto orbit or finger drag)
    final ex = manualDelta
        ? 200 + deltaTarget.dx * 62
        : 200 + math.sin(t * 1.9) * 34;
    final ey = manualDelta
        ? 130 + deltaTarget.dy * 40
        : 132 + math.cos(t * 3.8) * 14;
    final eff = Offset(ex, ey);

    // Inverse-kinematic carriage heights
    final cA = (ey - 44 + (ex - txA).abs() * 0.14).clamp(58.0, 148.0);
    final cB = (ey - 44 + (ex - txB).abs() * 0.14).clamp(58.0, 148.0);
    final cC = (ey - 54).clamp(48.0, 134.0);

    final armPaint = Paint()..color = _teal..strokeWidth = 1.8;
    // Parallel double arms
    canvas.drawLine(Offset(txA, cA - 3), eff + const Offset(-10, -4), armPaint);
    canvas.drawLine(Offset(txA, cA + 4), eff + const Offset(-6, 0), armPaint);
    canvas.drawLine(Offset(txB, cB - 3), eff + const Offset(10, -4), armPaint);
    canvas.drawLine(Offset(txB, cB + 4), eff + const Offset(6, 0), armPaint);
    canvas.drawLine(Offset(txC - 3, cC), eff + const Offset(-3, -6), armPaint);
    canvas.drawLine(Offset(txC + 3, cC), eff + const Offset(3, -6), armPaint);

    // Carriages
    for (final c in [Offset(txA, cA), Offset(txB, cB), Offset(txC, cC)]) {
      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromCenter(center: c, width: 16, height: 12),
          const Radius.circular(2),
        ),
        Paint()..color = _panel,
      );
      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromCenter(center: c, width: 16, height: 12),
          const Radius.circular(2),
        ),
        Paint()..color = _teal..style = PaintingStyle.stroke..strokeWidth = 1.4,
      );
    }

    // Printed glowing 3D layer trace
    final trace = Path();
    for (var i = 0; i < 40; i++) {
      final a = i / 39 * math.pi * 2;
      final px = 200 + math.cos(a) * 32;
      final py = 186 + math.sin(a) * 7 - ((t * 0.4) % 1.0) * 10;
      if (i == 0) {
        trace.moveTo(px, py);
      } else {
        trace.lineTo(px, py);
      }
    }
    canvas.drawPath(trace, Paint()..color = _teal.withAlpha(170)..style = PaintingStyle.stroke..strokeWidth = 1.8);

    // Effector & glowing hotend nozzle
    final tri = Path()
      ..moveTo(eff.dx - 14, eff.dy - 4)
      ..lineTo(eff.dx + 14, eff.dy - 4)
      ..lineTo(eff.dx + 8, eff.dy + 6)
      ..lineTo(eff.dx - 8, eff.dy + 6)
      ..close();
    canvas.drawPath(tri, Paint()..color = _panel);
    canvas.drawPath(tri, Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.4);
    final nozzle = Path()
      ..moveTo(eff.dx - 4, eff.dy + 6)
      ..lineTo(eff.dx + 4, eff.dy + 6)
      ..lineTo(eff.dx, eff.dy + 16)
      ..close();
    canvas.drawPath(nozzle, Paint()..color = _amber);

    _label(canvas, 'SEIFU-BIT MAKERSPACE', const Offset(200, 212), _muted,
        size: 6.5, align: TextAlign.center);
  }

  void _paintCnc(Canvas canvas) {
    _label(canvas, 'FIG.04 · CNC PCB MILLING GANTRY', const Offset(22, 18), _muted,
        size: 7.5);
    _label(canvas, 'OPEN HW', const Offset(378, 18), _teal,
        size: 7.5, align: TextAlign.right);

    final pcb = RRect.fromRectAndRadius(
      const Rect.fromLTWH(56, 48, 288, 144),
      const Radius.circular(6),
    );
    canvas.drawRRect(pcb, Paint()..color = _panel);
    canvas.drawRRect(pcb, Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.4);

    // Illuminated copper traces
    final tracePaint = Paint()
      ..color = _teal
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.8;
    final p1 = Path()..moveTo(86, 86)..lineTo(148, 86)..lineTo(164, 102)..lineTo(220, 102);
    final p2 = Path()..moveTo(86, 152)..lineTo(164, 152)..lineTo(182, 134)..lineTo(298, 134);
    final p3 = Path()..moveTo(226, 76)..lineTo(260, 76)..lineTo(278, 94)..lineTo(312, 94);
    canvas.drawPath(p1, tracePaint);
    canvas.drawPath(p2, tracePaint);
    canvas.drawPath(p3, tracePaint);

    // MCU block
    final mcu = RRect.fromRectAndRadius(
      const Rect.fromLTWH(178, 96, 44, 44),
      const Radius.circular(3),
    );
    canvas.drawRRect(mcu, Paint()..color = _bg);
    canvas.drawRRect(mcu, Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.3);
    _label(canvas, 'MCU', const Offset(200, 114), _stroke,
        size: 7.5, align: TextAlign.center);

    // Moving spindle X/Y
    final sx = 92 + ((math.sin(t * 1.1) + 1) / 2) * 214;
    final sy = 80 + ((math.cos(t * 0.75) + 1) / 2) * 76;

    // Gantry rail beam
    canvas.drawLine(
      Offset(42, sy),
      Offset(358, sy),
      Paint()..color = _stroke.withAlpha(110)..strokeWidth = 4.0,
    );
    canvas.drawCircle(Offset(sx, sy), 13, Paint()..color = _panel);
    canvas.drawCircle(
      Offset(sx, sy),
      13,
      Paint()..color = _amber..style = PaintingStyle.stroke..strokeWidth = 1.5,
    );
    canvas.drawCircle(Offset(sx, sy), 3.6, Paint()..color = _amber);

    // Micro-spark particles around spindle
    for (var i = 0; i < 6; i++) {
      final a = t * 9.0 + i * (math.pi / 3);
      final r = 7 + ((t * 4 + i * 0.3) % 1.0) * 14;
      canvas.drawCircle(
        Offset(sx + math.cos(a) * r, sy + math.sin(a) * r),
        1.5,
        Paint()..color = _amber.withAlpha(180),
      );
    }

    _label(canvas, 'LOCAL MATERIALS · OPEN-SOURCE FIRMWARE', const Offset(200, 208),
        _muted, size: 6.5, align: TextAlign.center);
  }

  void _paintAssistive(Canvas canvas) {
    _label(canvas, 'FIG.03 · STETHOSCOPE & SMART CANE', const Offset(22, 18), _muted,
        size: 7.5);
    _label(canvas, '6 DEVICES', const Offset(378, 18), _teal,
        size: 7.5, align: TextAlign.right);

    // Divider
    canvas.drawLine(
      const Offset(200, 42),
      const Offset(200, 198),
      Paint()..color = _muted.withAlpha(70)..strokeWidth = 0.8,
    );

    // Acoustic stethoscope icon left
    final steth = Path()
      ..moveTo(74, 56)
      ..cubicTo(62, 100, 82, 122, 106, 122)
      ..cubicTo(130, 122, 150, 100, 138, 56)
      ..moveTo(106, 122)
      ..lineTo(106, 144)
      ..cubicTo(106, 162, 148, 162, 148, 140)
      ..lineTo(148, 128);
    canvas.drawPath(steth, Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.8);
    canvas.drawCircle(const Offset(74, 55), 4, Paint()..color = _teal);
    canvas.drawCircle(const Offset(138, 55), 4, Paint()..color = _teal);
    final pulse = 1 + math.sin(t * 5.0) * 0.12;
    canvas.drawCircle(const Offset(148, 118), 13 * pulse,
        Paint()..color = _teal.withAlpha(65));
    canvas.drawCircle(const Offset(148, 118), 12,
        Paint()..color = _teal..style = PaintingStyle.stroke..strokeWidth = 1.6);

    // Heartbeat ECG wave
    final ecg = Path();
    for (double x = 32; x <= 182; x += 2) {
      final p = ((x - 32 + t * 50) % 75) / 75;
      var dy = 0.0;
      if (p > 0.35 && p < 0.42) dy = -12 * math.sin((p - 0.35) / 0.07 * math.pi);
      if (p >= 0.42 && p < 0.47) dy = 10 * math.sin((p - 0.42) / 0.05 * math.pi);
      final pt = Offset(x, 184 + dy);
      if (x == 32) {
        ecg.moveTo(pt.dx, pt.dy);
      } else {
        ecg.lineTo(pt.dx, pt.dy);
      }
    }
    canvas.drawPath(ecg, Paint()..color = _teal..style = PaintingStyle.stroke..strokeWidth = 1.6);
    _label(canvas, '3D STETHOSCOPE', const Offset(106, 208), _muted,
        size: 6.5, align: TextAlign.center);

    // Smart Cane right with expanding ultrasonic rings
    canvas.drawLine(const Offset(234, 62), const Offset(292, 184),
        Paint()..color = _stroke..strokeWidth = 3.0);
    canvas.drawLine(const Offset(224, 66), const Offset(242, 57),
        Paint()..color = _amber..strokeWidth = 5.0..strokeCap = StrokeCap.round);
    canvas.drawCircle(const Offset(294, 188), 5,
        Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.8);

    // Expanding ultrasonic arcs
    const sensor = Offset(260, 114);
    for (var i = 0; i < 3; i++) {
      final progress = (t * 0.65 + i / 3.0) % 1.0;
      final r = 16.0 + progress * 62.0;
      final alpha = ((1.0 - progress) * 210).round().clamp(0, 255);
      canvas.drawArc(
        Rect.fromCircle(center: sensor, radius: r),
        -0.75,
        0.95,
        false,
        Paint()
          ..color = _teal.withAlpha(alpha)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.8,
      );
    }
    canvas.drawRRect(
      RRect.fromRectAndRadius(const Rect.fromLTWH(344, 78, 26, 62), const Radius.circular(3)),
      Paint()..color = _muted.withAlpha(110)..style = PaintingStyle.stroke..strokeWidth = 1.2,
    );
    _label(canvas, 'SMART CANE', const Offset(296, 208), _muted,
        size: 6.5, align: TextAlign.center);
  }

  void _paintTurbine(Canvas canvas) {
    _label(canvas, 'FIG.06 · TURBO VENTILATOR ROTOR', const Offset(22, 18), _muted,
        size: 7.5);
    _label(canvas, 'PASSIVE · ${turbineSpeed.toStringAsFixed(1)} rad/s',
        const Offset(378, 18), _teal,
        size: 7.2, align: TextAlign.right);

    const c = Offset(200, 122);
    // Incoming wind lines
    for (var i = 0; i < 3; i++) {
      final y = 88.0 + i * 34.0;
      final shift = (t * 48) % 32;
      canvas.drawLine(
        Offset(28 + shift, y),
        Offset(88 + shift, y),
        Paint()..color = _teal.withAlpha(140)..strokeWidth = 1.4,
      );
    }

    canvas.drawCircle(c, 68, Paint()..color = _panel);
    canvas.drawCircle(c, 68, Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.6);

    canvas.save();
    canvas.translate(c.dx, c.dy);
    canvas.rotate(turbineAngle);
    for (var i = 0; i < 12; i++) {
      canvas.save();
      canvas.rotate(i * (math.pi * 2 / 12));
      final blade = Path()
        ..moveTo(0, -14)
        ..quadraticBezierTo(20, -36, 0, -60);
      canvas.drawPath(
        blade,
        Paint()
          ..color = i % 3 == 0 ? _teal : _stroke
          ..style = PaintingStyle.stroke
          ..strokeWidth = i % 3 == 0 ? 2.0 : 1.3,
      );
      canvas.restore();
    }
    canvas.restore();

    canvas.drawCircle(c, 14, Paint()..color = _bg);
    canvas.drawCircle(c, 14, Paint()..color = _teal..style = PaintingStyle.stroke..strokeWidth = 1.8);
    canvas.drawCircle(c, 4, Paint()..color = _amber);

    _label(canvas, 'NIFAS GREEN ENERGY · SWIPE TO SPIN', const Offset(200, 208),
        _muted, size: 6.5, align: TextAlign.center);
  }

  void _paintPpe(Canvas canvas) {
    _label(canvas, 'FIG.02 · COVID-19 RAPID PPE BATCH', const Offset(22, 18), _muted,
        size: 7.5);
    final cycle = (t * 0.25) % 1.0;
    final count = (cycle * 2000).round().clamp(0, 2000);
    _label(canvas, '$count+ UNITS', const Offset(378, 18), _amber,
        size: 7.8, align: TextAlign.right);

    // Shield profile left
    final visor = Path()
      ..moveTo(64, 72)
      ..quadraticBezierTo(116, 48, 168, 72)
      ..lineTo(168, 162)
      ..quadraticBezierTo(116, 186, 64, 162)
      ..close();
    canvas.drawPath(visor, Paint()..color = _panel);
    canvas.drawPath(visor, Paint()..color = _stroke..style = PaintingStyle.stroke..strokeWidth = 1.6);
    final brow = Path()
      ..moveTo(60, 72)
      ..quadraticBezierTo(116, 44, 172, 72);
    canvas.drawPath(brow, Paint()..color = _teal..style = PaintingStyle.stroke..strokeWidth = 3.2);

    // Synchronized batch matrix assembling right
    final lit = (cycle * 40).round();
    for (var idx = 0; idx < 40; idx++) {
      final col = idx % 8;
      final row = idx ~/ 8;
      final rect = RRect.fromRectAndRadius(
        Rect.fromLTWH(214 + col * 19.5, 64 + row * 22.0, 13, 15),
        const Radius.circular(2.5),
      );
      final active = idx <= lit;
      canvas.drawRRect(
        rect,
        Paint()
          ..color = active
              ? (idx % 6 == 0 ? _amber : _teal).withAlpha(200)
              : _muted.withAlpha(45),
      );
    }

    _label(canvas, 'FRONTLINE HOSPITAL DISTRIBUTION', const Offset(200, 208),
        _muted, size: 6.5, align: TextAlign.center);
  }

  void _paintEvKart(Canvas canvas) {
    final stroke = Paint()
      ..color = _stroke
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.6;
    final amberLine = Paint()
      ..color = _amber
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.6;
    final tealLine = Paint()
      ..color = _teal
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.4;
    final fill = Paint()..color = _panel;

    _label(canvas, 'FIG.07 · ELECTRIC KART ARCHITECTURE', const Offset(22, 18),
        _muted, size: 7.5);
    _label(canvas, 'IN SIZING / PRE-BENCH', const Offset(378, 18), _amber,
        size: 7.2, align: TextAlign.right);

    // Tubular chassis outline
    final chassis = RRect.fromRectAndRadius(
      const Rect.fromLTWH(88, 66, 224, 108),
      const Radius.circular(18),
    );
    canvas.drawRRect(chassis, fill);
    canvas.drawRRect(chassis, stroke);

    // Four wheels
    for (final r in const [
      Rect.fromLTWH(78, 52, 42, 18),
      Rect.fromLTWH(78, 170, 42, 18),
      Rect.fromLTWH(276, 48, 52, 22),
      Rect.fromLTWH(276, 170, 52, 22),
    ]) {
      final rr = RRect.fromRectAndRadius(r, const Radius.circular(5));
      canvas.drawRRect(rr, fill);
      canvas.drawRRect(rr, stroke);
    }

    // Front steering / E-Stop & VCU
    canvas.drawRRect(
      RRect.fromRectAndRadius(const Rect.fromLTWH(106, 94, 42, 52), const Radius.circular(5)),
      tealLine,
    );
    _label(canvas, 'VCU', const Offset(127, 114), _teal, size: 7.2, align: TextAlign.center);
    _label(canvas, 'E-STOP', const Offset(127, 125), _amber, size: 6.0, align: TextAlign.center);

    // Center Traction Battery Pack + BMS
    canvas.drawRRect(
      RRect.fromRectAndRadius(const Rect.fromLTWH(164, 88, 72, 64), const Radius.circular(6)),
      amberLine,
    );
    _label(canvas, 'PACK + BMS', const Offset(200, 114), _amber, size: 6.8, align: TextAlign.center);
    _label(canvas, 'THERMAL / OC', const Offset(200, 126), _muted, size: 5.8, align: TextAlign.center);

    // Rear controller + motor & axle
    canvas.drawRRect(
      RRect.fromRectAndRadius(const Rect.fromLTWH(252, 92, 44, 56), const Radius.circular(5)),
      tealLine,
    );
    _label(canvas, 'MOTOR', const Offset(274, 114), _teal, size: 6.4, align: TextAlign.center);
    _label(canvas, 'AXLE', const Offset(274, 125), _muted, size: 5.8, align: TextAlign.center);
    canvas.drawLine(const Offset(302, 70), const Offset(302, 170), stroke);

    // Animated telemetry pulse along bus
    final p = (t * 0.45) % 1.0;
    final px = 148.0 + p * 104.0;
    canvas.drawLine(const Offset(148, 120), const Offset(164, 120), amberLine);
    canvas.drawLine(const Offset(236, 120), const Offset(252, 120), tealLine);
    canvas.drawCircle(Offset(px, 120), 3.4, Paint()..color = _amber);

    // Front brake line glow
    final pulse = 0.5 + 0.5 * math.sin(t * 2.5);
    canvas.drawCircle(
      const Offset(98, 120),
      5.0 + pulse * 2.0,
      Paint()..color = _teal.withAlpha((100 + pulse * 100).round()),
    );

    _label(canvas, 'CHASSIS · BMS · VCU · TELEMETRY — BUILD LOG UPCOMING',
        const Offset(200, 208), _muted, size: 6.3, align: TextAlign.center);
  }

  void _paintNexaSense(Canvas canvas) {
    final fill = Paint()..color = _panel;
    final stroke = Paint()
      ..color = _stroke
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.4;
    final tealLine = Paint()
      ..color = _teal
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5;

    _label(canvas, 'FIG.08 · NEXASENSE EDGE IOT ECOSYSTEM', const Offset(22, 18),
        _muted, size: 7.5);
    _label(canvas, 'MVP ARCHITECTURE', const Offset(378, 18), _teal,
        size: 7.2, align: TextAlign.right);

    const hubCenter = Offset(200, 120);
    final nodes = <(Offset, String, Color)>[
      (const Offset(72, 74), 'WATER', _teal),
      (const Offset(72, 120), 'POWER', _amber),
      (const Offset(72, 166), 'FIRE / ENV', _stroke),
      (const Offset(328, 78), 'MQTT / MB', _teal),
      (const Offset(328, 120), 'FASTAPI', _stroke),
      (const Offset(328, 162), 'TSDB + UI', _teal),
    ];

    // Links + animated telemetry packets
    for (var i = 0; i < nodes.length; i++) {
      final n = nodes[i];
      canvas.drawLine(
        n.$1,
        hubCenter,
        Paint()
          ..color = n.$3.withAlpha(115)
          ..strokeWidth = 1.2,
      );
      final frac = ((t * 0.42 + i * 0.17) % 1.0);
      final dot = i < 3
          ? Offset.lerp(n.$1, hubCenter, frac)!
          : Offset.lerp(hubCenter, n.$1, frac)!;
      canvas.drawCircle(dot, 2.8, Paint()..color = n.$3);
    }

    // Sensor / backend boxes
    for (final n in nodes) {
      final r = RRect.fromRectAndRadius(
        Rect.fromCenter(center: n.$1, width: 78, height: 28),
        const Radius.circular(6),
      );
      canvas.drawRRect(r, fill);
      canvas.drawRRect(r, Paint()..color = n.$3.withAlpha(190)..style = PaintingStyle.stroke..strokeWidth = 1.2);
      _label(canvas, n.$2, Offset(n.$1.dx, n.$1.dy - 4), n.$3,
          size: 6.4, align: TextAlign.center);
    }

    // Central NEXA Core hub
    final hubRect = RRect.fromRectAndRadius(
      Rect.fromCenter(center: hubCenter, width: 96, height: 64),
      const Radius.circular(10),
    );
    canvas.drawRRect(hubRect, fill);
    canvas.drawRRect(hubRect, tealLine);
    canvas.drawRRect(hubRect.deflate(5), Paint()..color = _teal.withAlpha(45)..style = PaintingStyle.stroke..strokeWidth = 0.8);
    _label(canvas, 'NEXA CORE', const Offset(200, 108), _teal,
        size: 7.4, align: TextAlign.center);
    _label(canvas, 'ESP32-S3 HUB', const Offset(200, 120), _stroke,
        size: 6.0, align: TextAlign.center);
    _label(canvas, 'EDGE BUFFER', const Offset(200, 132), _amber,
        size: 5.5, align: TextAlign.center);

    // Corner registration mark
    canvas.drawCircle(const Offset(200, 120), 42 + 4 * math.sin(t * 2.0), stroke..color = _teal.withAlpha(40));

    _label(canvas, 'OFFLINE-RESILIENT · EN / አማርኛ COMMAND CENTER',
        const Offset(200, 208), _muted, size: 6.3, align: TextAlign.center);
  }

  @override
  bool shouldRepaint(covariant _SchematicPainter old) => true;
}
