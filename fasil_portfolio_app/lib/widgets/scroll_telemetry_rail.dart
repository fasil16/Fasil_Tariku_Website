import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Minimalist edge-mounted precision gear & millimeter ruler indicator
/// that rotates and ticks in exact sync with scroll velocity / offset.
class ScrollTelemetryRail extends StatelessWidget {
  const ScrollTelemetryRail({
    super.key,
    required this.scrollOffset,
    required this.isDark,
  });

  final double scrollOffset;
  final bool isDark;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    final muted = AppColors.muted(isDark).withAlpha(110);

    return IgnorePointer(
      child: Align(
        alignment: Alignment.centerRight,
        child: SizedBox(
          width: 22,
          height: 180,
          child: CustomPaint(
            painter: _TelemetryRulerPainter(
              offset: scrollOffset,
              accent: accent,
              tickColor: muted,
            ),
          ),
        ),
      ),
    );
  }
}

class _TelemetryRulerPainter extends CustomPainter {
  _TelemetryRulerPainter({
    required this.offset,
    required this.accent,
    required this.tickColor,
  });

  final double offset;
  final Color accent;
  final Color tickColor;

  @override
  void paint(Canvas canvas, Size size) {
    final tickPaint = Paint()
      ..color = tickColor
      ..strokeWidth = 1.0;
    final accentPaint = Paint()
      ..color = accent.withAlpha(200)
      ..strokeWidth = 1.2
      ..style = PaintingStyle.stroke;

    // Millimeter ruler ticks scrolling smoothly
    final phase = offset % 12.0;
    for (var i = 0; i < 14; i++) {
      final y = i * 12.0 - phase + 12;
      if (y < 26 || y > size.height - 6) continue;
      final isMajor = ((offset ~/ 12) + i) % 5 == 0;
      canvas.drawLine(
        Offset(size.width - (isMajor ? 10 : 5), y),
        Offset(size.width - 1, y),
        isMajor ? (Paint()..color = accent.withAlpha(150)..strokeWidth = 1.2) : tickPaint,
      );
    }

    // Mini rotating precision gear at top of rail
    final center = Offset(size.width - 10, 12);
    final angle = offset * 0.012;
    canvas.save();
    canvas.translate(center.dx, center.dy);
    canvas.rotate(angle);
    for (var i = 0; i < 8; i++) {
      final a = i * (math.pi / 4);
      canvas.drawLine(
        Offset(math.cos(a) * 5, math.sin(a) * 5),
        Offset(math.cos(a) * 8, math.sin(a) * 8),
        accentPaint,
      );
    }
    canvas.drawCircle(Offset.zero, 4.5, accentPaint);
    canvas.drawCircle(Offset.zero, 1.5, Paint()..color = accent);
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant _TelemetryRulerPainter old) =>
      old.offset != offset || old.accent != accent;
}
