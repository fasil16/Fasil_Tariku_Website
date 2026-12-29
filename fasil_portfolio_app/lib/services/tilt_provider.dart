import 'dart:async';
import 'package:flutter/foundation.dart';
import 'package:sensors_plus/sensors_plus.dart';

/// Smoothly filtered 2.5D tilt signal from device gyroscope/accelerometer.
/// Fails silently with zero offset on emulators or devices without motion sensors.
class TiltController extends ChangeNotifier {
  double _x = 0; // -1..1
  double _y = 0; // -1..1
  StreamSubscription<AccelerometerEvent>? _sub;

  double get x => _x;
  double get y => _y;

  void start() {
    if (kIsWeb) return;
    try {
      _sub = accelerometerEventStream(
        samplingPeriod: SensorInterval.uiInterval,
      ).listen(
        (event) {
          final nx = (event.x / 9.8).clamp(-1.0, 1.0);
          final ny = ((event.y - 4.5) / 9.8).clamp(-1.0, 1.0);
          _x = _x + (nx - _x) * 0.14;
          _y = _y + (ny - _y) * 0.14;
          notifyListeners();
        },
        onError: (_) {
          // Graceful fallback when sensors are unavailable
        },
      );
    } catch (_) {
      // Emulator / unsupported platform fallback
    }
  }

  @override
  void dispose() {
    _sub?.cancel();
    super.dispose();
  }
}
