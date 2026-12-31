import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:qr_flutter/qr_flutter.dart';
import '../data/portfolio_data.dart';
import '../services/link_service.dart';
import '../theme/app_theme.dart';
import 'magnetic_control.dart';
import 'portrait_ring.dart';

/// Interactive 3D tiltable Digital Engineer ID Card with metallic holographic sheen
/// and 180° flip-to-QR animation toggling Telegram (@FA16AD) or LinkedIn.
class DigitalIdCard extends StatefulWidget {
  const DigitalIdCard({
    super.key,
    required this.isDark,
    this.tiltX = 0,
    this.tiltY = 0,
  });

  final bool isDark;
  final double tiltX;
  final double tiltY;

  @override
  State<DigitalIdCard> createState() => _DigitalIdCardState();
}

class _DigitalIdCardState extends State<DigitalIdCard>
    with SingleTickerProviderStateMixin {
  late final AnimationController _flip = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 520),
  );

  bool _showQr = false;
  bool _qrTelegram = true;
  Offset _dragTilt = Offset.zero;

  void _toggleFlip() {
    HapticFeedback.mediumImpact();
    setState(() => _showQr = !_showQr);
    if (_showQr) {
      _flip.forward();
    } else {
      _flip.reverse();
    }
  }

  @override
  void dispose() {
    _flip.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final rx = (widget.tiltY * 0.14 + _dragTilt.dy).clamp(-0.26, 0.26);
    final ry = (-widget.tiltX * 0.16 + _dragTilt.dx).clamp(-0.26, 0.26);

    return GestureDetector(
      onTap: _toggleFlip,
      onPanUpdate: (d) {
        setState(() {
          _dragTilt = Offset(
            (_dragTilt.dx - d.delta.dx * 0.004).clamp(-0.24, 0.24),
            (_dragTilt.dy + d.delta.dy * 0.004).clamp(-0.24, 0.24),
          );
        });
      },
      onPanEnd: (_) => setState(() => _dragTilt = Offset.zero),
      child: AnimatedBuilder(
        animation: _flip,
        builder: (context, _) {
          final flipAngle = Curves.easeInOutCubic.transform(_flip.value) * math.pi;
          final isBack = flipAngle > math.pi / 2;

          return Transform(
            alignment: Alignment.center,
            transform: Matrix4.identity()
              ..setEntry(3, 2, 0.0012)
              ..rotateX(rx)
              ..rotateY(ry + flipAngle),
            child: isBack
                ? Transform(
                    alignment: Alignment.center,
                    transform: Matrix4.identity()..rotateY(math.pi),
                    child: _CardBack(
                      qrTelegram: _qrTelegram,
                      onToggleTarget: () {
                        HapticFeedback.selectionClick();
                        setState(() => _qrTelegram = !_qrTelegram);
                      },
                    ),
                  )
                : _CardFront(sheenX: ry * 2.4, sheenY: rx * 2.4),
          );
        },
      ),
    );
  }
}

class _CardFront extends StatelessWidget {
  const _CardFront({required this.sheenX, required this.sheenY});
  final double sheenX;
  final double sheenY;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 230,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFF151C28), Color(0xFF0D1118), Color(0xFF111D25)],
        ),
        border: Border.all(color: AppColors.tealBright.withAlpha(110), width: 1.2),
        boxShadow: [
          BoxShadow(
            color: AppColors.tealBright.withAlpha(32),
            blurRadius: 28,
            offset: const Offset(0, 12),
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        children: [
          // Holographic metallic sheen following tilt
          Positioned.fill(
            child: DecoratedBox(
              decoration: BoxDecoration(
                gradient: RadialGradient(
                  center: Alignment(sheenX.clamp(-1.0, 1.0), sheenY.clamp(-1.0, 1.0)),
                  radius: 1.15,
                  colors: [
                    AppColors.tealBright.withAlpha(42),
                    AppColors.amber.withAlpha(14),
                    Colors.transparent,
                  ],
                ),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'DIGITAL ENGINEER ID',
                      style: AppTheme.mono(
                        size: 9.5,
                        color: AppColors.tealBright,
                        letterSpacing: 1.5,
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                      decoration: BoxDecoration(
                        color: AppColors.amber.withAlpha(28),
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(color: AppColors.amber.withAlpha(90)),
                      ),
                      child: Text(
                        'SiT · ADDIS',
                        style: AppTheme.mono(size: 9, color: AppColors.amber),
                      ),
                    ),
                  ],
                ),
                const Spacer(),
                Row(
                  children: [
                    const PortraitRing(size: 76, isDark: true),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            PortfolioProfile.name,
                            style: AppTheme.display(
                              size: 18.5,
                              color: AppColors.darkInk,
                              letterSpacing: -0.4,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            'Lab Supervisor @ SiT\nElectromechanical & MedTech',
                            style: AppTheme.mono(
                              size: 10,
                              color: AppColors.darkMuted,
                              letterSpacing: 0.4,
                              height: 1.4,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const Spacer(),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      'TG ${PortfolioProfile.telegramHandle} · 9.0192° N',
                      style: AppTheme.mono(
                        size: 9.5,
                        color: AppColors.darkInk.withAlpha(190),
                        letterSpacing: 0.8,
                      ),
                    ),
                    Row(
                      children: [
                        const Icon(Icons.qr_code_2_rounded,
                            size: 16, color: AppColors.tealBright),
                        const SizedBox(width: 4),
                        Text(
                          'TAP TO FLIP',
                          style: AppTheme.mono(
                            size: 8.5,
                            color: AppColors.tealBright,
                            letterSpacing: 1.1,
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _CardBack extends StatelessWidget {
  const _CardBack({
    required this.qrTelegram,
    required this.onToggleTarget,
  });

  final bool qrTelegram;
  final VoidCallback onToggleTarget;

  @override
  Widget build(BuildContext context) {
    final targetUrl =
        qrTelegram ? PortfolioProfile.telegramUrl : PortfolioProfile.linkedinUrl;
    final label = qrTelegram
        ? 'TELEGRAM · ${PortfolioProfile.telegramHandle}'
        : 'LINKEDIN · FASIL TARIKU';

    return Container(
      height: 230,
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        color: const Color(0xFF121720),
        border: Border.all(color: AppColors.tealBright.withAlpha(140), width: 1.2),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
            ),
            child: QrImageView(
              data: targetUrl,
              version: QrVersions.auto,
              size: 132,
              backgroundColor: Colors.white,
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  label,
                  style: AppTheme.mono(
                    size: 9.5,
                    color: AppColors.tealBright,
                    letterSpacing: 1.0,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Scan to connect instantly in person.',
                  style: TextStyle(
                    fontSize: 12.5,
                    color: AppColors.darkInk.withAlpha(220),
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: [
                    MagneticControl(
                      strength: 0.24,
                      maxOffset: 7,
                      child: ActionChip(
                        backgroundColor: AppColors.darkElevated,
                        side: BorderSide(color: AppColors.tealBright.withAlpha(120)),
                        label: Text(
                          qrTelegram ? 'Show LinkedIn' : 'Show Telegram',
                          style: AppTheme.mono(
                            size: 9,
                            color: AppColors.darkInk,
                            letterSpacing: 0.4,
                          ),
                        ),
                        onPressed: onToggleTarget,
                      ),
                    ),
                    MagneticControl(
                      strength: 0.24,
                      maxOffset: 7,
                      child: ActionChip(
                        backgroundColor: AppColors.tealSolid,
                        side: BorderSide.none,
                        label: Text(
                          'Open Link',
                          style: AppTheme.mono(
                            size: 9,
                            color: Colors.white,
                            letterSpacing: 0.4,
                          ),
                        ),
                        onPressed: () => LinkService.open(context, targetUrl),
                      ),
                    ),
                    MagneticControl(
                      strength: 0.24,
                      maxOffset: 7,
                      child: ActionChip(
                        backgroundColor: AppColors.darkElevated,
                        side: BorderSide(color: AppColors.amber.withAlpha(110)),
                        label: Text(
                          'Copy vCard',
                          style: AppTheme.mono(
                            size: 9,
                            color: AppColors.amber,
                            letterSpacing: 0.4,
                          ),
                        ),
                        onPressed: () async {
                          final vcf = [
                            'BEGIN:VCARD',
                            'VERSION:3.0',
                            'FN:${PortfolioProfile.name}',
                            'ORG:SiT - Addis Ababa',
                            'TITLE:Lab Supervisor | Electromechanical Engineer',
                            'TEL;TYPE=CELL:+251941683269',
                            'EMAIL:fata41389@gmail.com',
                            'URL:${PortfolioProfile.linkedinUrl}',
                            'NOTE:Telegram ${PortfolioProfile.telegramHandle}',
                            'END:VCARD',
                          ].join('\r\n');
                          await Clipboard.setData(ClipboardData(text: vcf));
                          if (context.mounted) {
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(content: Text('vCard copied to clipboard')),
                            );
                          }
                        },
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Convenience modal launcher triggered from the Explore top bar.
Future<void> showDigitalIdModal(
  BuildContext context, {
  required bool isDark,
  required double tiltX,
  required double tiltY,
}) {
  return showModalBottomSheet<void>(
    context: context,
    backgroundColor: Colors.transparent,
    isScrollControlled: true,
    builder: (ctx) => Padding(
      padding: const EdgeInsets.fromLTRB(16, 0, 16, 28),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 42,
            height: 4,
            margin: const EdgeInsets.only(bottom: 14),
            decoration: BoxDecoration(
              color: Colors.white.withAlpha(80),
              borderRadius: BorderRadius.circular(4),
            ),
          ),
          DigitalIdCard(isDark: isDark, tiltX: tiltX, tiltY: tiltY),
          const SizedBox(height: 12),
          Text(
            'Drag to tilt · Tap card to flip QR',
            style: AppTheme.mono(size: 10, color: AppColors.darkMuted),
          ),
        ],
      ),
    ),
  );
}
