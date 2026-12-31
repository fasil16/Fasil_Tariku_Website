import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../theme/app_theme.dart';
import 'magnetic_control.dart';

const String _demoBanner =
    'CONCEPTUAL SYSTEM DEMONSTRATION — ILLUSTRATING ARCHITECTURE, NOT LIVE TELEMETRY';

/// 1. Interactive CleanSlice CAD/CAM Slicer Grid (10x7, obstacles, interrupt/resume).
class CleanSliceSandboxCard extends StatefulWidget {
  const CleanSliceSandboxCard({super.key});

  @override
  State<CleanSliceSandboxCard> createState() => _CleanSliceSandboxCardState();
}

class _CleanSliceSandboxCardState extends State<CleanSliceSandboxCard> {
  static const _cols = 10;
  static const _rows = 7;

  bool _perimeter = false;
  final Set<String> _obstacles = {'2-4', '2-5', '3-4', '4-7'};
  int _stepIdx = -1;
  int? _bookmarkIdx;
  bool _running = false;
  Timer? _timer;

  List<int> _buildPath() {
    final path = <int>[];
    bool free(int r, int c) => !_obstacles.contains('$r-$c');
    if (!_perimeter) {
      for (var r = 0; r < _rows; r++) {
        if (r.isEven) {
          for (var c = 0; c < _cols; c++) {
            if (free(r, c)) path.add(r * _cols + c);
          }
        } else {
          for (var c = _cols - 1; c >= 0; c--) {
            if (free(r, c)) path.add(r * _cols + c);
          }
        }
      }
      return path;
    }
    final seen = <int>{};
    void push(int r, int c) {
      final idx = r * _cols + c;
      if (free(r, c) && seen.add(idx)) path.add(idx);
    }

    for (var c = 0; c < _cols; c++) {
      push(0, c);
    }
    for (var r = 1; r < _rows; r++) {
      push(r, _cols - 1);
    }
    for (var c = _cols - 2; c >= 0; c--) {
      push(_rows - 1, c);
    }
    for (var r = _rows - 2; r >= 1; r--) {
      push(r, 0);
    }
    for (var r = 1; r < _rows - 1; r++) {
      if (r.isOdd) {
        for (var c = 1; c < _cols - 1; c++) {
          push(r, c);
        }
      } else {
        for (var c = _cols - 2; c >= 1; c--) {
          push(r, c);
        }
      }
    }
    return path;
  }

  void _run() {
    final path = _buildPath();
    if (path.isEmpty) return;
    HapticFeedback.lightImpact();
    _timer?.cancel();
    setState(() {
      _bookmarkIdx = null;
      _stepIdx = 0;
      _running = true;
    });
    _startTicker(path);
  }

  void _startTicker(List<int> path) {
    _timer = Timer.periodic(const Duration(milliseconds: 95), (t) {
      if (!mounted) {
        t.cancel();
        return;
      }
      setState(() {
        if (_stepIdx + 1 >= path.length) {
          _running = false;
          t.cancel();
        } else {
          _stepIdx++;
        }
      });
    });
  }

  void _interrupt() {
    _timer?.cancel();
    HapticFeedback.selectionClick();
    setState(() {
      _running = false;
      _bookmarkIdx = _stepIdx < 0 ? 0 : _stepIdx;
    });
  }

  void _resume() {
    if (_bookmarkIdx == null) return;
    final path = _buildPath();
    HapticFeedback.lightImpact();
    setState(() {
      _stepIdx = _bookmarkIdx!;
      _bookmarkIdx = null;
      _running = true;
    });
    _startTicker(path);
  }

  void _reset() {
    _timer?.cancel();
    HapticFeedback.selectionClick();
    setState(() {
      _running = false;
      _stepIdx = -1;
      _bookmarkIdx = null;
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final path = _buildPath();
    final visited = _stepIdx >= 0 ? path.take(_stepIdx + 1).toSet() : <int>{};
    final current = (_stepIdx >= 0 && _stepIdx < path.length) ? path[_stepIdx] : null;
    final bookmark =
        (_bookmarkIdx != null && _bookmarkIdx! < path.length) ? path[_bookmarkIdx!] : null;

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: const Color(0xFF0E1116),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFF232A35)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(_demoBanner,
              style: AppTheme.mono(size: 8.5, color: AppColors.amber, weight: FontWeight.w700)),
          const SizedBox(height: 10),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              ChoiceChip(
                selected: !_perimeter,
                label: Text('Boustrophedon', style: AppTheme.mono(size: 9)),
                onSelected: (_) {
                  setState(() => _perimeter = false);
                  _reset();
                },
              ),
              ChoiceChip(
                selected: _perimeter,
                label: Text('Perimeter + Infill', style: AppTheme.mono(size: 9)),
                onSelected: (_) {
                  setState(() => _perimeter = true);
                  _reset();
                },
              ),
            ],
          ),
          const SizedBox(height: 10),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: _rows * _cols,
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: _cols,
              mainAxisSpacing: 4,
              crossAxisSpacing: 4,
            ),
            itemBuilder: (_, idx) {
              final r = idx ~/ _cols;
              final c = idx % _cols;
              final obs = _obstacles.contains('$r-$c');
              final isCur = current == idx;
              final isBm = bookmark == idx;
              final isVis = visited.contains(idx);
              Color bg = const Color(0xFF151A22);
              Color brd = const Color(0xFF232A35);
              if (obs) {
                bg = Colors.white24;
                brd = Colors.white38;
              } else if (isCur) {
                bg = AppColors.tealBright;
                brd = AppColors.tealBright;
              } else if (isBm) {
                bg = AppColors.amber;
                brd = AppColors.amber;
              } else if (isVis) {
                bg = AppColors.tealBright.withAlpha(65);
                brd = AppColors.tealBright.withAlpha(110);
              }
              return GestureDetector(
                onTap: () {
                  if (_running) return;
                  HapticFeedback.selectionClick();
                  setState(() {
                    final key = '$r-$c';
                    if (_obstacles.contains(key)) {
                      _obstacles.remove(key);
                    } else {
                      _obstacles.add(key);
                    }
                    _stepIdx = -1;
                    _bookmarkIdx = null;
                  });
                },
                child: Container(
                  decoration: BoxDecoration(
                    color: bg,
                    borderRadius: BorderRadius.circular(5),
                    border: Border.all(color: brd),
                  ),
                ),
              );
            },
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              if (!_running && _bookmarkIdx == null)
                MagneticControl(
                  strength: 0.24,
                  maxOffset: 7,
                  child: ElevatedButton.icon(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.tealBright,
                      foregroundColor: const Color(0xFF0E1116),
                    ),
                    onPressed: _run,
                    icon: const Icon(Icons.play_arrow_rounded, size: 16),
                    label: Text('Generate & Run', style: AppTheme.mono(size: 9.5)),
                  ),
                ),
              if (_running)
                MagneticControl(
                  strength: 0.24,
                  maxOffset: 7,
                  child: ElevatedButton.icon(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.amber,
                      foregroundColor: const Color(0xFF0E1116),
                    ),
                    onPressed: _interrupt,
                    icon: const Icon(Icons.pause_rounded, size: 16),
                    label: Text('Interrupt', style: AppTheme.mono(size: 9.5)),
                  ),
                ),
              if (!_running && _bookmarkIdx != null)
                MagneticControl(
                  strength: 0.24,
                  maxOffset: 7,
                  child: ElevatedButton.icon(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.amber,
                      foregroundColor: const Color(0xFF0E1116),
                    ),
                    onPressed: _resume,
                    icon: const Icon(Icons.play_arrow_rounded, size: 16),
                    label: Text('Resume (#${_bookmarkIdx! + 1})',
                        style: AppTheme.mono(size: 9.5)),
                  ),
                ),
              MagneticControl(
                strength: 0.24,
                maxOffset: 7,
                child: OutlinedButton(
                  onPressed: _reset,
                  child: Text('Reset', style: AppTheme.mono(size: 9.5, color: Colors.white70)),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            'Tap cells to toggle obstacles · Waypoints: ${_stepIdx < 0 ? 0 : _stepIdx + 1}/${path.length}',
            style: AppTheme.mono(size: 8.5, color: AppColors.darkMuted),
          ),
        ],
      ),
    );
  }
}

/// 2. Interactive Colour-Mixing RGB → CMYK Conceptual Visualizer (TCS3200 Experimental).
class ColourMixingSandboxCard extends StatefulWidget {
  const ColourMixingSandboxCard({super.key});

  @override
  State<ColourMixingSandboxCard> createState() => _ColourMixingSandboxCardState();
}

class _ColourMixingSandboxCardState extends State<ColourMixingSandboxCard> {
  double _r = 13;
  double _g = 148;
  double _b = 136;

  @override
  Widget build(BuildContext context) {
    final rf = _r / 255;
    final gf = _g / 255;
    final bf = _b / 255;
    final k = 1 - math.max(rf, math.max(gf, bf));
    final c = k == 1 ? 0 : ((1 - rf - k) / (1 - k) * 100).round();
    final m = k == 1 ? 0 : ((1 - gf - k) / (1 - k) * 100).round();
    final y = k == 1 ? 0 : ((1 - bf - k) / (1 - k) * 100).round();
    final kp = (k * 100).round();
    final color = Color.fromARGB(255, _r.round(), _g.round(), _b.round());

    Widget bar(String label, int pct, Color col) => Padding(
          padding: const EdgeInsets.only(bottom: 7),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(label, style: AppTheme.mono(size: 9.5, color: Colors.white)),
                  Text('$pct%', style: AppTheme.mono(size: 9.5, color: AppColors.darkMuted)),
                ],
              ),
              const SizedBox(height: 3),
              ClipRRect(
                borderRadius: BorderRadius.circular(6),
                child: LinearProgressIndicator(
                  value: pct / 100,
                  minHeight: 7,
                  backgroundColor: const Color(0xFF151A22),
                  valueColor: AlwaysStoppedAnimation(col),
                ),
              ),
            ],
          ),
        );

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: const Color(0xFF0E1116),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFF232A35)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(_demoBanner,
              style: AppTheme.mono(size: 8.5, color: AppColors.amber, weight: FontWeight.w700)),
          const SizedBox(height: 12),
          Row(
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  color: color,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: Colors.white24),
                ),
              ),
              const SizedBox(width: 12),
              Text(
                'RGB(${_r.round()}, ${_g.round()}, ${_b.round()})',
                style: AppTheme.mono(size: 11, color: AppColors.tealBright),
              ),
            ],
          ),
          Slider(
            value: _r,
            max: 255,
            activeColor: Colors.redAccent,
            onChanged: (v) => setState(() => _r = v),
          ),
          Slider(
            value: _g,
            max: 255,
            activeColor: Colors.greenAccent,
            onChanged: (v) => setState(() => _g = v),
          ),
          Slider(
            value: _b,
            max: 255,
            activeColor: Colors.lightBlueAccent,
            onChanged: (v) => setState(() => _b = v),
          ),
          bar('C · Cyan Reservoir', c, const Color(0xFF06B6D4)),
          bar('M · Magenta Reservoir', m, const Color(0xFFEC4899)),
          bar('Y · Yellow Reservoir', y, const Color(0xFFEAB308)),
          bar('K · Key (Black)', kp, const Color(0xFF64748B)),
          const SizedBox(height: 6),
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: AppColors.amber.withAlpha(24),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: AppColors.amber.withAlpha(110)),
            ),
            child: Text(
              'EXPERIMENTAL: TCS3200 Colour Measurement subsystem pending further calibration.',
              style: AppTheme.mono(size: 9, color: AppColors.amber),
            ),
          ),
        ],
      ),
    );
  }
}

/// 3. Interactive OVSI Operating Envelope Explorer (verified specs only).
class OvsiEnvelopeSandboxCard extends StatefulWidget {
  const OvsiEnvelopeSandboxCard({super.key});

  @override
  State<OvsiEnvelopeSandboxCard> createState() => _OvsiEnvelopeSandboxCardState();
}

class _OvsiEnvelopeSandboxCardState extends State<OvsiEnvelopeSandboxCard> {
  double _temp = 28;
  double _rh = 65;
  double _volt = 220;

  @override
  Widget build(BuildContext context) {
    final tempOk = _temp <= 40;
    final rhOk = _rh <= 95;
    final voltOk = _volt >= 110 && _volt <= 260;
    final allOk = tempOk && rhOk && voltOk;

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: const Color(0xFF0E1116),
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFF232A35)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(_demoBanner,
              style: AppTheme.mono(size: 8.5, color: AppColors.amber, weight: FontWeight.w700)),
          const SizedBox(height: 10),
          Text(
            'Temp: ${_temp.round()}°C (rated up to 40°C)',
            style: AppTheme.mono(
              size: 9.5,
              color: tempOk ? AppColors.tealBright : AppColors.amber,
            ),
          ),
          Slider(
            value: _temp,
            min: 15,
            max: 48,
            activeColor: AppColors.tealBright,
            onChanged: (v) => setState(() => _temp = v),
          ),
          Text(
            'Humidity: ${_rh.round()}% RH (rated up to 95% RH)',
            style: AppTheme.mono(
              size: 9.5,
              color: rhOk ? AppColors.tealBright : AppColors.amber,
            ),
          ),
          Slider(
            value: _rh,
            min: 20,
            max: 100,
            activeColor: AppColors.tealBright,
            onChanged: (v) => setState(() => _rh = v),
          ),
          Text(
            'Supply: ${_volt.round()}V (protected 110–260V)',
            style: AppTheme.mono(
              size: 9.5,
              color: voltOk ? AppColors.tealBright : AppColors.amber,
            ),
          ),
          Slider(
            value: _volt,
            min: 90,
            max: 280,
            activeColor: AppColors.tealBright,
            onChanged: (v) => setState(() => _volt = v),
          ),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
            decoration: BoxDecoration(
              color: (allOk ? AppColors.tealBright : AppColors.amber).withAlpha(24),
              borderRadius: BorderRadius.circular(10),
              border: Border.all(
                color: (allOk ? AppColors.tealBright : AppColors.amber).withAlpha(110),
              ),
            ),
            child: Text(
              allOk
                  ? '✓ Within verified OVSI design envelope (10 LPM · 90±3% O₂ · 20 PSI)'
                  : '⚠ Outside one or more verified operating bounds',
              style: AppTheme.mono(
                size: 9,
                color: allOk ? AppColors.tealBright : AppColors.amber,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
