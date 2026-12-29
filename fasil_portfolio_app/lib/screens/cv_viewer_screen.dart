import 'package:flutter/material.dart';
import 'package:printing/printing.dart';
import '../services/cv_service.dart';
import '../theme/app_theme.dart';

/// Built-in offline CV PDF viewer with instant Android Share / Save-to-PDF.
/// Never shows missing-file developer notices.
class CvViewerScreen extends StatelessWidget {
  const CvViewerScreen({super.key, required this.isDark});

  final bool isDark;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.canvas(isDark),
      appBar: AppBar(
        backgroundColor: AppColors.canvas(isDark),
        surfaceTintColor: Colors.transparent,
        title: Text(
          'CURRICULUM VITAE · PDF',
          style: AppTheme.mono(
            size: 11.5,
            color: AppColors.accent(isDark),
            letterSpacing: 1.4,
          ),
        ),
        actions: [
          IconButton(
            tooltip: 'Share or Save PDF',
            icon: Icon(Icons.share_rounded, color: AppColors.ink(isDark)),
            onPressed: CvService.shareOrPrint,
          ),
        ],
      ),
      body: PdfPreview(
        build: (_) => CvService.loadOrGeneratePdf(),
        pdfFileName: 'Fasil-Tariku-Wondafrash-CV.pdf',
        canChangePageFormat: false,
        canChangeOrientation: false,
        canDebug: false,
        allowPrinting: true,
        allowSharing: true,
        loadingWidget: Center(
          child: CircularProgressIndicator(color: AppColors.accent(isDark)),
        ),
      ),
    );
  }
}
