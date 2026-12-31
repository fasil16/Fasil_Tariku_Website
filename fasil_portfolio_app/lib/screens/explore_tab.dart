import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../services/studio_state.dart';
import '../theme/app_theme.dart';
import '../widgets/command_palette_sheet.dart';
import '../widgets/digital_id_card.dart';
import '../widgets/magnetic_control.dart';
import '../widgets/portrait_ring.dart';
import '../widgets/proof_sheet.dart';
import '../widgets/schematics/interactive_schematic.dart';

class ExploreTab extends StatefulWidget {
  const ExploreTab({
    super.key,
    required this.isDark,
    required this.studio,
    required this.onToggleTheme,
    required this.onExploreTrajectory,
    required this.onJumpJourney,
    required this.onOpenCv,
    required this.tiltX,
    required this.tiltY,
    required this.scrollController,
  });

  final bool isDark;
  final StudioState studio;
  final VoidCallback onToggleTheme;
  final VoidCallback onExploreTrajectory;
  final VoidCallback onJumpJourney;
  final VoidCallback onOpenCv;
  final double tiltX;
  final double tiltY;
  final ScrollController scrollController;

  @override
  State<ExploreTab> createState() => _ExploreTabState();
}

class _ExploreTabState extends State<ExploreTab> {
  late Timer _clockTimer;
  String _eatTime = _formatEat();
  SchematicKind _sandboxKind = SchematicKind.oxygen;

  static String _formatEat() {
    final eat = DateTime.now().toUtc().add(const Duration(hours: 3));
    final h = eat.hour.toString().padLeft(2, '0');
    final m = eat.minute.toString().padLeft(2, '0');
    final s = eat.second.toString().padLeft(2, '0');
    return '$h:$m:$s EAT';
  }

  @override
  void initState() {
    super.initState();
    _clockTimer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted) setState(() => _eatTime = _formatEat());
    });
  }

  @override
  void dispose() {
    _clockTimer.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDark;
    final accent = AppColors.accent(isDark);
    final card = AppColors.card(isDark);
    final border = AppColors.border(isDark);
    final ink = AppColors.ink(isDark);
    final muted = AppColors.muted(isDark);

    return ListView(
      controller: widget.scrollController,
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 110),
      children: [
        // Top Telemetry Bar
        Row(
          children: [
            Expanded(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                decoration: BoxDecoration(
                  color: card.withAlpha(isDark ? 210 : 240),
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: border),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 7,
                      height: 7,
                      decoration: const BoxDecoration(
                        color: AppColors.amber,
                        shape: BoxShape.circle,
                      ),
                    ),
                    const SizedBox(width: 8),
                    Flexible(
                      child: Text(
                        '${PortfolioProfile.locationShort} · $_eatTime',
                        overflow: TextOverflow.ellipsis,
                        style: AppTheme.mono(
                          size: 10,
                          color: ink,
                          letterSpacing: 0.9,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 6),
            _IconCircleButton(
              icon: Icons.search_rounded,
              tooltip: 'Command Palette',
              isDark: isDark,
              onTap: () => showCommandPaletteSheet(
                context,
                isDark: isDark,
                studio: widget.studio,
                onJumpTrajectory: widget.onExploreTrajectory,
                onJumpJourney: widget.onJumpJourney,
                onOpenCv: widget.onOpenCv,
                tiltX: widget.tiltX,
                tiltY: widget.tiltY,
              ),
            ),
            const SizedBox(width: 6),
            _IconCircleButton(
              icon: Icons.grid_on_rounded,
              tooltip: 'CAD Blueprint Mode',
              isDark: isDark,
              active: widget.studio.blueprintMode,
              onTap: widget.studio.toggleBlueprintMode,
            ),
            const SizedBox(width: 6),
            _IconCircleButton(
              icon: Icons.badge_outlined,
              tooltip: 'Digital ID / QR',
              isDark: isDark,
              onTap: () {
                widget.studio.playDetent();
                showDigitalIdModal(
                  context,
                  isDark: isDark,
                  tiltX: widget.tiltX,
                  tiltY: widget.tiltY,
                );
              },
            ),
            const SizedBox(width: 6),
            _IconCircleButton(
              icon: isDark ? Icons.light_mode_rounded : Icons.dark_mode_rounded,
              tooltip: 'Toggle Theme',
              isDark: isDark,
              onTap: () {
                widget.studio.playDetent();
                widget.onToggleTheme();
              },
            ),
          ],
        ),
        const SizedBox(height: 18),

        // 2.5D Gyroscope Parallax Hero Card
        Transform(
          alignment: Alignment.center,
          transform: Matrix4.identity()
            ..setEntry(3, 2, 0.001)
            ..rotateX((widget.tiltY * 0.07).clamp(-0.12, 0.12))
            ..rotateY((-widget.tiltX * 0.08).clamp(-0.12, 0.12)),
          child: Container(
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: card.withAlpha(isDark ? 225 : 245),
              borderRadius: BorderRadius.circular(24),
              border: Border.all(color: accent.withAlpha(isDark ? 80 : 60)),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withAlpha(isDark ? 85 : 18),
                  blurRadius: 28,
                  offset: const Offset(0, 14),
                ),
              ],
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    PortraitRing(size: 88, isDark: isDark),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 9, vertical: 3),
                            decoration: BoxDecoration(
                              color: AppColors.amber.withAlpha(28),
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(
                                color: AppColors.amber.withAlpha(110),
                              ),
                            ),
                            child: Text(
                              'LAB SUPERVISOR @ SiT',
                              style: AppTheme.mono(
                                size: 9,
                                color: AppColors.amber,
                                weight: FontWeight.w700,
                                letterSpacing: 0.9,
                              ),
                            ),
                          ),
                          const SizedBox(height: 8),
                          Text(
                            PortfolioProfile.name,
                            style: AppTheme.display(
                              size: 20,
                              color: ink,
                              letterSpacing: -0.5,
                            ),
                          ),
                          const SizedBox(height: 3),
                          Text(
                            PortfolioProfile.coordinates,
                            style: AppTheme.mono(
                              size: 9.5,
                              color: muted,
                              letterSpacing: 0.5,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 18),
                Text(
                  PortfolioProfile.headline,
                  style: AppTheme.display(size: 27, color: ink, height: 1.08),
                ),
                const SizedBox(height: 10),
                Text(
                  PortfolioProfile.bio,
                  style: TextStyle(fontSize: 13.5, height: 1.5, color: muted),
                ),
                const SizedBox(height: 18),
                Wrap(
                  spacing: 10,
                  runSpacing: 10,
                  children: [
                    MagneticControl(
                      strength: 0.26,
                      maxOffset: 10,
                      child: ElevatedButton.icon(
                        style: ElevatedButton.styleFrom(
                          backgroundColor: accent,
                          foregroundColor: isDark ? AppColors.darkCanvas : Colors.white,
                          elevation: 0,
                          padding: const EdgeInsets.symmetric(
                              horizontal: 16, vertical: 12),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(24),
                          ),
                        ),
                        onPressed: () {
                          HapticFeedback.lightImpact();
                          widget.onExploreTrajectory();
                        },
                        icon: const Icon(Icons.arrow_forward_rounded, size: 17),
                        label: Text(
                          'Explore Trajectory',
                          style: AppTheme.mono(
                            size: 10.5,
                            weight: FontWeight.w700,
                            letterSpacing: 0.6,
                          ),
                        ),
                      ),
                    ),
                    MagneticControl(
                      strength: 0.26,
                      maxOffset: 10,
                      child: OutlinedButton.icon(
                        style: OutlinedButton.styleFrom(
                          foregroundColor: ink,
                          side: BorderSide(color: border),
                          padding: const EdgeInsets.symmetric(
                              horizontal: 14, vertical: 12),
                          shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(24),
                          ),
                        ),
                        onPressed: () {
                          HapticFeedback.selectionClick();
                          LinkService.open(context, PortfolioProfile.telegramUrl);
                        },
                        icon: Icon(Icons.send_rounded, size: 15, color: accent),
                        label: Text(
                          'Telegram ${PortfolioProfile.telegramHandle}',
                          style: AppTheme.mono(
                            size: 10.5,
                            color: ink,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 20),

        // Impact Telemetry Strip (Horizontal Swipeable Counting KPIs)
        Text(
          'IMPACT TELEMETRY',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.5),
        ),
        const SizedBox(height: 10),
        SizedBox(
          height: 112,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            itemCount: impactMetrics.length,
            separatorBuilder: (_, __) => const SizedBox(width: 10),
            itemBuilder: (context, i) {
              final m = impactMetrics[i];
              return GestureDetector(
                onTap: () {
                  if (i == 0) {
                    showProofBottomSheet(
                      context,
                      isDark: isDark,
                      kind: 'Impact Metric',
                      title: 'Portable Medical Oxygen Concentrator (OVSI)',
                      subtitle: 'CGE (UK) · University of Cambridge · BDU · 2020 – Ongoing',
                      summary:
                          'Co-developed medical oxygen concentrator engineered for 10 LPM, 90±3% purity, 20 PSI outlet pressure, and unstable grid conditions.',
                      verificationNote:
                          'Backed by 3 real hardware photographs and AMN broadcast interview.',
                      photos: builtProjects.first.photos,
                      externalUrl: 'https://www.youtube.com/watch?v=JT8GZiUcX8g',
                      externalLabel: 'Watch AMN Broadcast Feature',
                    );
                  } else if (i == 3) {
                    showProofBottomSheet(
                      context,
                      isDark: isDark,
                      kind: 'Education',
                      title: 'MSc in Electromechanical Engineering',
                      subtitle: 'BiT — Bahir Dar University · 2024 – 2026',
                      summary:
                          'Completed all MSc graduation requirements with CGPA 3.93 and thesis result Very Good (Senate No. 003/2018 E.C., Mar 26, 2026).',
                      verificationNote:
                          'Official Registrar letter (Ref: BiT/Reg/0199/2018) attached below.',
                      photos: const [mscGraduationLetterPhoto],
                    );
                  } else {
                    showProofBottomSheet(
                      context,
                      isDark: isDark,
                      kind: 'Impact Metric',
                      title: m.value,
                      subtitle: m.label,
                      summary:
                          'Verified portfolio highlight documented in Fasil Tariku Wondafrash\'s CV and public project records.',
                      verificationNote:
                          'Supporting certificate scans and documentation are available on direct request.',
                    );
                  }
                },
                child: Container(
                width: 215,
                padding: const EdgeInsets.all(14),
                decoration: BoxDecoration(
                  color: card,
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(
                    color: m.highlight
                        ? AppColors.amber.withAlpha(110)
                        : border,
                  ),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          'KPI · 0${i + 1}',
                          style: AppTheme.mono(size: 9.5, color: muted),
                        ),
                        Container(
                          width: 6,
                          height: 6,
                          decoration: BoxDecoration(
                            color: m.highlight ? AppColors.amber : accent,
                            shape: BoxShape.circle,
                          ),
                        ),
                      ],
                    ),
                    TweenAnimationBuilder<double>(
                      tween: Tween(begin: 0, end: m.numericTarget),
                      duration: Duration(milliseconds: 900 + i * 160),
                      curve: Curves.easeOutCubic,
                      builder: (context, val, _) {
                        final formatted = m.decimals > 0
                            ? val.toStringAsFixed(m.decimals)
                            : val.round().toString().replaceAllMapped(
                                RegExp(r'(\d)(?=(\d{3})+$)'),
                                (match) => '${match[1]},',
                              );
                        return Text(
                          '${m.prefix}$formatted${m.suffix}',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: AppTheme.mono(
                            size: 16,
                            color: ink,
                            weight: FontWeight.w700,
                            letterSpacing: -0.3,
                          ),
                        );
                      },
                    ),
                    Text(
                      m.label,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(fontSize: 11, color: muted, height: 1.25),
                    ),
                  ],
                ),
              ),
              );
            },
          ),
        ),
        const SizedBox(height: 22),

        // Interactive "Try the Blueprint" Live Spotlight
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'TRY THE BLUEPRINT',
              style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.5),
            ),
            Text(
              'LIVE SANDBOX',
              style: AppTheme.mono(size: 9, color: muted, letterSpacing: 1.2),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: card,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: border),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: [
                    (SchematicKind.oxygen, 'O₂ Flow'),
                    (SchematicKind.delta, 'Delta 3D'),
                    (SchematicKind.turbine, 'Turbine'),
                    (SchematicKind.cnc, 'CNC Mill'),
                  ].map((entry) {
                    final active = _sandboxKind == entry.$1;
                    return Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: ChoiceChip(
                        selected: active,
                        label: Text(
                          entry.$2,
                          style: AppTheme.mono(
                            size: 10,
                            color: active
                                ? (isDark ? AppColors.darkCanvas : Colors.white)
                                : ink,
                          ),
                        ),
                        selectedColor: accent,
                        backgroundColor: AppColors.elevated(isDark),
                        side: BorderSide.none,
                        onSelected: (_) {
                          HapticFeedback.selectionClick();
                          setState(() => _sandboxKind = entry.$1);
                        },
                      ),
                    );
                  }).toList(),
                ),
              ),
              const SizedBox(height: 12),
              InteractiveSchematic(
                key: ValueKey(_sandboxKind),
                kind: _sandboxKind,
                height: 190,
                showHint: true,
              ),
            ],
          ),
        ),
        const SizedBox(height: 22),

        // Broadcast Media Interviews Horizontal Strip
        Text(
          'BROADCAST MEDIA & FEATURES',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.5),
        ),
        const SizedBox(height: 10),
        SizedBox(
          height: 190,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            itemCount: mediaFeatures.length,
            separatorBuilder: (_, __) => const SizedBox(width: 12),
            itemBuilder: (context, i) {
              final item = mediaFeatures[i];
              return GestureDetector(
                onTap: () {
                  HapticFeedback.lightImpact();
                  LinkService.open(context, item.url);
                },
                child: Container(
                  width: 245,
                  padding: const EdgeInsets.all(14),
                  decoration: BoxDecoration(
                    color: card,
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: border),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: accent.withAlpha(24),
                              borderRadius: BorderRadius.circular(20),
                            ),
                            child: Text(
                              item.badge,
                              style: AppTheme.mono(size: 8.5, color: accent),
                            ),
                          ),
                          Icon(Icons.play_circle_fill_rounded,
                              color: accent, size: 22),
                        ],
                      ),
                      const SizedBox(height: 12),
                      Text(
                        item.outlet,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: AppTheme.mono(size: 9.5, color: muted),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        item.title,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: AppTheme.display(
                          size: 15.5,
                          color: ink,
                          letterSpacing: -0.3,
                        ),
                      ),
                      const Spacer(),
                      Text(
                        item.description,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(fontSize: 11.5, color: muted),
                      ),
                    ],
                  ),
                ),
              );
            },
          ),
        ),
      ],
    );
  }
}

class _IconCircleButton extends StatelessWidget {
  const _IconCircleButton({
    required this.icon,
    required this.tooltip,
    required this.isDark,
    required this.onTap,
    this.active = false,
  });

  final IconData icon;
  final String tooltip;
  final bool isDark;
  final VoidCallback onTap;
  final bool active;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    return MagneticControl(
      strength: 0.30,
      maxOffset: 8,
      child: Tooltip(
        message: tooltip,
        child: Material(
          color: active ? accent : AppColors.card(isDark),
          shape: CircleBorder(
            side: BorderSide(color: active ? accent : AppColors.border(isDark)),
          ),
          child: InkWell(
            customBorder: const CircleBorder(),
            onTap: onTap,
            child: SizedBox(
              width: 36,
              height: 36,
              child: Icon(
                icon,
                size: 17,
                color: active
                    ? (isDark ? AppColors.darkCanvas : Colors.white)
                    : AppColors.ink(isDark),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
