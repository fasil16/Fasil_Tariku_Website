import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../theme/app_theme.dart';
import 'proof_sheet.dart';
import 'proof_network_graph.dart';

/// Filterable Verified Credentials Gallery (24 unique sanitized certificates &
/// official letters) with instant pinch-to-zoom Lightbox and live OpenWHO link.
void showCredentialsArchiveSheet(BuildContext context, {required bool isDark}) {
  HapticFeedback.lightImpact();
  showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: AppColors.canvas(isDark),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (ctx) => _CredentialsArchiveBody(isDark: isDark),
  );
}

class _CredentialsArchiveBody extends StatefulWidget {
  const _CredentialsArchiveBody({required this.isDark});
  final bool isDark;

  @override
  State<_CredentialsArchiveBody> createState() => _CredentialsArchiveBodyState();
}

class _CredentialsArchiveBodyState extends State<_CredentialsArchiveBody> {
  static const _categories = [
    'All',
    'Awards & Grants',
    'Engineering & MedTech',
    'UN / EU / GIZ ToT',
    'Mentorship & Conferences',
    'Vocational',
  ];

  String _selected = 'All';
  bool _networkView = false;

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDark;
    final accent = AppColors.accent(isDark);
    final ink = AppColors.ink(isDark);
    final muted = AppColors.muted(isDark);

    final filtered = _selected == 'All'
        ? verifiedCertificates
        : verifiedCertificates.where((c) => c.category == _selected).toList();
    final photos = filtered.map((c) => c.toPhotoItem()).toList();

    return DraggableScrollableSheet(
      expand: false,
      initialChildSize: 0.88,
      maxChildSize: 0.96,
      minChildSize: 0.5,
      builder: (_, controller) => Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 14, 12, 8),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'VERIFIED CREDENTIALS (${filtered.length}/${verifiedCertificates.length})',
                        style: AppTheme.mono(size: 10, color: accent, letterSpacing: 1.2),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        'Certificates & Official Proof',
                        style: AppTheme.display(size: 20, color: ink),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  icon: Icon(Icons.close_rounded, color: ink),
                  onPressed: () => Navigator.of(context).pop(),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Row(
              children: [
                ChoiceChip(
                  selected: !_networkView,
                  label: Text('Archive Grid', style: AppTheme.mono(size: 9.5)),
                  selectedColor: accent,
                  onSelected: (_) {
                    HapticFeedback.selectionClick();
                    setState(() => _networkView = false);
                  },
                ),
                const SizedBox(width: 8),
                ChoiceChip(
                  selected: _networkView,
                  label: Text('Proof Network', style: AppTheme.mono(size: 9.5)),
                  selectedColor: accent,
                  onSelected: (_) {
                    HapticFeedback.selectionClick();
                    setState(() => _networkView = true);
                  },
                ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          if (!_networkView) ...[
          SizedBox(
            height: 44,
            child: ListView.separated(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              scrollDirection: Axis.horizontal,
              itemCount: _categories.length,
              separatorBuilder: (_, __) => const SizedBox(width: 8),
              itemBuilder: (_, i) {
                final cat = _categories[i];
                final active = _selected == cat;
                return ChoiceChip(
                  selected: active,
                  label: Text(
                    cat,
                    style: AppTheme.mono(
                      size: 9,
                      color: active
                          ? (isDark ? AppColors.darkCanvas : Colors.white)
                          : ink,
                    ),
                  ),
                  selectedColor: accent,
                  backgroundColor: AppColors.card(isDark),
                  side: BorderSide(color: active ? accent : AppColors.border(isDark)),
                  onSelected: (_) {
                    HapticFeedback.selectionClick();
                    setState(() => _selected = cat);
                  },
                );
              },
            ),
          ),
          const SizedBox(height: 8),
          ],
          if (_networkView)
            Expanded(
              child: ListView(
                controller: controller,
                padding: const EdgeInsets.fromLTRB(16, 4, 16, 28),
                children: [
                  ProofNetworkGraph(
                    onSelectCertificate: (cert) {
                      showPhotoLightbox(
                        context,
                        photos: [cert.toPhotoItem()],
                        title: cert.title,
                      );
                    },
                  ),
                ],
              ),
            )
          else
          Expanded(
            child: ListView.builder(
              controller: controller,
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 28),
              itemCount: filtered.length,
              itemBuilder: (_, i) {
                final cert = filtered[i];
                return Container(
                  margin: const EdgeInsets.only(bottom: 12),
                  decoration: BoxDecoration(
                    color: AppColors.card(isDark),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: AppColors.border(isDark)),
                  ),
                  child: InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => showPhotoLightbox(
                      context,
                      photos: photos,
                      title: 'Verified Credentials',
                      initialIndex: i,
                    ),
                    child: Padding(
                      padding: const EdgeInsets.all(10),
                      child: Row(
                        children: [
                          Container(
                            width: 88,
                            height: 68,
                            decoration: BoxDecoration(
                              color: const Color(0xFF0A0D12),
                              borderRadius: BorderRadius.circular(10),
                            ),
                            clipBehavior: Clip.antiAlias,
                            child: Image.asset(cert.assetPath, fit: BoxFit.contain),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  '${cert.category.toUpperCase()} · ${cert.date}',
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: AppTheme.mono(size: 8.5, color: accent),
                                ),
                                const SizedBox(height: 3),
                                Text(
                                  cert.title,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: AppTheme.display(size: 13.5, color: ink),
                                ),
                                const SizedBox(height: 2),
                                Text(
                                  cert.issuer,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: TextStyle(fontSize: 11, color: muted),
                                ),
                                if (cert.verifyUrl != null) ...[
                                  const SizedBox(height: 4),
                                  GestureDetector(
                                    onTap: () => LinkService.open(context, cert.verifyUrl!),
                                    child: Text(
                                      '↗ ${cert.verifyLabel ?? "Verify Online"}',
                                      style: AppTheme.mono(
                                        size: 9,
                                        color: AppColors.amber,
                                        weight: FontWeight.w700,
                                      ),
                                    ),
                                  ),
                                ],
                              ],
                            ),
                          ),
                          Icon(Icons.zoom_in_rounded, size: 18, color: muted),
                        ],
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
