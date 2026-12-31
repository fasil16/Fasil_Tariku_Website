import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';

enum AudienceLens { all, medtech, robotics, venture }

/// Global interactive studio mode controller mirrored from the web portfolio:
///  • CAD Blueprint / X-Ray mode (`blueprintMode`) with hardware callout pins
///  • Editorial ↔ Swiss Index compact table mode (`swissIndex`)
///  • Executive Audience Lenses (`audienceLens`)
///  • Opt-in tactile click soundscape (`soundEnabled`, strictly OFF by default)
class StudioState extends ChangeNotifier {
  static const _soundKey = 'ftw_sound_v1';

  bool _blueprintMode = false;
  bool _swissIndex = false;
  bool _soundEnabled = false;
  AudienceLens _audienceLens = AudienceLens.all;

  bool get blueprintMode => _blueprintMode;
  bool get swissIndex => _swissIndex;
  bool get soundEnabled => _soundEnabled;
  AudienceLens get audienceLens => _audienceLens;

  Future<void> loadPreferences() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      _soundEnabled = prefs.getBool(_soundKey) ?? false;
      notifyListeners();
    } catch (_) {}
  }

  void toggleBlueprintMode() {
    _blueprintMode = !_blueprintMode;
    playDetent();
    notifyListeners();
  }

  void toggleSwissIndex() {
    _swissIndex = !_swissIndex;
    playDetent();
    notifyListeners();
  }

  void setAudienceLens(AudienceLens lens) {
    if (_audienceLens == lens) return;
    _audienceLens = lens;
    playDetent();
    notifyListeners();
  }

  Future<void> toggleSound() async {
    _soundEnabled = !_soundEnabled;
    if (_soundEnabled) {
      SystemSound.play(SystemSoundType.click);
      HapticFeedback.lightImpact();
    }
    notifyListeners();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(_soundKey, _soundEnabled);
    } catch (_) {}
  }

  void playDetent() {
    HapticFeedback.selectionClick();
    if (_soundEnabled) {
      SystemSound.play(SystemSoundType.click);
    }
  }
}
