import 'dart:ui';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../theme/app_theme.dart';
import 'magnetic_control.dart';

/// Sleek floating translucent glassmorphic bottom dock with sliding glow pill.
class FloatingDock extends StatelessWidget {
  const FloatingDock({
    super.key,
    required this.currentIndex,
    required this.onSelect,
    required this.isDark,
  });

  final int currentIndex;
  final ValueChanged<int> onSelect;
  final bool isDark;

  static const _items = [
    (icon: Icons.explore_outlined, activeIcon: Icons.explore_rounded, label: 'Explore'),
    (icon: Icons.timeline_outlined, activeIcon: Icons.timeline_rounded, label: 'Trajectory'),
    (icon: Icons.layers_outlined, activeIcon: Icons.layers_rounded, label: 'Journey'),
    (icon: Icons.send_outlined, activeIcon: Icons.send_rounded, label: 'Connect'),
  ];

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    final bg = isDark
        ? const Color(0xFF121720).withAlpha(215)
        : Colors.white.withAlpha(225);
    final border = isDark
        ? AppColors.tealBright.withAlpha(65)
        : AppColors.lightBorder;

    return SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(16, 0, 16, 12),
        child: ClipRRect(
          borderRadius: BorderRadius.circular(28),
          child: BackdropFilter(
            filter: ImageFilter.blur(sigmaX: 16, sigmaY: 16),
            child: Container(
              height: 64,
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(
                color: bg,
                borderRadius: BorderRadius.circular(28),
                border: Border.all(color: border),
                boxShadow: [
                  BoxShadow(
                    color: Colors.black.withAlpha(isDark ? 95 : 24),
                    blurRadius: 24,
                    offset: const Offset(0, 10),
                  ),
                ],
              ),
              child: LayoutBuilder(
                builder: (context, constraints) {
                  final slotW = constraints.maxWidth / _items.length;
                  return Stack(
                    children: [
                      // Animated sliding active glow pill
                      AnimatedPositioned(
                        duration: const Duration(milliseconds: 280),
                        curve: Curves.easeOutCubic,
                        left: slotW * currentIndex,
                        top: 0,
                        bottom: 0,
                        width: slotW,
                        child: Container(
                          decoration: BoxDecoration(
                            color: accent.withAlpha(isDark ? 36 : 26),
                            borderRadius: BorderRadius.circular(22),
                            border: Border.all(color: accent.withAlpha(90)),
                          ),
                        ),
                      ),
                      Row(
                        children: List.generate(_items.length, (i) {
                          final item = _items[i];
                          final active = i == currentIndex;
                          final color = active ? accent : AppColors.muted(isDark);
                          return Expanded(
                            child: MagneticControl(
                              strength: 0.18,
                              maxOffset: 5,
                              child: GestureDetector(
                                behavior: HitTestBehavior.opaque,
                                onTap: () {
                                  if (i != currentIndex) {
                                    HapticFeedback.selectionClick();
                                  }
                                  onSelect(i);
                                },
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Icon(
                                      active ? item.activeIcon : item.icon,
                                      size: 20,
                                      color: color,
                                    ),
                                    const SizedBox(height: 2),
                                    Text(
                                      item.label,
                                      style: AppTheme.mono(
                                        size: 9,
                                        color: color,
                                        weight: active ? FontWeight.w700 : FontWeight.w500,
                                        letterSpacing: 0.3,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          );
                        }),
                      ),
                    ],
                  );
                },
              ),
            ),
          ),
        ),
      ),
    );
  }
}
