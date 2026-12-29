import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../theme/app_theme.dart';

class JourneyTab extends StatefulWidget {
  const JourneyTab({
    super.key,
    required this.isDark,
    required this.scrollController,
  });

  final bool isDark;
  final ScrollController scrollController;

  @override
  State<JourneyTab> createState() => _JourneyTabState();
}

class _JourneyTabState extends State<JourneyTab> {
  int? _expandedExp = 0;
  int? _expandedSkill = 0;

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
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 120),
      children: [
        Text(
          'EXPERIENCE & TOOLKIT',
          style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.6),
        ),
        const SizedBox(height: 6),
        Text(
          'Lab, Academic & Venture Journey',
          style: AppTheme.display(size: 27, color: ink),
        ),
        const SizedBox(height: 18),

        // Experience Accordion Timeline
        Text(
          '01 · EXPERIENCE',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.4),
        ),
        const SizedBox(height: 10),
        ...List.generate(experienceList.length, (i) {
          final e = experienceList[i];
          final open = _expandedExp == i;
          return Container(
            margin: const EdgeInsets.only(bottom: 10),
            decoration: BoxDecoration(
              color: e.current ? accent.withAlpha(isDark ? 20 : 14) : card,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(
                color: e.current
                    ? accent.withAlpha(140)
                    : (open ? accent.withAlpha(90) : border),
              ),
            ),
            child: InkWell(
              borderRadius: BorderRadius.circular(18),
              onTap: () {
                HapticFeedback.selectionClick();
                setState(() => _expandedExp = open ? null : i);
              },
              child: Padding(
                padding: const EdgeInsets.all(15),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  if (e.current) ...[
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 7, vertical: 2),
                                      decoration: BoxDecoration(
                                        color: AppColors.amber.withAlpha(32),
                                        borderRadius: BorderRadius.circular(20),
                                        border: Border.all(
                                          color: AppColors.amber.withAlpha(120),
                                        ),
                                      ),
                                      child: Text(
                                        'CURRENT',
                                        style: AppTheme.mono(
                                          size: 8.5,
                                          color: AppColors.amber,
                                          weight: FontWeight.w700,
                                        ),
                                      ),
                                    ),
                                    const SizedBox(width: 8),
                                  ],
                                  Flexible(
                                    child: Text(
                                      e.period,
                                      overflow: TextOverflow.ellipsis,
                                      style: AppTheme.mono(size: 10, color: muted),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 6),
                              Text(
                                e.role,
                                style: AppTheme.display(
                                  size: 16.5,
                                  color: ink,
                                  letterSpacing: -0.3,
                                ),
                              ),
                              const SizedBox(height: 2),
                              Text(
                                e.location == null ? e.org : '${e.org} · ${e.location}',
                                style: AppTheme.mono(size: 9.8, color: accent),
                              ),
                            ],
                          ),
                        ),
                        Icon(
                          open ? Icons.expand_less_rounded : Icons.expand_more_rounded,
                          color: muted,
                        ),
                      ],
                    ),
                    AnimatedCrossFade(
                      duration: const Duration(milliseconds: 240),
                      crossFadeState:
                          open ? CrossFadeState.showSecond : CrossFadeState.showFirst,
                      firstChild: const SizedBox.shrink(),
                      secondChild: Padding(
                        padding: const EdgeInsets.only(top: 10),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              e.description,
                              style: TextStyle(fontSize: 13, height: 1.48, color: muted),
                            ),
                            const SizedBox(height: 10),
                            Wrap(
                              spacing: 6,
                              runSpacing: 6,
                              children: e.tags
                                  .map(
                                    (t) => Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 9, vertical: 3),
                                      decoration: BoxDecoration(
                                        color: accent.withAlpha(24),
                                        borderRadius: BorderRadius.circular(20),
                                      ),
                                      child: Text(
                                        t,
                                        style: AppTheme.mono(size: 9, color: accent),
                                      ),
                                    ),
                                  )
                                  .toList(),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
        const SizedBox(height: 20),

        // Fellowships & Awards
        Text(
          '02 · FELLOWSHIPS & AWARDS',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.4),
        ),
        const SizedBox(height: 10),
        ...fellowshipList.map(
          (f) => Container(
            margin: const EdgeInsets.only(bottom: 10),
            padding: const EdgeInsets.all(15),
            decoration: BoxDecoration(
              color: f.highlight ? AppColors.amber.withAlpha(18) : card,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(
                color: f.highlight ? AppColors.amber.withAlpha(110) : border,
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  f.meta.toUpperCase(),
                  style: AppTheme.mono(
                    size: 9.5,
                    color: f.highlight ? AppColors.amber : accent,
                    letterSpacing: 1.0,
                  ),
                ),
                const SizedBox(height: 5),
                Text(f.title, style: AppTheme.display(size: 15.5, color: ink)),
                const SizedBox(height: 4),
                Text(f.description, style: TextStyle(fontSize: 12.5, color: muted, height: 1.4)),
              ],
            ),
          ),
        ),
        const SizedBox(height: 20),

        // Education
        Text(
          '03 · EDUCATION',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.4),
        ),
        const SizedBox(height: 10),
        Container(
          decoration: BoxDecoration(
            color: card,
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: border),
          ),
          child: Column(
            children: List.generate(educationList.length, (i) {
              final ed = educationList[i];
              return Container(
                padding: const EdgeInsets.all(15),
                decoration: BoxDecoration(
                  border: i == 0 ? null : Border(top: BorderSide(color: border)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(ed.period, style: AppTheme.mono(size: 9.5, color: muted)),
                        Text(ed.result, style: AppTheme.mono(size: 9.5, color: accent)),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(ed.degree, style: AppTheme.display(size: 15, color: ink)),
                    Text(ed.school, style: TextStyle(fontSize: 12, color: muted)),
                  ],
                ),
              );
            }),
          ),
        ),
        const SizedBox(height: 20),

        // Interactive 4-Domain Toolkit
        Text(
          '04 · MULTIDISCIPLINARY TOOLKIT',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.4),
        ),
        const SizedBox(height: 10),
        ...List.generate(toolkitDomains.length, (i) {
          final d = toolkitDomains[i];
          final open = _expandedSkill == i;
          return Container(
            margin: const EdgeInsets.only(bottom: 8),
            decoration: BoxDecoration(
              color: card,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: open ? accent.withAlpha(110) : border),
            ),
            child: InkWell(
              borderRadius: BorderRadius.circular(16),
              onTap: () {
                HapticFeedback.selectionClick();
                setState(() => _expandedSkill = open ? null : i);
              },
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Text(d.code, style: AppTheme.mono(size: 10, color: accent)),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(d.title, style: AppTheme.display(size: 15, color: ink)),
                        ),
                        Icon(
                          open ? Icons.remove_rounded : Icons.add_rounded,
                          size: 18,
                          color: muted,
                        ),
                      ],
                    ),
                    if (open) ...[
                      const SizedBox(height: 10),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: d.skills
                            .map(
                              (s) => Container(
                                padding: const EdgeInsets.symmetric(
                                    horizontal: 10, vertical: 5),
                                decoration: BoxDecoration(
                                  color: AppColors.elevated(isDark),
                                  borderRadius: BorderRadius.circular(20),
                                ),
                                child: Text(
                                  s,
                                  style: AppTheme.mono(size: 10, color: ink),
                                ),
                              ),
                            )
                            .toList(),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          );
        }),
        const SizedBox(height: 16),

        // Community Impact Strip
        Text(
          'COMMUNITY SERVICE',
          style: AppTheme.mono(size: 10, color: muted, letterSpacing: 1.4),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: communityBadges
              .map(
                (b) => Container(
                  padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
                  decoration: BoxDecoration(
                    color: card,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: border),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Container(
                        width: 6,
                        height: 6,
                        decoration: const BoxDecoration(
                          color: AppColors.amber,
                          shape: BoxShape.circle,
                        ),
                      ),
                      const SizedBox(width: 6),
                      Text(b, style: AppTheme.mono(size: 9.5, color: ink)),
                    ],
                  ),
                ),
              )
              .toList(),
        ),
        if (certificatesUrl.isNotEmpty) ...[
          const SizedBox(height: 16),
          OutlinedButton.icon(
            onPressed: () => LinkService.open(context, certificatesUrl),
            icon: Icon(Icons.verified_outlined, color: accent, size: 17),
            label: Text(
              'View Full Certificates Archive',
              style: AppTheme.mono(size: 10.5, color: ink),
            ),
          ),
        ],
      ],
    );
  }
}
