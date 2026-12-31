import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'screens/connect_tab.dart';
import 'screens/cv_viewer_screen.dart';
import 'screens/explore_tab.dart';
import 'screens/intro_curtain.dart';
import 'screens/journey_tab.dart';
import 'screens/trajectory_tab.dart';
import 'services/studio_state.dart';
import 'services/tilt_provider.dart';
import 'theme/app_theme.dart';
import 'widgets/ambient_blueprint_canvas.dart';
import 'widgets/floating_dock.dart';
import 'widgets/scroll_telemetry_rail.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setEnabledSystemUIMode(SystemUiMode.edgeToEdge);
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      systemNavigationBarColor: Colors.transparent,
    ),
  );
  runApp(const FasilPortfolioApp());
}

class FasilPortfolioApp extends StatefulWidget {
  const FasilPortfolioApp({super.key});

  @override
  State<FasilPortfolioApp> createState() => _FasilPortfolioAppState();
}

class _FasilPortfolioAppState extends State<FasilPortfolioApp> {
  bool _isDark = true;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Fasil Tariku',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.build(Brightness.light),
      darkTheme: AppTheme.build(Brightness.dark),
      themeMode: _isDark ? ThemeMode.dark : ThemeMode.light,
      home: PortfolioShell(
        isDark: _isDark,
        onToggleTheme: () => setState(() => _isDark = !_isDark),
      ),
    );
  }
}

class PortfolioShell extends StatefulWidget {
  const PortfolioShell({
    super.key,
    required this.isDark,
    required this.onToggleTheme,
  });

  final bool isDark;
  final VoidCallback onToggleTheme;

  @override
  State<PortfolioShell> createState() => _PortfolioShellState();
}

class _PortfolioShellState extends State<PortfolioShell> {
  int _tabIndex = 0;
  bool _showIntro = true;
  double _scrollOffset = 0;
  int _lastMilestone = 0;

  final TiltController _tilt = TiltController();
  final StudioState _studio = StudioState();
  late final List<ScrollController> _scrollControllers = List.generate(
    4,
    (i) => ScrollController()..addListener(() => _onScroll(i)),
  );

  void _onScroll(int tab) {
    if (tab != _tabIndex) return;
    final ctrl = _scrollControllers[tab];
    if (!ctrl.hasClients) return;
    final off = ctrl.offset;
    final milestone = (off / 420).floor();
    if (milestone != _lastMilestone && milestone > 0) {
      _lastMilestone = milestone;
      HapticFeedback.selectionClick();
    }
    setState(() => _scrollOffset = off);
  }

  void _openCv() {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => CvViewerScreen(isDark: widget.isDark),
      ),
    );
  }

  @override
  void initState() {
    super.initState();
    _tilt.start();
    _studio.loadPreferences();
  }

  @override
  void dispose() {
    _tilt.dispose();
    _studio.dispose();
    for (final c in _scrollControllers) {
      c.dispose();
    }
    super.dispose();
  }

  String _lensLabel(AudienceLens lens) {
    switch (lens) {
      case AudienceLens.medtech:
        return 'MEDTECH & GLOBAL HEALTH';
      case AudienceLens.robotics:
        return 'ROBOTICS & EMBEDDED';
      case AudienceLens.venture:
        return 'VENTURE & INCUBATION';
      case AudienceLens.all:
        return '';
    }
  }

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDark;
    return Scaffold(
      backgroundColor: AppColors.canvas(isDark),
      body: ListenableBuilder(
        listenable: _studio,
        builder: (context, _) => Stack(
          children: [
            // Ambient parallax CAD blueprint background
            ListenableBuilder(
              listenable: _tilt,
              builder: (context, _) => AnimatedBlueprintCanvas(
                isDark: isDark,
                tiltX: _tilt.x,
                tiltY: _tilt.y,
                scrollOffset: _scrollOffset,
              ),
            ),

            // Extra 1px CAD drafting grid overlay when Blueprint Mode is ON
            if (_studio.blueprintMode)
              IgnorePointer(
                child: CustomPaint(
                  size: Size.infinite,
                  painter: _CadOverlayPainter(),
                ),
              ),

            // Main tabbed content
            SafeArea(
              bottom: false,
              child: ListenableBuilder(
                listenable: _tilt,
                builder: (context, _) => IndexedStack(
                  index: _tabIndex,
                  children: [
                    ExploreTab(
                      isDark: isDark,
                      studio: _studio,
                      onToggleTheme: widget.onToggleTheme,
                      onExploreTrajectory: () => setState(() => _tabIndex = 1),
                      onJumpJourney: () => setState(() => _tabIndex = 2),
                      onOpenCv: _openCv,
                      tiltX: _tilt.x,
                      tiltY: _tilt.y,
                      scrollController: _scrollControllers[0],
                    ),
                    TrajectoryTab(
                      isDark: isDark,
                      studio: _studio,
                      scrollController: _scrollControllers[1],
                    ),
                    JourneyTab(
                      isDark: isDark,
                      studio: _studio,
                      scrollController: _scrollControllers[2],
                    ),
                    ConnectTab(
                      isDark: isDark,
                      tiltX: _tilt.x,
                      tiltY: _tilt.y,
                      scrollController: _scrollControllers[3],
                    ),
                  ],
                ),
              ),
            ),

            // Scroll-linked precision gear & ruler telemetry edge
            ScrollTelemetryRail(scrollOffset: _scrollOffset, isDark: isDark),

            // CAD Blueprint telemetry pill when ON
            if (_studio.blueprintMode)
              Positioned(
                left: 14,
                bottom: 92,
                child: GestureDetector(
                  onTap: _studio.toggleBlueprintMode,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
                    decoration: BoxDecoration(
                      color: const Color(0xEE0A0D12),
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: AppColors.tealBright.withAlpha(140)),
                    ),
                    child: Text(
                      'CAD X-RAY · Y ${_scrollOffset.round()}px · TAP OFF',
                      style: AppTheme.mono(
                        size: 8.5,
                        color: AppColors.tealBright,
                        letterSpacing: 0.9,
                      ),
                    ),
                  ),
                ),
              ),

            // Active Audience Lens dismissible strip
            if (_studio.audienceLens != AudienceLens.all)
              Positioned(
                left: 14,
                right: 14,
                bottom: _studio.blueprintMode ? 128 : 92,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
                  decoration: BoxDecoration(
                    color: const Color(0xF20E1116),
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: AppColors.amber.withAlpha(120)),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.explore_outlined, size: 15, color: AppColors.amber),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          'LENS: ${_lensLabel(_studio.audienceLens)}',
                          overflow: TextOverflow.ellipsis,
                          style: AppTheme.mono(
                            size: 9.5,
                            color: AppColors.amber,
                            weight: FontWeight.w700,
                          ),
                        ),
                      ),
                      GestureDetector(
                        onTap: () => _studio.setAudienceLens(AudienceLens.all),
                        child: Text(
                          'RESET',
                          style: AppTheme.mono(size: 9.5, color: Colors.white),
                        ),
                      ),
                    ],
                  ),
                ),
              ),

            // Floating glassmorphic bottom dock
            Positioned(
              left: 0,
              right: 0,
              bottom: 0,
              child: FloatingDock(
                currentIndex: _tabIndex,
                isDark: isDark,
                onSelect: (i) {
                  _studio.playDetent();
                  setState(() {
                    _tabIndex = i;
                    _scrollOffset = _scrollControllers[i].hasClients
                        ? _scrollControllers[i].offset
                        : 0;
                  });
                },
              ),
            ),

            // Kinetic Intro Curtain (< 1.2s, skippable)
            if (_showIntro)
              IntroCurtain(
                onComplete: () {
                  if (mounted) setState(() => _showIntro = false);
                },
              ),
          ],
        ),
      ),
    );
  }
}

class _CadOverlayPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final p = Paint()
      ..color = AppColors.tealBright.withAlpha(24)
      ..strokeWidth = 0.8;
    const step = 48.0;
    for (double x = 0; x < size.width; x += step) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), p);
    }
    for (double y = 0; y < size.height; y += step) {
      canvas.drawLine(Offset(0, y), Offset(size.width, y), p);
    }
  }

  @override
  bool shouldRepaint(covariant _CadOverlayPainter oldDelegate) => false;
}
