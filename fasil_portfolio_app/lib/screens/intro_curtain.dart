import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Ultra-fast kinetic intro curtain (< 1.2s, tap anywhere to skip):
/// draws blueprint hairline rules while morphing Hello. → ሰላም. → Fasil Tariku.
class IntroCurtain extends StatefulWidget {
  const IntroCurtain({super.key, required this.onComplete});

  final VoidCallback onComplete;

  @override
  State<IntroCurtain> createState() => _IntroCurtainState();
}

class _IntroCurtainState extends State<IntroCurtain>
    with SingleTickerProviderStateMixin {
  static const _words = ['Hello.', 'ሰላም.', 'Fasil Tariku'];

  late final AnimationController _ctrl = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1150),
  );

  bool _finished = false;

  @override
  void initState() {
    super.initState();
    _ctrl.forward().whenComplete(_finish);
  }

  void _finish() {
    if (_finished || !mounted) return;
    _finished = true;
    widget.onComplete();
  }

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: _finish,
      child: AnimatedBuilder(
        animation: _ctrl,
        builder: (context, _) {
          final v = _ctrl.value;
          final idx = (v * 3).floor().clamp(0, 2);
          final exitSlide = v > 0.82 ? ((v - 0.82) / 0.18) : 0.0;
          final easedExit = Curves.easeInCubic.transform(exitSlide);

          return Transform.translate(
            offset: Offset(0, -MediaQuery.sizeOf(context).height * easedExit),
            child: Material(
              color: AppColors.darkCanvas,
              child: Stack(
                fit: StackFit.expand,
                children: [
                  CustomPaint(
                    painter: _IntroLinePainter(progress: v.clamp(0.0, 0.85) / 0.85),
                  ),
                  Center(
                    child: AnimatedSwitcher(
                      duration: const Duration(milliseconds: 180),
                      child: Row(
                        key: ValueKey(_words[idx]),
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Container(
                            width: 10,
                            height: 10,
                            decoration: const BoxDecoration(
                              color: AppColors.tealBright,
                              shape: BoxShape.circle,
                            ),
                          ),
                          const SizedBox(width: 12),
                          Text(
                            _words[idx],
                            style: AppTheme.display(
                              size: 36,
                              color: AppColors.darkInk,
                              weight: FontWeight.w600,
                              letterSpacing: -0.6,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  Positioned(
                    bottom: 42,
                    left: 0,
                    right: 0,
                    child: Text(
                      'ADDIS ABABA · 9.0192° N, 38.7525° E',
                      textAlign: TextAlign.center,
                      style: AppTheme.mono(
                        size: 9.5,
                        color: AppColors.darkMuted.withAlpha(160),
                        letterSpacing: 1.8,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}

class _IntroLinePainter extends CustomPainter {
  _IntroLinePainter({required this.progress});
  final double progress;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = AppColors.tealBright.withAlpha(55)
      ..strokeWidth = 0.8;

    final h = size.height * progress;
    final w = size.width * progress;
    canvas.drawLine(const Offset(28, 0), Offset(28, h), paint);
    canvas.drawLine(Offset(size.width - 28, size.height), Offset(size.width - 28, size.height - h), paint);
    canvas.drawLine(Offset(0, size.height * 0.5 - 56), Offset(w, size.height * 0.5 - 56), paint);
    canvas.drawLine(
        Offset(size.width, size.height * 0.5 + 56), Offset(size.width - w, size.height * 0.5 + 56), paint);
  }

  @override
  bool shouldRepaint(covariant _IntroLinePainter old) => old.progress != progress;
}
