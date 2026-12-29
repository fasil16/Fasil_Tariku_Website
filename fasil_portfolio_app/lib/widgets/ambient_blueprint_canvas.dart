import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Low-contrast ambient CAD engineering grid with drifting telemetry nodes
/// and faint coordinate crosshairs reacting in 2.5D parallax to tilt & scroll.
class AnimatedBlueprintCanvas extends StatefulWidget {
  const AnimatedBlueprintCanvas({
    super.key,
    required this.isDark,
    this.tiltX = 0,
    this.tiltY = 0,
    this.scrollOffset = 0,
  });

  final bool isDark;
  final double tiltX;
  final double tiltY;
  final double scrollOffset;

  @override
  State<AnimatedBlueprintCanvas> createState() =>
      _AnimatedBlueprintCanvasState();
}

class _AnimatedBlueprintCanvasState extends State<AnimatedBlueprintCanvas>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 24),
  )..repeat();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return RepaintBoundary(
      child: AnimatedBuilder(
        animation: _controller,
        builder: (context, _) => CustomPaint(
          painter: _BlueprintBgPainter(
            phase: _controller.value * 2 * math.pi,
            isDark: widget.isDark,
            tiltX: widget.tiltX,
            tiltY: widget.tiltY,
            scrollOffset: widget.scrollOffset,
          ),
          size: Size.infinite,
        ),
      ),
    );
  }
}

class _BlueprintBgPainter extends CustomPainter {
  _BlueprintBgPainter({
    required this.phase,
    required this.isDark,
    required this.tiltX,
    required this.tiltY,
    required this.scrollOffset,
  });

  final double phase;
  final bool isDark;
  final double tiltX;
  final double tiltY;
  final double scrollOffset;

  @override
  void paint(Canvas canvas, Size size) {
    final dx = tiltX * 14.0;
    final dy = tiltY * 14.0 - (scrollOffset * 0.12) % 48.0;

    final gridColor = isDark
        ? const Color(0xFF94A3B8).withAlpha(14)
        : const Color(0xFF111317).withAlpha(12);
    final majorColor = isDark
        ? const Color(0xFF2DD4BF).withAlpha(18)
        : const Color(0xFF0D9488).withAlpha(18);

    final gridPaint = Paint()
      ..color = gridColor
      ..strokeWidth = 0.7;

    const spacing = 48.0;
    for (double x = (dx % spacing) - spacing; x < size.width + spacing; x += spacing) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), gridPaint);
    }
    for (double y = (dy % spacing) - spacing; y < size.height + spacing; y += spacing) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y), gridPaint);
    }

    // Floating telemetry nodes & faint connecting vectors
    final nodePaint = Paint()..color = majorColor;
    final linePaint = Paint()
      ..color = majorColor.withAlpha(12)
      ..strokeWidth = 0.8;

    final points = List<Offset>.generate(8, (i) {
      final px = ((i * 0.19 + 0.08) * size.width) +
          math.sin(phase + i * 1.3) * 18 +
          tiltX * (10 + i * 2);
      final py = ((i * 0.14 + 0.12) * size.height) +
          math.cos(phase * 0.8 + i * 1.7) * 20 +
          tiltY * (8 + i * 1.5);
      return Offset(px % size.width, py % size.height);
    });

    for (var i = 0; i < points.length; i++) {
      final p = points[i];
      canvas.drawCircle(p, 2.2, nodePaint);
      // Crosshair tick
      canvas.drawLine(Offset(p.dx - 7, p.dy), Offset(p.dx + 7, p.dy), linePaint);
      canvas.drawLine(Offset(p.dx, p.dy - 7), Offset(p.dx, p.dy + 7), linePaint);
      final next = points[(i + 1) % points.length];
      if ((p - next).distance < 210) {
        canvas.drawLine(p, next, linePaint);
      }
    }

    // Subtle radial top-right teal glow
    final glowRect = Rect.fromLTWH(0, 0, size.width, size.height);
    final glow = Paint()
      ..shader = RadialGradient(
        center: Alignment(0.75 + tiltX * 0.15, -0.7 + tiltY * 0.15),
        radius: 0.9,
        colors: [
          AppColors.accent(isDark).withAlpha(isDark ? 24 : 18),
          Colors.transparent,
        ],
      ).createShader(glowRect);
    canvas.drawRect(glowRect, glow);
  }

  @override
  bool shouldRepaint(covariant _BlueprintBgPainter old) =>
      old.phase != phase ||
      old.isDark != isDark ||
      old.tiltX != tiltX ||
      old.tiltY != tiltY ||
      old.scrollOffset != scrollOffset;
}
