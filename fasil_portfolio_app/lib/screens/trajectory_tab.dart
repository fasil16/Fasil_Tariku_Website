import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../data/portfolio_data.dart';
import '../services/studio_state.dart';
import '../theme/app_theme.dart';
import '../widgets/engineering_sandboxes.dart';
import '../widgets/hardware_callout_photo.dart';
import '../widgets/hardware_split_slider.dart';
import '../widgets/magnetic_control.dart';
import '../widgets/schematics/interactive_schematic.dart';
import 'flagship_project_screen.dart';
import 'project_spec_sheet.dart';

/// Centerpiece Engineering Trajectory Timeline:
///  • Chapter 1: Built & Deployed (solid illuminated rail + Hero Spec Sheet)
///  • Chapter 2: Building Now at SiT (animated energy pulse + local draft builds)
///  • Chapter 3: Future Pathway (fading dashed rail + ghosted low-transparency cards
///    that illuminate on press/tap!)
class TrajectoryTab extends StatefulWidget {
  const TrajectoryTab({
    super.key,
    required this.isDark,
    required this.studio,
    required this.scrollController,
  });

  final bool isDark;
  final StudioState studio;
  final ScrollController scrollController;

  @override
  State<TrajectoryTab> createState() => _TrajectoryTabState();
}

class _TrajectoryTabState extends State<TrajectoryTab>
    with SingleTickerProviderStateMixin {
  static const _draftsKey = 'ftw_lab_drafts_v1';

  String _filter = 'All'; // All | Built | Building Now | Future Path
  String _revealTab = 'ovsi-hx'; // ovsi-hx | ovsi-psa | delta
  bool _showEnvelope = false;
  final List<CurrentProject> _localDrafts = [];
  String? _illuminatedFutureId;

  late final AnimationController _pulse = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 3),
  )..repeat();

  @override
  void initState() {
    super.initState();
    _loadDrafts();
  }

  Future<void> _loadDrafts() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getStringList(_draftsKey) ?? const [];
      if (!mounted) return;
      setState(() {
        _localDrafts
          ..clear()
          ..addAll(raw.map((e) =>
              CurrentProject.fromJson(jsonDecode(e) as Map<String, dynamic>)));
      });
    } catch (_) {
      // Safe fallback if storage is unavailable
    }
  }

  Future<void> _saveDrafts() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setStringList(
        _draftsKey,
        _localDrafts.map((d) => jsonEncode(d.toJson())).toList(),
      );
    } catch (_) {}
  }

  Future<void> _openAddDraftDialog() async {
    HapticFeedback.lightImpact();
    final titleCtrl = TextEditingController();
    final domainCtrl = TextEditingController(text: 'SiT Lab Prototyping');
    final noteCtrl = TextEditingController();
    var status = 'Prototyping';

    final created = await showModalBottomSheet<CurrentProject>(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.card(widget.isDark),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModalState) => Padding(
          padding: EdgeInsets.fromLTRB(
            20,
            20,
            20,
            MediaQuery.viewInsetsOf(ctx).bottom + 24,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'NEW LOCAL LAB DRAFT',
                style: AppTheme.mono(
                  size: 10.5,
                  color: AppColors.accent(widget.isDark),
                  letterSpacing: 1.4,
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: titleCtrl,
                decoration: const InputDecoration(
                  labelText: 'Build Title',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: domainCtrl,
                decoration: const InputDecoration(
                  labelText: 'Domain / Lab Focus',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: noteCtrl,
                maxLines: 2,
                decoration: const InputDecoration(
                  labelText: 'Short Summary / Next Milestone',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                children: ['Prototyping', 'Bench Testing', 'In Development']
                    .map(
                      (s) => ChoiceChip(
                        selected: status == s,
                        label: Text(s, style: AppTheme.mono(size: 10)),
                        onSelected: (_) => setModalState(() => status = s),
                      ),
                    )
                    .toList(),
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.accent(widget.isDark),
                    foregroundColor: widget.isDark ? AppColors.darkCanvas : Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 14),
                  ),
                  onPressed: () {
                    final title = titleCtrl.text.trim();
                    if (title.isEmpty) return;
                    final idx = defaultCurrentProjects.length + _localDrafts.length + 1;
                    Navigator.pop(
                      ctx,
                      CurrentProject(
                        id: 'draft-${DateTime.now().millisecondsSinceEpoch}',
                        code: 'LAB-0$idx',
                        title: title,
                        status: status,
                        progress: 0.20,
                        domain: domainCtrl.text.trim().isEmpty
                            ? 'SiT Lab'
                            : domainCtrl.text.trim(),
                        period: 'Draft · Local',
                        summary: noteCtrl.text.trim().isEmpty
                            ? 'Saved locally on device inside SiT lab queue.'
                            : noteCtrl.text.trim(),
                        focus: const ['Active bench validation'],
                        tools: const ['SiT Lab', 'Rapid Prototyping'],
                        nextMilestone: 'Log prototype revision notes.',
                        isLocalDraft: true,
                      ),
                    );
                  },
                  child: Text('Save Lab Draft', style: AppTheme.mono(size: 11)),
                ),
              ),
            ],
          ),
        ),
      ),
    );

    if (created != null) {
      setState(() => _localDrafts.add(created));
      await _saveDrafts();
    }
  }

  @override
  void dispose() {
    _pulse.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDark;
    final accent = AppColors.accent(isDark);
    final ink = AppColors.ink(isDark);
    final muted = AppColors.muted(isDark);

    final showBuilt = _filter == 'All' || _filter == 'Built';
    final showBuilding = _filter == 'All' || _filter == 'Building Now';
    final showFuture = _filter == 'All' || _filter == 'Future Path';

    final allCurrent = [...defaultCurrentProjects, ..._localDrafts];

    return Stack(
      children: [
        ListView(
          controller: widget.scrollController,
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 130),
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'ENGINEERING TRAJECTORY',
                  style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.6),
                ),
                MagneticControl(
                  strength: 0.22,
                  maxOffset: 7,
                  child: ActionChip(
                    backgroundColor: widget.studio.swissIndex
                        ? accent
                        : AppColors.card(isDark),
                    side: BorderSide(
                      color: widget.studio.swissIndex
                          ? accent
                          : AppColors.border(isDark),
                    ),
                    label: Text(
                      widget.studio.swissIndex ? 'SWISS INDEX' : 'EDITORIAL',
                      style: AppTheme.mono(
                        size: 8.5,
                        color: widget.studio.swissIndex
                            ? (isDark ? AppColors.darkCanvas : Colors.white)
                            : ink,
                      ),
                    ),
                    onPressed: widget.studio.toggleSwissIndex,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              'Built → Building → Horizon',
              style: AppTheme.display(size: 28, color: ink),
            ),
            const SizedBox(height: 12),

            // Stage filter chips
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: ['All', 'Built', 'Building Now', 'Future Path'].map((f) {
                  final active = _filter == f;
                  return Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: MagneticControl(
                      strength: 0.22,
                      maxOffset: 7,
                      child: ChoiceChip(
                        selected: active,
                        label: Text(
                          f.toUpperCase(),
                          style: AppTheme.mono(
                            size: 9.5,
                            color: active
                                ? (isDark ? AppColors.darkCanvas : Colors.white)
                                : ink,
                            letterSpacing: 0.7,
                          ),
                        ),
                        selectedColor: accent,
                        backgroundColor: AppColors.card(isDark),
                        side: BorderSide(
                          color: active ? accent : AppColors.border(isDark),
                        ),
                        onSelected: (_) {
                          HapticFeedback.selectionClick();
                          setState(() => _filter = f);
                        },
                      ),
                    ),
                  );
                }).toList(),
              ),
            ),
            const SizedBox(height: 22),

            // ── FLAGSHIP R&D PROTOTYPES (REAL HARDWARE PHOTOS) ──
            if (showBuilt) ...[
              _ChapterBanner(
                label: 'FLAGSHIP R&D PROTOTYPES',
                badge: '5 CASE STUDIES · 11 PHOTOS + 2 CAD',
                color: accent,
                isDark: isDark,
                highlightAmber: true,
              ),
              const SizedBox(height: 12),
              SizedBox(
                height: 248,
                child: ListView.separated(
                  scrollDirection: Axis.horizontal,
                  itemCount: flagshipPrototypes.length,
                  separatorBuilder: (_, __) => const SizedBox(width: 12),
                  itemBuilder: (_, idx) {
                    final fp = flagshipPrototypes[idx];
                    return GestureDetector(
                      onTap: () {
                        HapticFeedback.lightImpact();
                        Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => FlagshipProjectScreen(
                              project: fp,
                              isDark: isDark,
                              blueprintMode: widget.studio.blueprintMode,
                            ),
                          ),
                        );
                      },
                      child: Container(
                        width: 248,
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppColors.card(isDark),
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(color: accent.withAlpha(85)),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(
                              child: Container(
                                width: double.infinity,
                                decoration: BoxDecoration(
                                  color: const Color(0xFF0A0D12),
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                clipBehavior: Clip.antiAlias,
                                child: Stack(
                                  fit: StackFit.expand,
                                  children: [
                                    if (fp.photos.isNotEmpty)
                                      HardwareCalloutPhoto(
                                        assetPath: fp.photos.first.assetPath,
                                        blueprintMode: widget.studio.blueprintMode,
                                        padding: const EdgeInsets.all(4),
                                      )
                                    else
                                      InteractiveSchematic(
                                        kind: fp.schematic ?? SchematicKind.evkart,
                                        height: 120,
                                        interactive: false,
                                      ),
                                    Positioned(
                                      right: 6,
                                      bottom: 6,
                                      child: Container(
                                        padding: const EdgeInsets.symmetric(
                                            horizontal: 7, vertical: 2),
                                        decoration: BoxDecoration(
                                          color: Colors.black.withAlpha(190),
                                          borderRadius: BorderRadius.circular(14),
                                        ),
                                        child: Text(
                                          fp.photos.isNotEmpty
                                              ? '${fp.photos.length} PHOTOS'
                                              : (fp.featured
                                                  ? 'UPCOMING FLAGSHIP'
                                                  : 'MVP ARCHITECTURE'),
                                          style: AppTheme.mono(
                                              size: 8,
                                              color: fp.featured
                                                  ? AppColors.amber
                                                  : AppColors.tealBright),
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                            const SizedBox(height: 10),
                            Text(
                              'PROTOTYPE ${fp.index} · ${fp.accentLabel}',
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: AppTheme.mono(size: 8.5, color: accent),
                            ),
                            const SizedBox(height: 3),
                            Text(
                              fp.shortTitle,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: AppTheme.display(size: 16, color: ink),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              '9-Section Case Study →',
                              style: AppTheme.mono(size: 9, color: muted),
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                ),
              ),
              const SizedBox(height: 22),

              _ChapterBanner(
                label: 'CHAPTER 01 · BUILT & DEPLOYED',
                badge: '6 FLAGSHIP',
                color: ink,
                isDark: isDark,
              ),
              const SizedBox(height: 12),
              if (widget.studio.swissIndex)
                ...builtProjects.map(
                  (project) => Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    decoration: BoxDecoration(
                      color: AppColors.card(isDark),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.border(isDark)),
                    ),
                    child: ListTile(
                      dense: true,
                      leading: Text(
                        project.index,
                        style: AppTheme.mono(size: 11, color: accent, weight: FontWeight.w700),
                      ),
                      title: Text(
                        project.shortTitle,
                        style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, color: ink),
                      ),
                      subtitle: Text(
                        '${project.period} · ${project.keyMetric}',
                        style: AppTheme.mono(size: 9, color: muted),
                      ),
                      trailing: Icon(Icons.arrow_forward_rounded, size: 16, color: accent),
                      onTap: () {
                        widget.studio.playDetent();
                        Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => ProjectSpecSheet(
                              project: project,
                              isDark: isDark,
                              blueprintMode: widget.studio.blueprintMode,
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                )
              else
                ...builtProjects.map(
                  (project) => _RailRow(
                    railColor: accent,
                    nodeFilled: true,
                    nodeColor: accent,
                    child: _BuiltProjectCard(
                      project: project,
                      isDark: isDark,
                      blueprintMode: widget.studio.blueprintMode,
                    ),
                  ),
                ),
              const SizedBox(height: 16),

              // Interactive Hardware Reveal Split-Curtain Section
              _ChapterBanner(
                label: 'INTERACTIVE HARDWARE REVEAL',
                badge: 'DRAG DIVIDER',
                color: accent,
                isDark: isDark,
              ),
              const SizedBox(height: 10),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: [
                    ('ovsi-hx', 'OVSI: Heat Exchanger'),
                    ('ovsi-psa', 'OVSI: PSA Sieves'),
                    ('delta', 'Delta: Sketch → Build'),
                  ].map((tab) {
                    final active = _revealTab == tab.$1;
                    return Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: MagneticControl(
                        strength: 0.22,
                        maxOffset: 7,
                        child: ChoiceChip(
                          selected: active,
                          label: Text(tab.$2, style: AppTheme.mono(size: 9)),
                          selectedColor: accent,
                          onSelected: (_) {
                            widget.studio.playDetent();
                            setState(() => _revealTab = tab.$1);
                          },
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),
              const SizedBox(height: 10),
              if (_revealTab == 'ovsi-hx')
                HardwareSplitSlider(
                  beforeAsset:
                      'assets/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg',
                  beforeLabel: 'Exterior',
                  afterAsset:
                      'assets/images/projects/oxygen-concentrator-ovsi/internal-heat-exchanger-tank.jpg',
                  afterLabel: 'Heat Exchanger',
                  isDark: isDark,
                  caption: 'OVSI exterior vs. coiled copper heat exchanger.',
                ),
              if (_revealTab == 'ovsi-psa')
                HardwareSplitSlider(
                  beforeAsset:
                      'assets/images/projects/oxygen-concentrator-ovsi/exterior-enclosure-flowmeter.jpg',
                  beforeLabel: 'Exterior',
                  afterAsset:
                      'assets/images/projects/oxygen-concentrator-ovsi/internal-psa-sieve-beds.jpg',
                  afterLabel: 'PSA Sieve Beds',
                  isDark: isDark,
                  caption: 'OVSI exterior vs. twin aluminum PSA sieve columns.',
                ),
              if (_revealTab == 'delta')
                HardwareSplitSlider(
                  beforeAsset:
                      'assets/images/projects/delta-3d-printer/delta-kinematics-design-sketch.jpg',
                  beforeLabel: 'Hand Sketch',
                  afterAsset:
                      'assets/images/projects/delta-3d-printer/delta-standalone-frame.jpg',
                  afterLabel: 'Built Frame',
                  isDark: isDark,
                  caption: 'First-principles kinematics sketch vs. built frame.',
                ),
              if (_revealTab.startsWith('ovsi')) ...[
                const SizedBox(height: 8),
                TextButton.icon(
                  onPressed: () {
                    widget.studio.playDetent();
                    setState(() => _showEnvelope = !_showEnvelope);
                  },
                  icon: Icon(
                    _showEnvelope ? Icons.expand_less : Icons.tune_rounded,
                    size: 16,
                    color: accent,
                  ),
                  label: Text(
                    _showEnvelope
                        ? 'Hide OVSI Operating Envelope'
                        : 'Open OVSI Operating Envelope Explorer',
                    style: AppTheme.mono(size: 9.5, color: accent),
                  ),
                ),
                if (_showEnvelope) const OvsiEnvelopeSandboxCard(),
              ],
              const SizedBox(height: 14),
            ],

            // ── CHAPTER 2: BUILDING NOW AT SiT ──
            if (showBuilding) ...[
              _ChapterBanner(
                label: 'CHAPTER 02 · BUILDING NOW AT SiT',
                badge: 'IN THE LAB · ADDIS ABABA',
                color: accent,
                isDark: isDark,
                highlightAmber: true,
              ),
              const SizedBox(height: 12),
              ...allCurrent.map(
                (build) => AnimatedBuilder(
                  animation: _pulse,
                  builder: (context, child) => _RailRow(
                    railColor: accent,
                    nodeFilled: false,
                    nodeColor: AppColors.amber,
                    energyPulse: _pulse.value,
                    child: child!,
                  ),
                  child: _ActiveBuildCard(
                    buildItem: build,
                    isDark: isDark,
                    blueprintMode: widget.studio.blueprintMode,
                    onDelete: build.isLocalDraft
                        ? () async {
                            setState(() => _localDrafts.removeWhere((d) => d.id == build.id));
                            await _saveDrafts();
                          }
                        : null,
                  ),
                ),
              ),
              const SizedBox(height: 14),
            ],

            // ── CHAPTER 3: FUTURE PATHWAY (FADED LOW TRANSPARENCY) ──
            if (showFuture) ...[
              Opacity(
                opacity: 0.85,
                child: _ChapterBanner(
                  label: 'CHAPTER 03 · FUTURE PATHWAY',
                  badge: 'ON THE HORIZON',
                  color: muted,
                  isDark: isDark,
                ),
              ),
              const SizedBox(height: 12),
              ...List.generate(futurePathway.length, (idx) {
                final m = futurePathway[idx];
                final isFeatured = m.featured;
                final illuminated = isFeatured || _illuminatedFutureId == m.id;
                final baseAlpha = isFeatured
                    ? 1.0
                    : (0.82 - idx * 0.05).clamp(0.70, 0.85);
                final targetFlagship = m.detailSlug == null
                    ? null
                    : flagshipPrototypes
                        .where((fp) => fp.slug == m.detailSlug)
                        .firstOrNull;
                return _RailRow(
                  railColor: isFeatured
                      ? AppColors.amber.withAlpha(200)
                      : muted.withAlpha(((1.0 - idx * 0.25) * 140).round()),
                  dashedRail: true,
                  nodeDashed: !isFeatured,
                  nodeColor: isFeatured
                      ? AppColors.amber
                      : (illuminated ? accent : muted),
                  isLast: idx == futurePathway.length - 1,
                  child: GestureDetector(
                    onTap: () {
                      HapticFeedback.selectionClick();
                      if (targetFlagship != null) {
                        Navigator.of(context).push(
                          MaterialPageRoute<void>(
                            builder: (_) => FlagshipProjectScreen(
                              project: targetFlagship,
                              isDark: isDark,
                              blueprintMode: widget.studio.blueprintMode,
                            ),
                          ),
                        );
                        return;
                      }
                      setState(() {
                        _illuminatedFutureId = illuminated ? null : m.id;
                      });
                    },
                    child: AnimatedOpacity(
                      duration: const Duration(milliseconds: 280),
                      opacity: isFeatured ? 1.0 : (illuminated ? 0.96 : baseAlpha),
                      child: AnimatedContainer(
                        duration: const Duration(milliseconds: 280),
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: isFeatured
                              ? const Color(0xFF0E1116)
                              : AppColors.card(isDark),
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(
                            color: isFeatured
                                ? AppColors.amber.withAlpha(185)
                                : (illuminated
                                    ? accent.withAlpha(180)
                                    : muted.withAlpha(100)),
                            width: (isFeatured || illuminated) ? 1.4 : 1.0,
                          ),
                          boxShadow: illuminated
                              ? [
                                  BoxShadow(
                                    color: (isFeatured ? AppColors.amber : accent)
                                        .withAlpha(38),
                                    blurRadius: 20,
                                  ),
                                ]
                              : null,
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  m.code,
                                  style: AppTheme.mono(
                                    size: 10,
                                    color: isFeatured ? AppColors.amber : muted,
                                  ),
                                ),
                                Container(
                                  padding: const EdgeInsets.symmetric(
                                      horizontal: 8, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isFeatured
                                        ? AppColors.amber.withAlpha(28)
                                        : Colors.transparent,
                                    borderRadius: BorderRadius.circular(20),
                                    border: Border.all(
                                      color: (isFeatured
                                              ? AppColors.amber
                                              : (illuminated ? accent : muted))
                                          .withAlpha(140),
                                    ),
                                  ),
                                  child: Text(
                                    m.tag,
                                    style: AppTheme.mono(
                                      size: 8.5,
                                      color: isFeatured
                                          ? AppColors.amber
                                          : (illuminated ? accent : muted),
                                      letterSpacing: 1.0,
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 10),
                            Text(
                              m.title,
                              style: AppTheme.display(
                                size: isFeatured ? 19 : 17,
                                color: isFeatured ? const Color(0xFFF3F5F7) : ink,
                                letterSpacing: -0.3,
                              ),
                            ),
                            const SizedBox(height: 6),
                            Text(
                              illuminated ? m.vision : m.summary,
                              style: TextStyle(
                                fontSize: 12.5,
                                height: 1.45,
                                color: isFeatured
                                    ? const Color(0xFF94A3B8)
                                    : (illuminated ? ink.withAlpha(220) : muted),
                              ),
                            ),
                            if (m.specsNote != null) ...[
                              const SizedBox(height: 10),
                              Container(
                                padding: const EdgeInsets.symmetric(
                                    horizontal: 9, vertical: 4),
                                decoration: BoxDecoration(
                                  color: AppColors.amber.withAlpha(20),
                                  borderRadius: BorderRadius.circular(20),
                                  border: Border.all(
                                      color: AppColors.amber.withAlpha(90)),
                                ),
                                child: Text(
                                  m.specsNote!,
                                  style: AppTheme.mono(
                                    size: 8.5,
                                    color: AppColors.amber,
                                    letterSpacing: 0.6,
                                  ),
                                ),
                              ),
                            ],
                            const SizedBox(height: 10),
                            Text(
                              targetFlagship != null
                                  ? 'EXPLORE ARCHITECTURE → · ${m.domain}'
                                  : (illuminated
                                      ? 'TAP TO DIM · ${m.domain}'
                                      : 'TAP TO ILLUMINATE · ${m.domain}'),
                              style: AppTheme.mono(
                                size: 9,
                                color: isFeatured
                                    ? AppColors.tealBright
                                    : (illuminated ? accent : muted),
                                letterSpacing: 0.7,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                );
              }),
            ],
          ],
        ),

        // Add local lab note / draft build FAB
        if (showBuilding)
          Positioned(
            right: 16,
            bottom: 96,
            child: MagneticControl(
              strength: 0.34,
              maxOffset: 11,
              child: FloatingActionButton.small(
                heroTag: 'add-lab-draft',
                backgroundColor: accent,
                foregroundColor: isDark ? AppColors.darkCanvas : Colors.white,
                tooltip: 'Add Local Lab Draft',
                onPressed: _openAddDraftDialog,
                child: const Icon(Icons.add_rounded),
              ),
            ),
          ),
      ],
    );
  }
}

class _ChapterBanner extends StatelessWidget {
  const _ChapterBanner({
    required this.label,
    required this.badge,
    required this.color,
    required this.isDark,
    this.highlightAmber = false,
  });

  final String label;
  final String badge;
  final Color color;
  final bool isDark;
  final bool highlightAmber;

  @override
  Widget build(BuildContext context) {
    return Wrap(
      crossAxisAlignment: WrapCrossAlignment.center,
      spacing: 8,
      runSpacing: 6,
      children: [
        Text(
          label,
          style: AppTheme.mono(
            size: 10.5,
            color: color,
            weight: FontWeight.w700,
            letterSpacing: 1.3,
          ),
        ),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
          decoration: BoxDecoration(
            color: highlightAmber
                ? AppColors.amber.withAlpha(28)
                : AppColors.card(isDark),
            borderRadius: BorderRadius.circular(20),
            border: Border.all(
              color: highlightAmber
                  ? AppColors.amber.withAlpha(110)
                  : AppColors.border(isDark),
            ),
          ),
          child: Text(
            badge,
            style: AppTheme.mono(
              size: 8.5,
              color: highlightAmber ? AppColors.amber : AppColors.muted(isDark),
              letterSpacing: 0.9,
            ),
          ),
        ),
      ],
    );
  }
}

class _RailRow extends StatelessWidget {
  const _RailRow({
    required this.child,
    required this.railColor,
    required this.nodeColor,
    this.nodeFilled = false,
    this.nodeDashed = false,
    this.dashedRail = false,
    this.isLast = false,
    this.energyPulse,
  });

  final Widget child;
  final Color railColor;
  final Color nodeColor;
  final bool nodeFilled;
  final bool nodeDashed;
  final bool dashedRail;
  final bool isLast;
  final double? energyPulse;

  @override
  Widget build(BuildContext context) {
    return IntrinsicHeight(
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SizedBox(
            width: 24,
            child: CustomPaint(
              painter: _RailNodePainter(
                railColor: railColor,
                nodeColor: nodeColor,
                nodeFilled: nodeFilled,
                nodeDashed: nodeDashed,
                dashedRail: dashedRail,
                isLast: isLast,
                energyPulse: energyPulse,
              ),
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Padding(
              padding: const EdgeInsets.only(bottom: 14),
              child: child,
            ),
          ),
        ],
      ),
    );
  }
}

class _RailNodePainter extends CustomPainter {
  _RailNodePainter({
    required this.railColor,
    required this.nodeColor,
    required this.nodeFilled,
    required this.nodeDashed,
    required this.dashedRail,
    required this.isLast,
    required this.energyPulse,
  });

  final Color railColor;
  final Color nodeColor;
  final bool nodeFilled;
  final bool nodeDashed;
  final bool dashedRail;
  final bool isLast;
  final double? energyPulse;

  @override
  void paint(Canvas canvas, Size size) {
    final cx = size.width / 2;
    const nodeY = 26.0;
    final linePaint = Paint()
      ..color = railColor
      ..strokeWidth = 2.0;

    if (!isLast) {
      if (dashedRail) {
        for (double y = 0; y < size.height; y += 10) {
          canvas.drawLine(Offset(cx, y), Offset(cx, (y + 5).clamp(0, size.height)), linePaint);
        }
      } else {
        canvas.drawLine(Offset(cx, 0), Offset(cx, size.height), linePaint);
      }
    } else {
      for (double y = 0; y < nodeY + 40 && y < size.height; y += 10) {
        canvas.drawLine(Offset(cx, y), Offset(cx, y + 4), linePaint);
      }
    }

    if (energyPulse != null) {
      final py = energyPulse! * size.height;
      canvas.drawCircle(
        Offset(cx, py),
        4.0,
        Paint()..color = AppColors.tealBright.withAlpha(170),
      );
    }

    if (nodeFilled) {
      canvas.drawCircle(Offset(cx, nodeY), 5.2, Paint()..color = nodeColor);
    } else if (nodeDashed) {
      canvas.drawCircle(
        Offset(cx, nodeY),
        6.0,
        Paint()
          ..color = nodeColor
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.6,
      );
    } else {
      canvas.drawCircle(Offset(cx, nodeY), 6.2, Paint()..color = const Color(0xFF0A0D12));
      canvas.drawCircle(
        Offset(cx, nodeY),
        5.5,
        Paint()
          ..color = nodeColor
          ..style = PaintingStyle.stroke
          ..strokeWidth = 2.0,
      );
      canvas.drawCircle(Offset(cx, nodeY), 2.3, Paint()..color = nodeColor);
    }
  }

  @override
  bool shouldRepaint(covariant _RailNodePainter old) =>
      old.energyPulse != energyPulse || old.nodeColor != nodeColor;
}

class _BuiltProjectCard extends StatelessWidget {
  const _BuiltProjectCard({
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
    return GestureDetector(
      onTap: () {
        HapticFeedback.lightImpact();
        Navigator.of(context).push(
          MaterialPageRoute<void>(
            builder: (_) => ProjectSpecSheet(
              project: project,
              isDark: isDark,
              blueprintMode: blueprintMode,
            ),
          ),
        );
      },
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(
          color: AppColors.card(isDark),
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: AppColors.border(isDark)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Hero(
              tag: 'project-schematic-${project.id}',
              child: Material(
                color: Colors.transparent,
                child: project.photos.isNotEmpty
                    ? Container(
                        height: 158,
                        width: double.infinity,
                        decoration: BoxDecoration(
                          color: const Color(0xFF0A0D12),
                          borderRadius: BorderRadius.circular(14),
                          border: Border.all(color: AppColors.border(isDark)),
                        ),
                        clipBehavior: Clip.antiAlias,
                        child: Stack(
                          fit: StackFit.expand,
                          children: [
                            HardwareCalloutPhoto(
                              assetPath: project.photos.first.assetPath,
                              blueprintMode: blueprintMode,
                              padding: const EdgeInsets.all(6),
                            ),
                            Positioned(
                              right: 8,
                              bottom: 8,
                              child: Container(
                                padding: const EdgeInsets.symmetric(
                                    horizontal: 8, vertical: 3),
                                decoration: BoxDecoration(
                                  color: Colors.black.withAlpha(190),
                                  borderRadius: BorderRadius.circular(20),
                                  border: Border.all(color: Colors.white24),
                                ),
                                child: Text(
                                  '${project.photos.length} PHOTOS',
                                  style: AppTheme.mono(
                                    size: 8.5,
                                    color: AppColors.tealBright,
                                    weight: FontWeight.w700,
                                  ),
                                ),
                              ),
                            ),
                          ],
                        ),
                      )
                    : InteractiveSchematic(
                        kind: project.schematic,
                        height: 150,
                        interactive: false,
                      ),
              ),
            ),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  '${project.index} · ${project.collaboratorLabel.toUpperCase()}',
                  style: AppTheme.mono(size: 9.5, color: accent),
                ),
                Text(
                  project.period,
                  style: AppTheme.mono(size: 9, color: AppColors.muted(isDark)),
                ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              project.title,
              style: AppTheme.display(
                size: 17.5,
                color: AppColors.ink(isDark),
                letterSpacing: -0.35,
              ),
            ),
            const SizedBox(height: 6),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Flexible(
                  child: Text(
                    project.keyMetric,
                    overflow: TextOverflow.ellipsis,
                    style: AppTheme.mono(size: 10, color: AppColors.muted(isDark)),
                  ),
                ),
                Row(
                  children: [
                    Text('SPECS', style: AppTheme.mono(size: 9.5, color: accent)),
                    Icon(Icons.arrow_forward_rounded, size: 13, color: accent),
                  ],
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _ActiveBuildCard extends StatelessWidget {
  const _ActiveBuildCard({
    required this.buildItem,
    required this.isDark,
    this.blueprintMode = false,
    this.onDelete,
  });

  final CurrentProject buildItem;
  final bool isDark;
  final bool blueprintMode;
  final VoidCallback? onDelete;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.card(isDark),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: accent.withAlpha(110)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              SizedBox(
                width: 44,
                height: 44,
                child: Stack(
                  alignment: Alignment.center,
                  children: [
                    CircularProgressIndicator(
                      value: buildItem.progress,
                      strokeWidth: 3.5,
                      backgroundColor: AppColors.elevated(isDark),
                      color: accent,
                    ),
                    Text(
                      '${(buildItem.progress * 100).round()}%',
                      style: AppTheme.mono(
                        size: 9,
                        color: AppColors.ink(isDark),
                        weight: FontWeight.w700,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${buildItem.code} · ${buildItem.status.toUpperCase()}',
                      style: AppTheme.mono(size: 9.5, color: AppColors.amber),
                    ),
                    const SizedBox(height: 3),
                    Text(
                      buildItem.title,
                      style: AppTheme.display(
                        size: 16.5,
                        color: AppColors.ink(isDark),
                        letterSpacing: -0.3,
                      ),
                    ),
                  ],
                ),
              ),
              if (onDelete != null)
                IconButton(
                  icon: const Icon(Icons.delete_outline_rounded, size: 18),
                  color: AppColors.muted(isDark),
                  onPressed: onDelete,
                ),
            ],
          ),
          const SizedBox(height: 10),
          Text(
            buildItem.summary,
            style: TextStyle(
              fontSize: 12.5,
              height: 1.45,
              color: AppColors.muted(isDark),
            ),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: buildItem.tools
                .map(
                  (t) => Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                    decoration: BoxDecoration(
                      color: AppColors.elevated(isDark),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      t,
                      style: AppTheme.mono(
                        size: 9,
                        color: AppColors.ink(isDark),
                        letterSpacing: 0.3,
                      ),
                    ),
                  ),
                )
                .toList(),
          ),
          if (buildItem.detailSlug != null) ...[
            const SizedBox(height: 12),
            TextButton.icon(
              style: TextButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                foregroundColor: accent,
                side: BorderSide(color: accent.withAlpha(110)),
              ),
              onPressed: () {
                final target = flagshipPrototypes
                    .where((fp) => fp.slug == buildItem.detailSlug)
                    .firstOrNull;
                if (target == null) return;
                HapticFeedback.lightImpact();
                Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => FlagshipProjectScreen(
                      project: target,
                      isDark: isDark,
                      blueprintMode: blueprintMode,
                    ),
                  ),
                );
              },
              icon: const Icon(Icons.architecture_rounded, size: 14),
              label: Text('ARCHITECTURE →', style: AppTheme.mono(size: 9.5, color: accent)),
            ),
          ],
        ],
      ),
    );
  }
}
