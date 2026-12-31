import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../theme/app_theme.dart';
import '../widgets/digital_id_card.dart';
import '../widgets/magnetic_control.dart';
import 'cv_viewer_screen.dart';

class ConnectTab extends StatelessWidget {
  const ConnectTab({
    super.key,
    required this.isDark,
    required this.tiltX,
    required this.tiltY,
    required this.scrollController,
  });

  final bool isDark;
  final double tiltX;
  final double tiltY;
  final ScrollController scrollController;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    final ink = AppColors.ink(isDark);
    final muted = AppColors.muted(isDark);

    return ListView(
      controller: scrollController,
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 120),
      children: [
        Text(
          'CONNECT & DIGITAL ID',
          style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.6),
        ),
        const SizedBox(height: 6),
        Text(
          "Let's build something that matters.",
          style: AppTheme.display(size: 28, color: ink),
        ),
        const SizedBox(height: 16),

        // Interactive 3D Tiltable Engineer ID Card (tap to flip QR)
        DigitalIdCard(isDark: isDark, tiltX: tiltX, tiltY: tiltY),
        const SizedBox(height: 8),
        Text(
          'Tilt phone or drag card · Tap to flip QR (Telegram / LinkedIn)',
          textAlign: TextAlign.center,
          style: AppTheme.mono(size: 9.5, color: muted),
        ),
        const SizedBox(height: 22),

        // Offline CV PDF Viewer & Export CTA
        MagneticControl(
          strength: 0.22,
          maxOffset: 8,
          child: SizedBox(
            width: double.infinity,
            child: ElevatedButton.icon(
              style: ElevatedButton.styleFrom(
                backgroundColor: accent,
                foregroundColor: isDark ? AppColors.darkCanvas : Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 15),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(18),
                ),
                elevation: 0,
              ),
              onPressed: () {
                HapticFeedback.lightImpact();
                Navigator.of(context).push(
                  MaterialPageRoute<void>(
                    builder: (_) => CvViewerScreen(isDark: isDark),
                  ),
                );
              },
              icon: const Icon(Icons.picture_as_pdf_rounded, size: 19),
              label: Text(
                'VIEW / EXPORT CV PDF',
                style: AppTheme.mono(
                  size: 11,
                  weight: FontWeight.w700,
                  letterSpacing: 1.1,
                ),
              ),
            ),
          ),
        ),
        const SizedBox(height: 20),

        Text(
          'DIRECT CHANNELS (TAP OPEN · HOLD COPY)',
          style: AppTheme.mono(size: 9.5, color: muted, letterSpacing: 1.3),
        ),
        const SizedBox(height: 10),

        _ContactRow(
          icon: Icons.send_rounded,
          label: 'Telegram',
          value: PortfolioProfile.telegramHandle,
          highlight: true,
          isDark: isDark,
          onTap: () => LinkService.open(context, PortfolioProfile.telegramUrl),
          onCopy: () => LinkService.copy(
            context,
            PortfolioProfile.telegramHandle,
            label: 'Telegram',
          ),
        ),
        _ContactRow(
          icon: Icons.call_rounded,
          label: 'Phone',
          value: PortfolioProfile.phoneDisplay,
          isDark: isDark,
          onTap: () => LinkService.open(context, PortfolioProfile.phoneUri),
          onCopy: () => LinkService.copy(
            context,
            PortfolioProfile.phoneDisplay,
            label: 'Phone',
          ),
        ),
        _ContactRow(
          icon: Icons.mail_outline_rounded,
          label: 'Primary Email',
          value: PortfolioProfile.primaryEmail,
          isDark: isDark,
          onTap: () =>
              LinkService.open(context, 'mailto:${PortfolioProfile.primaryEmail}'),
          onCopy: () => LinkService.copy(
            context,
            PortfolioProfile.primaryEmail,
            label: 'Email',
          ),
        ),
        _ContactRow(
          icon: Icons.school_outlined,
          label: 'Academic Email',
          value: PortfolioProfile.academicEmail,
          isDark: isDark,
          onTap: () =>
              LinkService.open(context, 'mailto:${PortfolioProfile.academicEmail}'),
          onCopy: () => LinkService.copy(
            context,
            PortfolioProfile.academicEmail,
            label: 'Email',
          ),
        ),
        _ContactRow(
          icon: Icons.work_outline_rounded,
          label: 'LinkedIn',
          value: 'linkedin.com/in/fasil-tariku-909274433',
          isDark: isDark,
          onTap: () => LinkService.open(context, PortfolioProfile.linkedinUrl),
          onCopy: () => LinkService.copy(
            context,
            PortfolioProfile.linkedinUrl,
            label: 'LinkedIn',
          ),
        ),
        _ContactRow(
          icon: Icons.play_circle_outline_rounded,
          label: 'YouTube',
          value: 'Engineering Builds & Makerspace',
          isDark: isDark,
          onTap: () => LinkService.open(context, PortfolioProfile.youtubeUrl),
          onCopy: () => LinkService.copy(
            context,
            PortfolioProfile.youtubeUrl,
            label: 'YouTube',
          ),
        ),

        const SizedBox(height: 20),
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.card(isDark),
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.border(isDark)),
          ),
          child: Text(
            PortfolioProfile.referencesNote,
            style: AppTheme.mono(size: 10, color: muted, height: 1.5),
          ),
        ),
        const SizedBox(height: 14),
        Text(
          '© 2026 ${PortfolioProfile.name} · ${PortfolioProfile.location}',
          textAlign: TextAlign.center,
          style: AppTheme.mono(size: 9.5, color: muted),
        ),
      ],
    );
  }
}

class _ContactRow extends StatelessWidget {
  const _ContactRow({
    required this.icon,
    required this.label,
    required this.value,
    required this.isDark,
    required this.onTap,
    required this.onCopy,
    this.highlight = false,
  });

  final IconData icon;
  final String label;
  final String value;
  final bool isDark;
  final VoidCallback onTap;
  final VoidCallback onCopy;
  final bool highlight;

  @override
  Widget build(BuildContext context) {
    final accent = AppColors.accent(isDark);
    return MagneticControl(
      strength: 0.12,
      maxOffset: 5,
      child: Container(
        margin: const EdgeInsets.only(bottom: 10),
        decoration: BoxDecoration(
          color: highlight ? accent.withAlpha(isDark ? 24 : 16) : AppColors.card(isDark),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: highlight ? accent.withAlpha(120) : AppColors.border(isDark),
          ),
        ),
        child: InkWell(
          borderRadius: BorderRadius.circular(16),
          onTap: () {
            HapticFeedback.selectionClick();
            onTap();
          },
          onLongPress: onCopy,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 13),
            child: Row(
              children: [
                Container(
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(
                    color: AppColors.elevated(isDark),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(icon, size: 18, color: accent),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        label.toUpperCase(),
                        style: AppTheme.mono(size: 9, color: AppColors.muted(isDark)),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        value,
                        overflow: TextOverflow.ellipsis,
                        style: AppTheme.mono(
                          size: 12,
                          color: AppColors.ink(isDark),
                          weight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  tooltip: 'Copy $label',
                  icon: Icon(Icons.copy_rounded, size: 16, color: AppColors.muted(isDark)),
                  onPressed: onCopy,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
