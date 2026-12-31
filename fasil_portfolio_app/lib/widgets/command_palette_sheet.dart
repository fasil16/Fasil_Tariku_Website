import 'package:flutter/material.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../services/studio_state.dart';
import '../theme/app_theme.dart';
import 'credentials_archive_sheet.dart';
import 'digital_id_card.dart';

/// Universal Quick-Search Command Palette modal sheet mirroring the web `⌘K` palette.
void showCommandPaletteSheet(
  BuildContext context, {
  required bool isDark,
  required StudioState studio,
  required VoidCallback onJumpTrajectory,
  required VoidCallback onJumpJourney,
  required VoidCallback onOpenCv,
  double tiltX = 0,
  double tiltY = 0,
}) {
  studio.playDetent();
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: AppColors.canvas(isDark),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (ctx) => _CommandPaletteBody(
      isDark: isDark,
      studio: studio,
      onJumpTrajectory: onJumpTrajectory,
      onJumpJourney: onJumpJourney,
      onOpenCv: onOpenCv,
      tiltX: tiltX,
      tiltY: tiltY,
    ),
  );
}

class _CmdItem {
  const _CmdItem(this.group, this.title, this.subtitle, this.icon, this.onTap);
  final String group;
  final String title;
  final String subtitle;
  final IconData icon;
  final VoidCallback onTap;
}

class _CommandPaletteBody extends StatefulWidget {
  const _CommandPaletteBody({
    required this.isDark,
    required this.studio,
    required this.onJumpTrajectory,
    required this.onJumpJourney,
    required this.onOpenCv,
    required this.tiltX,
    required this.tiltY,
  });

  final bool isDark;
  final StudioState studio;
  final VoidCallback onJumpTrajectory;
  final VoidCallback onJumpJourney;
  final VoidCallback onOpenCv;
  final double tiltX;
  final double tiltY;

  @override
  State<_CommandPaletteBody> createState() => _CommandPaletteBodyState();
}

class _CommandPaletteBodyState extends State<_CommandPaletteBody> {
  String _query = '';

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDark;
    final accent = AppColors.accent(isDark);
    final ink = AppColors.ink(isDark);
    final muted = AppColors.muted(isDark);
    final s = widget.studio;

    final items = <_CmdItem>[
      _CmdItem(
        'AUDIENCE LENSES',
        'All Work',
        'Reset executive filter',
        Icons.explore_outlined,
        () {
          s.setAudienceLens(AudienceLens.all);
          Navigator.pop(context);
        },
      ),
      _CmdItem(
        'AUDIENCE LENSES',
        'MedTech & Global Health',
        'OVSI, PPE, WHO & BiT-BDU proof',
        Icons.medical_services_outlined,
        () {
          s.setAudienceLens(AudienceLens.medtech);
          Navigator.pop(context);
          widget.onJumpTrajectory();
        },
      ),
      _CmdItem(
        'AUDIENCE LENSES',
        'Robotics & Embedded',
        'ESP32, YOLO11n, CleanSlice',
        Icons.precision_manufacturing_outlined,
        () {
          s.setAudienceLens(AudienceLens.robotics);
          Navigator.pop(context);
          widget.onJumpTrajectory();
        },
      ),
      _CmdItem(
        'AUDIENCE LENSES',
        'Venture & Incubation',
        'Bruh \$5k, TOM, FAO/EU/GIZ ToT',
        Icons.rocket_launch_outlined,
        () {
          s.setAudienceLens(AudienceLens.venture);
          Navigator.pop(context);
          widget.onJumpJourney();
        },
      ),
      _CmdItem(
        'MODES & TOOLS',
        'CAD Blueprint / X-Ray Mode',
        s.blueprintMode ? 'Currently ON · tap to disable' : 'Overlay verified hardware pins',
        Icons.grid_on_rounded,
        () {
          s.toggleBlueprintMode();
          Navigator.pop(context);
        },
      ),
      _CmdItem(
        'MODES & TOOLS',
        s.swissIndex ? 'Switch to Editorial Cards' : 'Switch to Swiss Index',
        'Compact scannable typographic rows',
        Icons.view_agenda_outlined,
        () {
          s.toggleSwissIndex();
          Navigator.pop(context);
        },
      ),
      _CmdItem(
        'MODES & TOOLS',
        'Tactile Soundscape',
        s.soundEnabled ? 'Currently ON · tap to mute' : 'Currently OFF (muted by default)',
        s.soundEnabled ? Icons.volume_up_rounded : Icons.volume_off_rounded,
        () {
          s.toggleSound();
          Navigator.pop(context);
        },
      ),
      _CmdItem(
        'MODES & TOOLS',
        'Digital ID Card / QR',
        '3D tiltable card & Telegram QR',
        Icons.badge_outlined,
        () {
          Navigator.pop(context);
          showDigitalIdModal(context, isDark: isDark, tiltX: widget.tiltX, tiltY: widget.tiltY);
        },
      ),
      _CmdItem(
        'MODES & TOOLS',
        'Credentials Archive & Proof Network',
        '24 verified certificates · constellation graph',
        Icons.hub_outlined,
        () {
          Navigator.pop(context);
          showCredentialsArchiveSheet(context, isDark: isDark);
        },
      ),
      _CmdItem(
        'MODES & TOOLS',
        'View / Export Offline CV PDF',
        'Generated on-device',
        Icons.description_outlined,
        () {
          Navigator.pop(context);
          widget.onOpenCv();
        },
      ),
      for (final p in flagshipPrototypes)
        _CmdItem(
          'FLAGSHIP PROTOTYPES',
          p.shortTitle,
          '${p.index} · ${p.accentLabel}',
          Icons.science_outlined,
          () {
            Navigator.pop(context);
            widget.onJumpTrajectory();
          },
        ),
      for (final p in builtProjects)
        _CmdItem(
          'BUILT PROJECTS',
          p.shortTitle,
          '${p.index} · ${p.keyMetric}',
          Icons.memory_rounded,
          () {
            Navigator.pop(context);
            widget.onJumpTrajectory();
          },
        ),
      _CmdItem(
        'CONTACTS',
        'Telegram ${PortfolioProfile.telegramHandle}',
        PortfolioProfile.telegramUrl,
        Icons.send_rounded,
        () {
          Navigator.pop(context);
          LinkService.open(context, PortfolioProfile.telegramUrl);
        },
      ),
      _CmdItem(
        'CONTACTS',
        'LinkedIn Profile',
        'Open in browser',
        Icons.link_rounded,
        () {
          Navigator.pop(context);
          LinkService.open(context, PortfolioProfile.linkedinUrl);
        },
      ),
    ];

    final q = _query.trim().toLowerCase();
    final filtered = q.isEmpty
        ? items
        : items
            .where((i) =>
                i.title.toLowerCase().contains(q) ||
                i.subtitle.toLowerCase().contains(q) ||
                i.group.toLowerCase().contains(q))
            .toList();

    return DraggableScrollableSheet(
      expand: false,
      initialChildSize: 0.78,
      maxChildSize: 0.94,
      minChildSize: 0.45,
      builder: (_, controller) => Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 14, 16, 10),
            child: TextField(
              autofocus: false,
              onChanged: (v) => setState(() => _query = v),
              style: TextStyle(color: ink, fontSize: 14),
              decoration: InputDecoration(
                prefixIcon: Icon(Icons.search_rounded, color: accent),
                hintText: 'Search projects, proofs, modes, or contacts...',
                filled: true,
                fillColor: AppColors.card(isDark),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: BorderSide(color: AppColors.border(isDark)),
                ),
              ),
            ),
          ),
          Expanded(
            child: ListView.builder(
              controller: controller,
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 24),
              itemCount: filtered.length,
              itemBuilder: (_, idx) {
                final it = filtered[idx];
                return ListTile(
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  leading: Icon(it.icon, color: accent, size: 20),
                  title: Text(it.title, style: TextStyle(color: ink, fontSize: 14)),
                  subtitle: Text(
                    '${it.group} · ${it.subtitle}',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: AppTheme.mono(size: 9, color: muted),
                  ),
                  onTap: it.onTap,
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
