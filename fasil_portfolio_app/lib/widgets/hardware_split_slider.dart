import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Interactive touch-draggable split-curtain comparison slider for real paired
/// hardware photographs (OVSI exterior ↔ internals; Delta sketch ↔ built frame).
class HardwareSplitSlider extends StatefulWidget {
  const HardwareSplitSlider({
    super.key,
    required this.beforeAsset,
    required this.beforeLabel,
    required this.afterAsset,
    required this.afterLabel,
    required this.isDark,
    this.caption,
    this.height = 220,
  });

  final String beforeAsset;
  final String beforeLabel;
  final String afterAsset;
  final String afterLabel;
  final bool isDark;
  final String? caption;
  final double height;

  @override
  State<HardwareSplitSlider> createState() => _HardwareSplitSliderState();
}

class _HardwareSplitSliderState extends State<HardwareSplitSlider> {
  double _split = 0.5;

  @override
  Widget build(BuildContext context) {
    final border = AppColors.border(widget.isDark);
    final muted = AppColors.muted(widget.isDark);
    final accent = AppColors.accent(widget.isDark);

    return Container(
      decoration: BoxDecoration(
        color: AppColors.card(widget.isDark),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: border),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SizedBox(
            height: widget.height,
            child: LayoutBuilder(
              builder: (context, constraints) {
                final w = constraints.maxWidth;
                return GestureDetector(
                  behavior: HitTestBehavior.opaque,
                  onHorizontalDragUpdate: (d) {
                    setState(() {
                      _split = ((d.localPosition.dx) / w).clamp(0.06, 0.94);
                    });
                  },
                  onTapDown: (d) {
                    setState(() {
                      _split = ((d.localPosition.dx) / w).clamp(0.06, 0.94);
                    });
                  },
                  child: Stack(
                    fit: StackFit.expand,
                    children: [
                      const ColoredBox(color: Color(0xFF0A0D12)),
                      Padding(
                        padding: const EdgeInsets.all(6),
                        child: Image.asset(widget.afterAsset, fit: BoxFit.contain),
                      ),
                      ClipRect(
                        clipper: _FractionClipper(_split),
                        child: Container(
                          color: const Color(0xFF0A0D12),
                          padding: const EdgeInsets.all(6),
                          child: Image.asset(widget.beforeAsset, fit: BoxFit.contain),
                        ),
                      ),
                      Positioned(
                        left: 8,
                        top: 8,
                        child: _SplitBadge(label: widget.beforeLabel, color: Colors.white),
                      ),
                      Positioned(
                        right: 8,
                        top: 8,
                        child: _SplitBadge(
                          label: widget.afterLabel,
                          color: AppColors.tealBright,
                        ),
                      ),
                      Positioned(
                        left: w * _split - 1,
                        top: 0,
                        bottom: 0,
                        child: Container(width: 2, color: AppColors.tealBright),
                      ),
                      Positioned(
                        left: w * _split - 17,
                        top: widget.height / 2 - 17,
                        child: Container(
                          width: 34,
                          height: 34,
                          decoration: BoxDecoration(
                            color: const Color(0xEE0A0D12),
                            shape: BoxShape.circle,
                            border: Border.all(color: AppColors.tealBright, width: 1.6),
                          ),
                          child: const Icon(
                            Icons.swap_horiz_rounded,
                            size: 18,
                            color: AppColors.tealBright,
                          ),
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                if (widget.caption != null)
                  Expanded(
                    child: Text(
                      widget.caption!,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTheme.mono(size: 9, color: muted),
                    ),
                  ),
                const SizedBox(width: 8),
                Text(
                  '${(_split * 100).round()}% / ${100 - (_split * 100).round()}%',
                  style: AppTheme.mono(size: 9.5, color: accent),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _FractionClipper extends CustomClipper<Rect> {
  _FractionClipper(this.fraction);
  final double fraction;

  @override
  Rect getClip(Size size) => Rect.fromLTWH(0, 0, size.width * fraction, size.height);

  @override
  bool shouldReclip(covariant _FractionClipper old) => old.fraction != fraction;
}

class _SplitBadge extends StatelessWidget {
  const _SplitBadge({required this.label, required this.color});
  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: Colors.black.withAlpha(195),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: color.withAlpha(90)),
      ),
      child: Text(
        label.toUpperCase(),
        style: AppTheme.mono(size: 8, color: color, letterSpacing: 0.7),
      ),
    );
  }
}
