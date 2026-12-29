import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../theme/app_theme.dart';

/// Opens a full-screen pinch-to-zoom swipeable gallery for real hardware photos
/// or scanned proof documents.
void showPhotoLightbox(
  BuildContext context, {
  required List<PhotoItem> photos,
  required String title,
  int initialIndex = 0,
}) {
  HapticFeedback.lightImpact();
  Navigator.of(context).push(
    MaterialPageRoute<void>(
      fullscreenDialog: true,
      builder: (_) => _PhotoLightboxScreen(
        photos: photos,
        title: title,
        initialIndex: initialIndex,
      ),
    ),
  );
}

class _PhotoLightboxScreen extends StatefulWidget {
  const _PhotoLightboxScreen({
    required this.photos,
    required this.title,
    required this.initialIndex,
  });

  final List<PhotoItem> photos;
  final String title;
  final int initialIndex;

  @override
  State<_PhotoLightboxScreen> createState() => _PhotoLightboxScreenState();
}

class _PhotoLightboxScreenState extends State<_PhotoLightboxScreen> {
  late final PageController _pageController =
      PageController(initialPage: widget.initialIndex);
  late int _index = widget.initialIndex;

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final total = widget.photos.length;
    final current = widget.photos[_index];

    return Scaffold(
      backgroundColor: const Color(0xFF06080B),
      appBar: AppBar(
        backgroundColor: Colors.transparent,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.close_rounded, color: Colors.white),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Text(
          '${(_index + 1).toString().padLeft(2, '0')} / ${total.toString().padLeft(2, '0')} · ${widget.title.toUpperCase()}',
          overflow: TextOverflow.ellipsis,
          style: AppTheme.mono(size: 10, color: AppColors.tealBright, letterSpacing: 1.0),
        ),
      ),
      body: Column(
        children: [
          Expanded(
            child: PageView.builder(
              controller: _pageController,
              itemCount: total,
              onPageChanged: (i) {
                HapticFeedback.selectionClick();
                setState(() => _index = i);
              },
              itemBuilder: (_, i) {
                final photo = widget.photos[i];
                return InteractiveViewer(
                  minScale: 1.0,
                  maxScale: 4.0,
                  child: Center(
                    child: Image.asset(
                      photo.assetPath,
                      fit: BoxFit.contain,
                      errorBuilder: (_, __, ___) => const Icon(
                        Icons.broken_image_outlined,
                        color: Colors.white54,
                        size: 48,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.fromLTRB(20, 14, 20, 28),
            decoration: const BoxDecoration(
              color: Color(0xFF0E1116),
              border: Border(top: BorderSide(color: Color(0xFF232A35))),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  current.caption,
                  style: const TextStyle(
                    fontSize: 12.5,
                    height: 1.45,
                    color: Color(0xFFE2E8F0),
                  ),
                ),
                if (total > 1) ...[
                  const SizedBox(height: 10),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: List.generate(
                      total,
                      (i) => Container(
                        width: i == _index ? 20 : 6,
                        height: 6,
                        margin: const EdgeInsets.symmetric(horizontal: 3),
                        decoration: BoxDecoration(
                          color: i == _index
                              ? AppColors.tealBright
                              : Colors.white24,
                          borderRadius: BorderRadius.circular(10),
                        ),
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Interactive Evidence & Proof Bottom Sheet for KPIs, awards, fellowships,
/// education records, and community impact badges.
void showProofBottomSheet(
  BuildContext context, {
  required bool isDark,
  required String kind,
  required String title,
  required String subtitle,
  required String summary,
  required String verificationNote,
  List<PhotoItem> photos = const [],
  String? externalUrl,
  String externalLabel = 'Open Verified Link',
}) {
  HapticFeedback.lightImpact();
  final accent = AppColors.accent(isDark);
  final ink = AppColors.ink(isDark);
  final muted = AppColors.muted(isDark);
  final hasProofMedia = photos.isNotEmpty || (externalUrl != null && externalUrl.isNotEmpty);

  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: AppColors.card(isDark),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (ctx) => DraggableScrollableSheet(
      expand: false,
      initialChildSize: photos.isNotEmpty ? 0.72 : 0.48,
      maxChildSize: 0.92,
      minChildSize: 0.32,
      builder: (_, controller) => ListView(
        controller: controller,
        padding: const EdgeInsets.fromLTRB(20, 14, 20, 28),
        children: [
          Center(
            child: Container(
              width: 40,
              height: 4,
              decoration: BoxDecoration(
                color: muted.withAlpha(90),
                borderRadius: BorderRadius.circular(4),
              ),
            ),
          ),
          const SizedBox(height: 16),
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: (hasProofMedia ? accent : AppColors.amber).withAlpha(28),
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(
                    color: (hasProofMedia ? accent : AppColors.amber).withAlpha(110),
                  ),
                ),
                child: Text(
                  hasProofMedia
                      ? 'VERIFIED PROOF · ${kind.toUpperCase()}'
                      : 'CREDENTIAL SUMMARY · ${kind.toUpperCase()}',
                  style: AppTheme.mono(
                    size: 9,
                    color: hasProofMedia ? accent : AppColors.amber,
                    weight: FontWeight.w700,
                    letterSpacing: 1.0,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Text(title, style: AppTheme.display(size: 21, color: ink)),
          const SizedBox(height: 4),
          Text(subtitle, style: AppTheme.mono(size: 10.5, color: muted)),
          const SizedBox(height: 12),
          Text(summary, style: TextStyle(fontSize: 13.5, height: 1.5, color: ink.withAlpha(225))),

          if (photos.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text(
              'ATTACHED PROOF (${photos.length}) · TAP TO ZOOM',
              style: AppTheme.mono(size: 9.5, color: accent, letterSpacing: 1.2),
            ),
            const SizedBox(height: 10),
            SizedBox(
              height: 185,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                itemCount: photos.length,
                separatorBuilder: (_, __) => const SizedBox(width: 10),
                itemBuilder: (_, i) {
                  final p = photos[i];
                  return GestureDetector(
                    onTap: () => showPhotoLightbox(
                      ctx,
                      photos: photos,
                      title: title,
                      initialIndex: i,
                    ),
                    child: Container(
                      width: photos.length == 1 ? 260 : 210,
                      decoration: BoxDecoration(
                        color: const Color(0xFF0A0D12),
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: AppColors.border(isDark)),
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
                            right: 8,
                            bottom: 8,
                            child: Container(
                              padding: const EdgeInsets.all(6),
                              decoration: BoxDecoration(
                                color: Colors.black.withAlpha(180),
                                shape: BoxShape.circle,
                              ),
                              child: const Icon(Icons.zoom_in_rounded,
                                  color: Colors.white, size: 16),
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

          if (externalUrl != null && externalUrl.isNotEmpty) ...[
            const SizedBox(height: 16),
            OutlinedButton.icon(
              onPressed: () => LinkService.open(ctx, externalUrl),
              icon: Icon(Icons.open_in_new_rounded, size: 16, color: accent),
              label: Text(externalLabel, style: AppTheme.mono(size: 10.5, color: ink)),
            ),
          ],

          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppColors.elevated(isDark),
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: AppColors.border(isDark)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'VERIFICATION NOTE',
                  style: AppTheme.mono(size: 9.5, color: accent, letterSpacing: 1.2),
                ),
                const SizedBox(height: 6),
                Text(
                  verificationNote,
                  style: TextStyle(fontSize: 12, height: 1.45, color: muted),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    ElevatedButton.icon(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: accent,
                        foregroundColor: isDark ? AppColors.darkCanvas : Colors.white,
                        elevation: 0,
                      ),
                      onPressed: () => LinkService.open(ctx, PortfolioProfile.telegramUrl),
                      icon: const Icon(Icons.send_rounded, size: 14),
                      label: Text('Telegram ${PortfolioProfile.telegramHandle}',
                          style: AppTheme.mono(size: 9.5)),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => LinkService.open(
                        ctx,
                        'mailto:${PortfolioProfile.primaryEmail}?subject=${Uri.encodeComponent('Proof Request: $title')}',
                      ),
                      icon: Icon(Icons.mail_outline_rounded, size: 14, color: accent),
                      label: Text('Request Document',
                          style: AppTheme.mono(size: 9.5, color: ink)),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    ),
  );
}
