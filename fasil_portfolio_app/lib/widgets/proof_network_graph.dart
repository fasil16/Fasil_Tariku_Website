import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../data/portfolio_data.dart';
import '../theme/app_theme.dart';

class _Hub {
  const _Hub(this.short, this.label, this.angle, this.color, this.match);
  final String short;
  final String label;
  final double angle;
  final Color color;
  final bool Function(CertificateRecord c) match;
}

final List<_Hub> _hubs = [
  _Hub(
    'OVSI',
    'Cambridge / OVSI',
    -math.pi * 0.85,
    AppColors.tealBright,
    (c) => c.id == 'bit-ovsi-confirmation' || c.id == 'bitec-ovsi-delta-medtech',
  ),
  _Hub(
    'WHO',
    'WHO / OpenWHO',
    -math.pi * 0.45,
    const Color(0xFF0D9488),
    (c) => c.id == 'openwho-respiratory-2023',
  ),
  _Hub(
    'ToT',
    'UN · EU · GIZ',
    -math.pi * 0.08,
    AppColors.amber,
    (c) => c.category == 'UN / EU / GIZ ToT',
  ),
  _Hub(
    'Awards',
    'MoLS / Mastercard',
    math.pi * 0.28,
    AppColors.amber,
    (c) => c.category == 'Awards & Grants',
  ),
  _Hub(
    'BiT-BDU',
    'BDU · BiTec',
    math.pi * 0.65,
    AppColors.tealBright,
    (c) =>
        c.category == 'Mentorship & Conferences' ||
        c.id == 'bitec-cnc-laser-3d' ||
        c.id == 'bitec-covid-ppe' ||
        c.id == 'bitec-turbo-ventilator' ||
        c.id == 'icast-2021-digital-scale',
  ),
  _Hub(
    'TVET',
    'Federal TVET',
    math.pi * 0.96,
    AppColors.darkMuted,
    (c) => c.category == 'Vocational',
  ),
];

class _HitNode {
  const _HitNode(this.cert, this.center, this.radius);
  final CertificateRecord cert;
  final Offset center;
  final double radius;
}

/// Interactive "Verification Constellation" Proof Network graph linking FTW
/// to 6 institutional hubs and all 24 verified certificates.
class ProofNetworkGraph extends StatefulWidget {
  const ProofNetworkGraph({
    super.key,
    required this.onSelectCertificate,
  });

  final void Function(CertificateRecord cert) onSelectCertificate;

  @override
  State<ProofNetworkGraph> createState() => _ProofNetworkGraphState();
}

class _ProofNetworkGraphState extends State<ProofNetworkGraph>
    with SingleTickerProviderStateMixin {
  late final AnimationController _anim = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 12),
  )..repeat();

  List<_HitNode> _hits = const [];
  CertificateRecord? _selected;

  @override
  void dispose() {
    _anim.dispose();
    super.dispose();
  }

  List<List<CertificateRecord>> _bucketCerts() {
    final used = <String>{};
    final out = <List<CertificateRecord>>[];
    for (final h in _hubs) {
      final list = verifiedCertificates.where((c) => !used.contains(c.id) && h.match(c)).toList();
      for (final c in list) {
        used.add(c.id);
      }
      out.add(list);
    }
    final rest = verifiedCertificates.where((c) => !used.contains(c.id));
    out[4].addAll(rest);
    return out;
  }

  @override
  Widget build(BuildContext context) {
    final buckets = _bucketCerts();
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFF0E1116),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFF232A35)),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          SizedBox(
            height: 360,
            child: LayoutBuilder(
              builder: (context, constraints) {
                return GestureDetector(
                  onTapDown: (d) {
                    final pos = d.localPosition;
                    for (final h in _hits) {
                      if ((pos - h.center).distance <= h.radius) {
                        HapticFeedback.selectionClick();
                        setState(() => _selected = h.cert);
                        widget.onSelectCertificate(h.cert);
                        break;
                      }
                    }
                  },
                  child: AnimatedBuilder(
                    animation: _anim,
                    builder: (_, __) => CustomPaint(
                      size: Size(constraints.maxWidth, constraints.maxHeight),
                      painter: _ConstellationPainter(
                        t: _anim.value * math.pi * 2,
                        buckets: buckets,
                        selectedId: _selected?.id,
                        onHits: (hits) => _hits = hits,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            decoration: const BoxDecoration(
              color: Color(0xFF151A22),
              border: Border(top: BorderSide(color: Color(0xFF232A35))),
            ),
            child: Text(
              _selected != null
                  ? '${_selected!.title} (${_selected!.date})'
                  : '24 Certificates · 6 Hubs · Tap any outer node to open proof',
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: AppTheme.mono(
                size: 9.5,
                color: _selected != null ? AppColors.tealBright : AppColors.darkMuted,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ConstellationPainter extends CustomPainter {
  _ConstellationPainter({
    required this.t,
    required this.buckets,
    required this.selectedId,
    required this.onHits,
  });

  final double t;
  final List<List<CertificateRecord>> buckets;
  final String? selectedId;
  final void Function(List<_HitNode> hits) onHits;

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    final hubR = math.min(size.width, size.height) * 0.28;
    final leafR = math.min(size.width, size.height) * 0.145;

    final ringPaint = Paint()
      ..color = Colors.white.withAlpha(24)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1;
    canvas.drawCircle(center, hubR, ringPaint);
    canvas.drawCircle(center, hubR + leafR * 0.85, ringPaint);

    final hits = <_HitNode>[];

    for (var hi = 0; hi < _hubs.length; hi++) {
      final hub = _hubs[hi];
      final items = buckets[hi];
      final drift = math.sin(t + hi * 1.1) * 0.03;
      final hp = Offset(
        center.dx + math.cos(hub.angle + drift) * hubR,
        center.dy + math.sin(hub.angle + drift) * hubR,
      );

      canvas.drawLine(
        center,
        hp,
        Paint()
          ..color = hub.color.withAlpha(90)
          ..strokeWidth = 1.4,
      );

      final span = math.max(0.65, items.length * 0.34);
      for (var i = 0; i < items.length; i++) {
        final cert = items[i];
        final off = items.length == 1 ? 0.0 : (i / (items.length - 1) - 0.5) * span;
        final a = hub.angle + drift + off;
        final lr = leafR * (0.78 + (i.isOdd ? 0.26 : 0));
        final lp = Offset(hp.dx + math.cos(a) * lr, hp.dy + math.sin(a) * lr);
        final sel = cert.id == selectedId;
        final r = sel ? 8.5 : (cert.verifyUrl != null ? 7.0 : 5.5);

        canvas.drawLine(
          hp,
          lp,
          Paint()
            ..color = sel ? AppColors.tealBright : Colors.white.withAlpha(55)
            ..strokeWidth = sel ? 1.8 : 1.0,
        );
        canvas.drawCircle(
          lp,
          r,
          Paint()..color = sel ? AppColors.tealBright : hub.color,
        );
        canvas.drawCircle(
          lp,
          r,
          Paint()
            ..color = const Color(0xFF0E1116)
            ..style = PaintingStyle.stroke
            ..strokeWidth = 1.2,
        );
        hits.add(_HitNode(cert, lp, r + 9));
      }

      canvas.drawCircle(hp, 17, Paint()..color = const Color(0xFF151A22));
      canvas.drawCircle(
        hp,
        17,
        Paint()
          ..color = hub.color
          ..style = PaintingStyle.stroke
          ..strokeWidth = 1.6,
      );
      final tp = TextPainter(
        text: TextSpan(
          text: hub.short,
          style: const TextStyle(color: Colors.white, fontSize: 7.5, fontWeight: FontWeight.w700),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      tp.paint(canvas, hp - Offset(tp.width / 2, tp.height / 2));
    }

    // Center FTW node
    canvas.drawCircle(center, 24, Paint()..color = const Color(0xFF0D9488));
    canvas.drawCircle(
      center,
      24,
      Paint()
        ..color = AppColors.tealBright
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.2,
    );
    final ctp = TextPainter(
      text: const TextSpan(
        text: 'FTW',
        style: TextStyle(color: Color(0xFF0E1116), fontSize: 10.5, fontWeight: FontWeight.w800),
      ),
      textDirection: TextDirection.ltr,
    )..layout();
    ctp.paint(canvas, center - Offset(ctp.width / 2, ctp.height / 2));

    onHits(hits);
  }

  @override
  bool shouldRepaint(covariant _ConstellationPainter old) => true;
}
