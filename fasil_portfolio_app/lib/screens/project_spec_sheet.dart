import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../theme/app_theme.dart';
import '../widgets/engineering_sandboxes.dart';
import '../widgets/hardware_callout_photo.dart';
import '../widgets/hardware_split_slider.dart';
import '../widgets/proof_sheet.dart';
import '../widgets/schematics/interactive_schematic.dart';

/// Full-screen Engineering Specification Sheet reached via Hero transition
/// from any Chapter 1 Built & Deployed project card.
class ProjectSpecSheet extends StatelessWidget {
  const ProjectSpecSheet({
    super.key,
    required this.project,
    required this.isDark,
    this.blueprintMode = false,
  });

  final Project project;
  final bool isDark;
  final bool blueprintMode;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    final card = AppColors.card(isDark);
    final border = AppColors.border(isDark);
    final ink = AppColors.ink(isDark);
    final muted = AppColors.muted(isDark);

    return Scaffold(
      backgroundColor: AppColors.canvas(isDark),
      appBar: AppBar(
        backgroundColor: AppColors.canvas(isDark),
        surfaceTintColor: Colors.transparent,
        leading: IconButton(
          icon: Icon(Icons.arrow_back_rounded, color: ink),
          onPressed: () {
            HapticFeedback.selectionClick();
            Navigator.of(context).pop();
          },
        ),
        title: Text(
          'SPEC-${project.index} · ${project.period.toUpperCase()}',
          style: AppTheme.mono(size: 11, color: accent, letterSpacing: 1.4),
        ),
        centerTitle: false,
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(20, 8, 20, 36),
        children: [
          Text(
            project.category.toUpperCase(),
            style: AppTheme.mono(size: 10.5, color: accent, letterSpacing: 1.5),
          ),
          const SizedBox(height: 8),
          Text(
            project.title,
            style: AppTheme.display(size: 28, color: ink),
          ),
          const SizedBox(height: 10),
          Text(
            project.summary,
            style: TextStyle(fontSize: 14.5, height: 1.55, color: muted),
          ),
          const SizedBox(height: 18),

          // Real hardware hero photo OR live touch-interactive schematic
          if (project.photos.isNotEmpty) ...[
            Hero(
              tag: 'project-schematic-${project.id}',
              child: Material(
                color: Colors.transparent,
                child: GestureDetector(
                  onTap: () => showPhotoLightbox(
                    context,
                    photos: project.photos,
                    title: project.shortTitle,
                  ),
                  child: Container(
                    height: 235,
                    decoration: BoxDecoration(
                      color: const Color(0xFF0A0D12),
                      borderRadius: BorderRadius.circular(18),
                      border: Border.all(color: border),
                    ),
                    clipBehavior: Clip.antiAlias,
                    child: Stack(
                      fit: StackFit.expand,
                      children: [
                        HardwareCalloutPhoto(
                          assetPath: project.photos.first.assetPath,
                          blueprintMode: blueprintMode,
                          padding: const EdgeInsets.all(8),
                        ),
                        Positioned(
                          right: 10,
                          bottom: 10,
                          child: Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 10, vertical: 5),
                            decoration: BoxDecoration(
                              color: Colors.black.withAlpha(190),
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(color: Colors.white24),
                            ),
                            child: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                const Icon(Icons.photo_library_outlined,
                                    size: 12, color: AppColors.tealBright),
                                const SizedBox(width: 5),
                                Text(
                                  '${project.photos.length} PHOTOS · ZOOM',
                                  style: AppTheme.mono(
                                    size: 9,
                                    color: Colors.white,
                                    letterSpacing: 0.8,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 14),
            if (project.id == 'ovsi-oxygen-concentrator') ...[
              Text(
                'INTERACTIVE HARDWARE REVEAL',
                style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.3),
              ),
              const SizedBox(height: 8),
              HardwareSplitSlider(
                beforeAsset:
                    'assets/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg',
                beforeLabel: 'Exterior',
                afterAsset:
                    'assets/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg',
                afterLabel: 'Heat Exchanger',
                isDark: isDark,
                caption: 'Drag to compare exterior panel vs. internal coil.',
              ),
              const SizedBox(height: 12),
              const OvsiEnvelopeSandboxCard(),
              const SizedBox(height: 16),
            ],
            if (project.id == 'delta-3d-printer') ...[
              Text(
                'DESIGN-TO-BUILD REVEAL',
                style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.3),
              ),
              const SizedBox(height: 8),
              HardwareSplitSlider(
                beforeAsset:
                    'assets/images/projects/delta-3d-printer/delta-kinematics-design-sketch.jpg',
                beforeLabel: 'Hand Sketch',
                afterAsset:
                    'assets/images/projects/delta-3d-printer/delta-standalone-frame.jpg',
                afterLabel: 'Built Frame',
                isDark: isDark,
                caption: 'Drag to compare kinematics sketch vs. built frame.',
              ),
              const SizedBox(height: 16),
            ],
            Text(
              'HARDWARE GALLERY (${project.photos.length} PHOTOS)',
              style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.3),
            ),
            const SizedBox(height: 8),
            SizedBox(
              height: 128,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: project.photos.length,
                separatorBuilder: (_, __) => const SizedBox(width: 10),
                itemBuilder: (_, idx) {
                  final p = project.photos[idx];
                  return GestureDetector(
                    onTap: () => showPhotoLightbox(
                      context,
                      photos: project.photos,
                      title: project.shortTitle,
                      initialIndex: idx,
                    ),
                    child: Container(
                      width: 156,
                      decoration: BoxDecoration(
                        color: const Color(0xFF0A0D12),
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(color: border),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(
                        fit: StackFit.expand,
                        children: [
                          Padding(
                            padding: const EdgeInsets.all(6),
                            child: Image.asset(p.assetPath, fit: BoxFit.contain),
                          ),
                          Positioned(
                            left: 6,
                            top: 6,
                            child: Container(
                              padding: const EdgeInsets.symmetric(
                                  horizontal: 6, vertical: 2),
                              decoration: BoxDecoration(
                                color: Colors.black.withAlpha(185),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Text(
                                '0${idx + 1}/0${project.photos.length}',
                                style: AppTheme.mono(
                                  size: 8.5,
                                  color: Colors.white,
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
            const SizedBox(height: 16),
            Text(
              'INTERACTIVE BLUEPRINT SCHEMATIC',
              style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.3),
            ),
            const SizedBox(height: 8),
            InteractiveSchematic(
              kind: project.schematic,
              height: 185,
              interactive: true,
              showHint: true,
            ),
          ] else ...[
            Hero(
              tag: 'project-schematic-${project.id}',
              child: Material(
                color: Colors.transparent,
                child: InteractiveSchematic(
                  kind: project.schematic,
                  height: 225,
                  interactive: true,
                  showHint: true,
                ),
              ),
            ),
          ],
          const SizedBox(height: 20),

          // Challenge & Solution cards
          _InfoCard(
            title: 'CHALLENGE',
            body: project.challenge,
            isDark: isDark,
            accentColor: muted,
          ),
          const SizedBox(height: 12),
          _InfoCard(
            title: 'ENGINEERING SOLUTION',
            body: project.solution,
            isDark: isDark,
            accentColor: accent,
          ),
          const SizedBox(height: 22),

          // Specs Table
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                'TECHNICAL SPECIFICATIONS',
                style: AppTheme.mono(size: 10.5, color: muted, letterSpacing: 1.4),
              ),
              Text(
                project.keyMetric,
                style: AppTheme.mono(size: 10, color: accent, letterSpacing: 0.6),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Container(
            decoration: BoxDecoration(
              color: card,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: border),
            ),
            child: Column(
              children: List.generate(project.specs.length, (i) {
                final s = project.specs[i];
                return Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  decoration: BoxDecoration(
                    border: i == 0
                        ? null
                        : Border(top: BorderSide(color: border, width: 0.8)),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        flex: 5,
                        child: Text(
                          s.label.toUpperCase(),
                          style: AppTheme.mono(size: 10.5, color: muted, letterSpacing: 0.9),
                        ),
                      ),
                      Expanded(
                        flex: 6,
                        child: Text(
                          s.value,
                          textAlign: TextAlign.right,
                          style: AppTheme.mono(
                            size: 11.5,
                            color: ink,
                            weight: FontWeight.w600,
                            letterSpacing: 0.2,
                          ),
                        ),
                      ),
                    ],
                  ),
                );
              }),
            ),
          ),
          const SizedBox(height: 22),

          // Official Proof & Certificates
          if (project.proofCertIds.isNotEmpty) ...[
            const SizedBox(height: 22),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'OFFICIAL PROOF (${project.proofCertIds.length})',
                  style: AppTheme.mono(size: 10.5, color: accent, letterSpacing: 1.4),
                ),
                if (project.verifyUrl != null)
                  GestureDetector(
                    onTap: () => LinkService.open(context, project.verifyUrl!),
                    child: Text(
                      '↗ ${project.verifyLabel ?? "VERIFY"}',
                      style: AppTheme.mono(
                        size: 9.5,
                        color: AppColors.amber,
                        weight: FontWeight.w700,
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 10),
            SizedBox(
              height: 120,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: certsByIds(project.proofCertIds).length,
                separatorBuilder: (_, __) => const SizedBox(width: 10),
                itemBuilder: (_, i) {
                  final certs = certsByIds(project.proofCertIds);
                  final cert = certs[i];
                  return GestureDetector(
                    onTap: () => showPhotoLightbox(
                      context,
                      photos: certs.map((c) => c.toPhotoItem()).toList(),
                      title: '${project.shortTitle} · Proof',
                      initialIndex: i,
                    ),
                    child: Container(
                      width: 156,
                      decoration: BoxDecoration(
                        color: const Color(0xFF0A0D12),
                        borderRadius: BorderRadius.circular(14),
                        border: Border.all(color: border),
                      ),
                      clipBehavior: Clip.antiAlias,
                      child: Stack(
                        fit: StackFit.expand,
                        children: [
                          Padding(
                            padding: const EdgeInsets.all(6),
                            child: Image.asset(cert.assetPath, fit: BoxFit.contain),
                          ),
                          Positioned(
                            right: 6,
                            bottom: 6,
                            child: Container(
                              padding: const EdgeInsets.all(4),
                              decoration: BoxDecoration(
                                color: Colors.black.withAlpha(185),
                                shape: BoxShape.circle,
                              ),
                              child: const Icon(Icons.verified_outlined,
                                  size: 14, color: AppColors.tealBright),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
          ],

          // Collaborators
          const SizedBox(height: 22),
          Text(
            'COLLABORATORS & PARTNERS',
            style: AppTheme.mono(size: 10.5, color: muted, letterSpacing: 1.4),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: project.collaborators
                .map(
                  (c) => Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
                    decoration: BoxDecoration(
                      color: card,
                      borderRadius: BorderRadius.circular(24),
                      border: Border.all(color: border),
                    ),
                    child: Text(
                      c,
                      style: AppTheme.mono(size: 10.5, color: ink, letterSpacing: 0.3),
                    ),
                  ),
                )
                .toList(),
          ),
          const SizedBox(height: 22),

          // Impact
          Text(
            'OUTCOMES & IMPACT',
            style: AppTheme.mono(size: 10.5, color: muted, letterSpacing: 1.4),
          ),
          const SizedBox(height: 10),
          ...project.impact.map(
            (item) => Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(Icons.check_circle_outline_rounded, size: 17, color: accent),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      item,
                      style: TextStyle(fontSize: 13.5, height: 1.45, color: ink),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _InfoCard extends StatelessWidget {
  const _InfoCard({
    required this.title,
    required this.body,
    required this.isDark,
    required this.accentColor,
  });

  final String title;
  final String body;
  final bool isDark;
  final Color accentColor;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.card(isDark),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.border(isDark)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: AppTheme.mono(size: 10, color: accentColor, letterSpacing: 1.4)),
          const SizedBox(height: 8),
          Text(
            body,
            style: TextStyle(
              fontSize: 13.5,
              height: 1.5,
              color: AppColors.ink(isDark).withAlpha(230),
            ),
          ),
        ],
      ),
    );
  }
}
