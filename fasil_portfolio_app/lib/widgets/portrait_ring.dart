import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../data/portfolio_data.dart';
import '../theme/app_theme.dart';

/// Circular/architectural portrait wrapped in a slow-rotating segmented precision ring.
/// Gracefully falls back to an animated FTW monogram blueprint badge if the photo is absent.
class PortraitRing extends StatefulWidget {
  const PortraitRing({
    super.key,
    this.size = 112,
    required this.isDark,
  });

  final double size;
  final bool isDark;

  @override
  State<PortraitRing> createState() => _PortraitRingState();
}

class _PortraitRingState extends State<PortraitRing>
    with SingleTickerProviderStateMixin {
  late final AnimationController _spin = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 22),
  )..repeat();

  @override
  void dispose() {
    _spin.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(widget.isDark);
    return SizedBox(
      width: widget.size,
      height: widget.size,
      child: Stack(
        alignment: Alignment.center,
        children: [
          AnimatedBuilder(
            animation: _spin,
            builder: (context, _) => CustomPaint(
              size: Size(widget.size, widget.size),
              painter: _SegmentedRingPainter(
                angle: _spin.value * 2 * math.pi,
                accent: accent,
                amber: AppColors.amber,
              ),
            ),
          ),
          ClipOval(
            child: SizedBox(
              width: widget.size - 16,
              height: widget.size - 16,
              child: Image.asset(
                PortfolioProfile.portraitAsset,
                fit: BoxFit.cover,
                alignment: Alignment.topCenter,
                errorBuilder: (_, __, ___) => _MonogramFallback(isDark: widget.isDark),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _SegmentedRingPainter extends CustomPainter {
  _SegmentedRingPainter({
    required this.angle,
    required this.accent,
    required this.amber,
  });

  final double angle;
  final Color accent;
  final Color amber;

  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    final r = rect.deflate(2);
    canvas.save();
    canvas.translate(size.width / 2, size.height / 2);
    canvas.rotate(angle);
    canvas.translate(-size.width / 2, -size.height / 2);

    canvas.drawArc(
      r,
      0,
      math.pi * 0.72,
      false,
      Paint()
        ..color = accent
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.0
        ..strokeCap = StrokeCap.round,
    );
    canvas.drawArc(
      r,
      math.pi * 0.92,
      math.pi * 0.58,
      false,
      Paint()
        ..color = accent.withAlpha(110)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 1.4
        ..strokeCap = StrokeCap.round,
    );
    canvas.drawArc(
      r,
      math.pi * 1.65,
      math.pi * 0.16,
      false,
      Paint()
        ..color = amber
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.2
        ..strokeCap = StrokeCap.round,
    );
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant _SegmentedRingPainter old) =>
      old.angle != angle || old.accent != accent;
}

class _MonogramFallback extends StatelessWidget {
  const _MonogramFallback({required this.isDark});
  final bool isDark;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: AppColors.darkCard,
      alignment: Alignment.center,
      child: Text(
        PortfolioProfile.monogram,
        style: AppTheme.display(
          size: 28,
          color: AppColors.accent(isDark),
          letterSpacing: -1.5,
        ),
      ),
    );
  }
}
