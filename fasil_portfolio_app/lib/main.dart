import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'screens/connect_tab.dart';
import 'screens/explore_tab.dart';
import 'screens/intro_curtain.dart';
import 'screens/journey_tab.dart';
import 'screens/trajectory_tab.dart';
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

  @override
  void initState() {
    super.initState();
    _tilt.start();
  }

  @override
  void dispose() {
    _tilt.dispose();
    for (final c in _scrollControllers) {
      c.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isDark = widget.isDark;
    return Scaffold(
      backgroundColor: AppColors.canvas(isDark),
      body: Stack(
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
                    onToggleTheme: widget.onToggleTheme,
                    onExploreTrajectory: () => setState(() => _tabIndex = 1),
                    tiltX: _tilt.x,
                    tiltY: _tilt.y,
                    scrollController: _scrollControllers[0],
                  ),
                  TrajectoryTab(
                    isDark: isDark,
                    scrollController: _scrollControllers[1],
                  ),
                  JourneyTab(
                    isDark: isDark,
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

          // Floating glassmorphic bottom dock
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: FloatingDock(
              currentIndex: _tabIndex,
              isDark: isDark,
              onSelect: (i) {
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
    );
  }
}
