import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// Design tokens for "Precision Obsidian & MedTech Teal"
/// plus Warm Architectural Stone light mode.
class AppColors {
  // Dark surface ("Precision Obsidian")
  static const Color darkCanvas = Color(0xFF0A0D12);
  static const Color darkCard = Color(0xFF121720);
  static const Color darkElevated = Color(0xFF1A2230);
  static const Color darkBorder = Color(0xFF232C3C);
  static const Color darkInk = Color(0xFFF3F5F7);
  static const Color darkMuted = Color(0xFF94A3B8);

  // Light surface ("Warm Architectural Stone")
  static const Color lightCanvas = Color(0xFFF4F4F2);
  static const Color lightCard = Color(0xFFFFFFFF);
  static const Color lightElevated = Color(0xFFECECE8);
  static const Color lightBorder = Color(0xFFE0E2E7);
  static const Color lightInk = Color(0xFF111317);
  static const Color lightMuted = Color(0xFF5A606A);

  // Shared precision accents
  static const Color tealBright = Color(0xFF2DD4BF);
  static const Color tealSolid = Color(0xFF0D9488);
  static const Color amber = Color(0xFFF59E0B);

  static Color canvas(bool isDark) => isDark ? darkCanvas : lightCanvas;
  static Color card(bool isDark) => isDark ? darkCard : lightCard;
  static Color elevated(bool isDark) => isDark ? darkElevated : lightElevated;
  static Color border(bool isDark) => isDark ? darkBorder : lightBorder;
  static Color ink(bool isDark) => isDark ? darkInk : lightInk;
  static Color muted(bool isDark) => isDark ? darkMuted : lightMuted;
  static Color accent(bool isDark) => isDark ? tealBright : tealSolid;
}

class AppTheme {
  static ThemeData build(Brightness brightness) {
    final isDark = brightness == Brightness.dark;
    final baseText = isDark
        ? ThemeData.dark(useMaterial3: true).textTheme
        : ThemeData.light(useMaterial3: true).textTheme;

    final displayTheme = GoogleFonts.spaceGroteskTextTheme(baseText).apply(
      bodyColor: AppColors.ink(isDark),
      displayColor: AppColors.ink(isDark),
    );

    return ThemeData(
      useMaterial3: true,
      brightness: brightness,
      scaffoldBackgroundColor: AppColors.canvas(isDark),
      colorScheme: ColorScheme(
        brightness: brightness,
        primary: AppColors.accent(isDark),
        onPrimary: isDark ? AppColors.darkCanvas : Colors.white,
        secondary: AppColors.amber,
        onSecondary: AppColors.darkCanvas,
        error: const Color(0xFFEF4444),
        onError: Colors.white,
        surface: AppColors.card(isDark),
        onSurface: AppColors.ink(isDark),
      ),
      textTheme: displayTheme,
      dividerColor: AppColors.border(isDark),
      splashFactory: InkRipple.splashFactory,
      snackBarTheme: SnackBarThemeData(
        behavior: SnackBarBehavior.floating,
        backgroundColor: AppColors.darkElevated,
        contentTextStyle: GoogleFonts.jetBrainsMono(
          fontSize: 12,
          color: AppColors.darkInk,
        ),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(14),
          side: BorderSide(color: AppColors.tealBright.withAlpha(110)),
        ),
      ),
    );
  }

  static TextStyle mono({
    double size = 11,
    Color? color,
    FontWeight weight = FontWeight.w500,
    double letterSpacing = 1.0,
    double height = 1.3,
  }) {
    return GoogleFonts.jetBrainsMono(
      fontSize: size,
      color: color,
      fontWeight: weight,
      letterSpacing: letterSpacing,
      height: height,
    );
  }

  static TextStyle display({
    double size = 28,
    Color? color,
    FontWeight weight = FontWeight.w700,
    double letterSpacing = -0.8,
    double height = 1.08,
  }) {
    return GoogleFonts.spaceGrotesk(
      fontSize: size,
      color: color,
      fontWeight: weight,
      letterSpacing: letterSpacing,
      height: height,
    );
  }
}
