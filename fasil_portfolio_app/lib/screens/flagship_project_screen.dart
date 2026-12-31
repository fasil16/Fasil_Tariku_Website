import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../theme/app_theme.dart';
import '../widgets/engineering_sandboxes.dart';
import '../widgets/hardware_callout_photo.dart';
import '../widgets/proof_sheet.dart';
import '../widgets/schematics/interactive_schematic.dart';

/// Full 9-section technical case-study screen for Flagship R&D Prototypes.
class FlagshipProjectScreen extends StatelessWidget {
  const FlagshipProjectScreen({
    super.key,
    required this.project,
    required this.isDark,
    this.blueprintMode = false,
  });

  final FlagshipPrototype project;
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
          'PROTOTYPE ${project.index} · ${project.accentLabel}',
          overflow: TextOverflow.ellipsis,
          style: AppTheme.mono(size: 10.5, color: accent, letterSpacing: 1.2),
        ),
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(20, 8, 20, 40),
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: (project.featured ? AppColors.amber : accent).withAlpha(22),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(
                color: (project.featured ? AppColors.amber : accent).withAlpha(90),
              ),
            ),
            child: Text(
              project.statusBadge,
              style: AppTheme.mono(
                size: 9,
                color: project.featured ? AppColors.amber : accent,
                letterSpacing: 1.0,
              ),
            ),
          ),
          const SizedBox(height: 12),
          Text(project.title, style: AppTheme.display(size: 26, color: ink)),
          const SizedBox(height: 10),
          Text(project.intro, style: TextStyle(fontSize: 14, height: 1.5, color: muted)),
          const SizedBox(height: 16),

          // Hero photo (tap to zoom) or live CAD schematic for architecture-only projects
          if (project.photos.isNotEmpty)
            GestureDetector(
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
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                        decoration: BoxDecoration(
                          color: Colors.black.withAlpha(190),
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Text(
                          '${project.photos.length} PHOTOS · ZOOM',
                          style: AppTheme.mono(size: 9, color: Colors.white),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            )
          else
            Container(
              decoration: BoxDecoration(
                color: const Color(0xFF0A0D12),
                borderRadius: BorderRadius.circular(18),
                border: Border.all(
                  color: (project.featured ? AppColors.amber : accent).withAlpha(105),
                ),
              ),
              clipBehavior: Clip.antiAlias,
              child: InteractiveSchematic(
                kind: project.schematic ?? SchematicKind.evkart,
                height: 220,
                showHint: true,
              ),
            ),
          if (project.experimentalNote != null) ...[
            const SizedBox(height: 14),
            Container(
              padding: const EdgeInsets.all(13),
              decoration: BoxDecoration(
                color: AppColors.amber.withAlpha(24),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: AppColors.amber.withAlpha(120)),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.science_outlined, size: 17, color: AppColors.amber),
                  const SizedBox(width: 9),
                  Expanded(
                    child: Text(
                      project.experimentalNote!,
                      style: TextStyle(fontSize: 12.5, height: 1.4, color: ink),
                    ),
                  ),
                ],
              ),
            ),
          ],

          _SectionBox(numLabel: '01', title: 'PROJECT OVERVIEW', body: project.overview, isDark: isDark),
          _SectionBox(numLabel: '02', title: 'PROBLEM ADDRESSED', body: project.problem, isDark: isDark),

          // 03 System Architecture Flow
          _SectionHeader(numLabel: '03', title: 'SYSTEM ARCHITECTURE', accent: accent),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: List.generate(project.architectureFlow.length, (i) {
              final node = project.architectureFlow[i];
              final isExp = node.toLowerCase().contains('experimental');
              return Container(
                padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 7),
                decoration: BoxDecoration(
                  color: isExp ? AppColors.amber.withAlpha(26) : card,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: isExp ? AppColors.amber.withAlpha(120) : border),
                ),
                child: Text(
                  '${i + 1}. $node',
                  style: AppTheme.mono(size: 9.5, color: isExp ? AppColors.amber : ink),
                ),
              );
            }),
          ),

          _BulletSection(numLabel: '04', title: 'HOW IT WORKS', items: project.howItWorks, isDark: isDark),
          if (project.slug == 'cleanslice-autonomous-cleaning-robot') ...[
            const SizedBox(height: 12),
            const CleanSliceSandboxCard(),
          ],
          if (project.slug == 'ai-colour-mixing-machine') ...[
            const SizedBox(height: 12),
            const ColourMixingSandboxCard(),
          ],
          _BulletSection(numLabel: '05', title: 'HARDWARE COMPONENTS', items: project.hardware, isDark: isDark),
          _BulletSection(numLabel: '06', title: 'SOFTWARE & TECHNOLOGIES', items: project.software, isDark: isDark),
          _BulletSection(numLabel: '07', title: 'KEY FEATURES & CAPABILITIES', items: project.features, isDark: isDark),
          _BulletSection(numLabel: '08', title: 'INNOVATION & APPLICATIONS', items: project.applications, isDark: isDark),

          // 09 Project Gallery
          _SectionHeader(
            numLabel: '09',
            title: project.photos.isNotEmpty
                ? 'PROJECT GALLERY (${project.photos.length} PHOTOS)'
                : 'PROJECT GALLERY · BUILD LOG UPCOMING',
            accent: accent,
          ),
          if (project.photos.isNotEmpty)
            SizedBox(
              height: 150,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: project.photos.length,
                separatorBuilder: (_, __) => const SizedBox(width: 10),
                itemBuilder: (_, i) {
                  final p = project.photos[i];
                  return GestureDetector(
                    onTap: () => showPhotoLightbox(
                      context,
                      photos: project.photos,
                      title: project.shortTitle,
                      initialIndex: i,
                    ),
                    child: Container(
                      width: 170,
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
                            left: 7,
                            top: 7,
                            child: Container(
                              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                              decoration: BoxDecoration(
                                color: Colors.black.withAlpha(185),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Text(
                                '0${i + 1}/0${project.photos.length}',
                                style: AppTheme.mono(size: 8.5, color: Colors.white),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            )
          else
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: card,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(
                  color: (project.featured ? AppColors.amber : accent).withAlpha(105),
                ),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(
                    Icons.architecture_rounded,
                    size: 20,
                    color: project.featured ? AppColors.amber : accent,
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      project.galleryNotice ??
                          'No fabrication photos yet — build log upcoming.',
                      style: TextStyle(fontSize: 13, height: 1.45, color: muted),
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

class _SectionHeader extends StatelessWidget {
  const _SectionHeader({
    required this.numLabel,
    required this.title,
    required this.accent,
  });

  final String numLabel;
  final String title;
  final Color accent;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 22, bottom: 10),
      child: Text(
        '$numLabel · $title',
        style: AppTheme.mono(size: 10.5, color: accent, letterSpacing: 1.3),
      ),
    );
  }
}

class _SectionBox extends StatelessWidget {
  const _SectionBox({
    required this.numLabel,
    required this.title,
    required this.body,
    required this.isDark,
  });

  final String numLabel;
  final String title;
  final String body;
  final bool isDark;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _SectionHeader(numLabel: numLabel, title: title, accent: AppColors.accent(isDark)),
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(15),
          decoration: BoxDecoration(
            color: AppColors.card(isDark),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.border(isDark)),
          ),
          child: Text(
            body,
            style: TextStyle(fontSize: 13.5, height: 1.5, color: AppColors.ink(isDark).withAlpha(230)),
          ),
        ),
      ],
    );
  }
}

class _BulletSection extends StatelessWidget {
  const _BulletSection({
    required this.numLabel,
    required this.title,
    required this.items,
    required this.isDark,
  });

  final String numLabel;
  final String title;
  final List<String> items;
  final bool isDark;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _SectionHeader(numLabel: numLabel, title: title, accent: accent),
        ...items.map(
          (item) {
            final isExp = item.toLowerCase().contains('experimental');
            return Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 6,
                    height: 6,
                    margin: const EdgeInsets.only(top: 6, right: 10),
                    decoration: BoxDecoration(
                      color: isExp ? AppColors.amber : accent,
                      shape: BoxShape.circle,
                    ),
                  ),
                  Expanded(
                    child: Text(
                      item,
                      style: TextStyle(
                        fontSize: 13.5,
                        height: 1.45,
                        color: AppColors.ink(isDark),
                      ),
                    ),
                  ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }
}
