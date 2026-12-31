import 'package:flutter/material.dart';

/// Reusable, infinitely repeatable magnetic pull wrapper for Flutter controls.
///
/// Uses a non-competing [Listener] (so vertical scrolling inside [ListView] is
/// never interrupted) paired with [MouseRegion] for tablet/desktop pointers,
/// pulling gently toward the touch/cursor and springing back elastically to
/// [Offset.zero] on every release or exit without drifting or locking up.
class MagneticControl extends StatefulWidget {
  const MagneticControl({
    super.key,
    required this.child,
    this.strength = 0.28,
    this.maxOffset = 10.0,
    this.pressScale = true,
  });

  final Widget child;
  final double strength;
  final double maxOffset;
  final bool pressScale;

  @override
  State<MagneticControl> createState() => _MagneticControlState();
}

class _MagneticControlState extends State<MagneticControl>
    with SingleTickerProviderStateMixin {
  late final AnimationController _ctrl = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 620),
  );
  late final Animation<double> _curve = CurvedAnimation(
    parent: _ctrl,
    curve: Curves.elasticOut,
  );

  Offset _offset = Offset.zero;
  Offset _fromOffset = Offset.zero;
  bool _springing = false;
  bool _pressed = false;

  @override
  void initState() {
    super.initState();
    _ctrl.addListener(_onTick);
  }

  void _onTick() {
    if (!_springing || !mounted) return;
    setState(() {
      _offset = Offset.lerp(_fromOffset, Offset.zero, _curve.value) ?? Offset.zero;
    });
  }

  @override
  void dispose() {
    _ctrl.removeListener(_onTick);
    _ctrl.dispose();
    super.dispose();
  }

  void _updateFromLocal(Offset localPos, BuildContext ctx) {
    final box = ctx.findRenderObject() as RenderBox?;
    if (box == null || !box.hasSize) return;
    final center = Offset(box.size.width / 2, box.size.height / 2);
    final raw = (localPos - center) * widget.strength;
    final clamped = Offset(
      raw.dx.clamp(-widget.maxOffset, widget.maxOffset),
      raw.dy.clamp(-widget.maxOffset, widget.maxOffset),
    );
    _springing = false;
    _ctrl.stop();
    if (mounted) {
      setState(() => _offset = clamped);
    }
  }

  void _springHome() {
    if (!mounted) return;
    setState(() {
      _pressed = false;
      _fromOffset = _offset;
      _springing = true;
    });
    _ctrl.forward(from: 0);
  }

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onHover: (e) => _updateFromLocal(e.localPosition, context),
      onExit: (_) => _springHome(),
      child: Listener(
        behavior: HitTestBehavior.translucent,
        onPointerDown: (e) {
          setState(() => _pressed = true);
          _updateFromLocal(e.localPosition, context);
        },
        onPointerMove: (e) {
          if (_pressed) _updateFromLocal(e.localPosition, context);
        },
        onPointerUp: (_) => _springHome(),
        onPointerCancel: (_) => _springHome(),
        child: Transform.translate(
          offset: _offset,
          child: AnimatedScale(
            scale: _pressed && widget.pressScale ? 0.96 : 1.0,
            duration: const Duration(milliseconds: 110),
            curve: Curves.easeOutCubic,
            child: widget.child,
          ),
        ),
      ),
    );
  }
}
