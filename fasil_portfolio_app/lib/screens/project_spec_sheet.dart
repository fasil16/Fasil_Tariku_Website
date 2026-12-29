import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../theme/app_theme.dart';
import '../widgets/schematics/interactive_schematic.dart';

/// Full-screen Engineering Specification Sheet reached via Hero transition
/// from any Chapter 1 Built & Deployed project card.
class ProjectSpecSheet extends StatelessWidget {
  const ProjectSpecSheet({
    super.key,
    required this.project,
    required this.isDark,
  });

  final Project project;
  final bool isDark;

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

          // Live touch-interactive Hero schematic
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

          // Collaborators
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
