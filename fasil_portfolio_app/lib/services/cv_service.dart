import 'package:flutter/services.dart';
import 'package:pdf/pdf.dart';
import 'package:pdf/widgets.dart' as pw;
import 'package:printing/printing.dart';
import '../data/portfolio_data.dart';

/// Zero-error offline CV viewer & PDF exporter.
/// Uses bundled `assets/cv/Fasil-Tariku-CV.pdf` when present;
/// otherwise generates a crisp publication-grade PDF on-device.
class CvService {
  static Future<Uint8List> loadOrGeneratePdf() async {
    try {
      final data = await rootBundle.load(PortfolioProfile.bundledCvAsset);
      if (data.lengthInBytes > 256) {
        return data.buffer.asUint8List();
      }
    } catch (_) {
      // No bundled PDF present yet — generate seamlessly on-device.
    }
    return _generatePdf();
  }

  static Future<void> shareOrPrint() async {
    final bytes = await loadOrGeneratePdf();
    await Printing.sharePdf(
      bytes: bytes,
      filename: 'Fasil-Tariku-Wondafrash-CV.pdf',
    );
  }

  static Future<Uint8List> _generatePdf() async {
    final doc = pw.Document(
      title: '${PortfolioProfile.name} — CV',
      author: PortfolioProfile.name,
    );

    final teal = PdfColor.fromHex('#0D9488');
    final ink = PdfColor.fromHex('#111317');
    final muted = PdfColor.fromHex('#5A606A');
    final border = PdfColor.fromHex('#E2E4E8');
    final tint = PdfColor.fromHex('#F4F4F2');

    pw.Widget sectionHeader(String title) => pw.Container(
          margin: const pw.EdgeInsets.only(top: 14, bottom: 6),
          padding: const pw.EdgeInsets.only(bottom: 3),
          decoration: pw.BoxDecoration(
            border: pw.Border(bottom: pw.BorderSide(color: border, width: 0.8)),
          ),
          child: pw.Text(
            title.toUpperCase(),
            style: pw.TextStyle(
              fontSize: 8.5,
              fontWeight: pw.FontWeight.bold,
              color: teal,
              letterSpacing: 1.4,
            ),
          ),
        );

    doc.addPage(
      pw.MultiPage(
        pageFormat: PdfPageFormat.a4,
        margin: const pw.EdgeInsets.all(32),
        build: (context) => [
          // Header
          pw.Container(
            padding: const pw.EdgeInsets.only(bottom: 10),
            decoration: pw.BoxDecoration(
              border: pw.Border(bottom: pw.BorderSide(color: ink, width: 1.6)),
            ),
            child: pw.Column(
              crossAxisAlignment: pw.CrossAxisAlignment.start,
              children: [
                pw.Text(
                  'LAB SUPERVISOR @ SiT · ELECTROMECHANICAL ENGINEER · MEDTECH BUILDER',
                  style: pw.TextStyle(
                    fontSize: 7.5,
                    color: teal,
                    fontWeight: pw.FontWeight.bold,
                    letterSpacing: 1.1,
                  ),
                ),
                pw.SizedBox(height: 4),
                pw.Text(
                  PortfolioProfile.name,
                  style: pw.TextStyle(
                    fontSize: 22,
                    fontWeight: pw.FontWeight.bold,
                    color: ink,
                  ),
                ),
                pw.SizedBox(height: 3),
                pw.Text(
                  '${PortfolioProfile.location} · ${PortfolioProfile.coordinates}',
                  style: pw.TextStyle(fontSize: 8.5, color: muted),
                ),
                pw.SizedBox(height: 6),
                pw.Wrap(
                  spacing: 12,
                  runSpacing: 3,
                  children: [
                    pw.Text(PortfolioProfile.primaryEmail,
                        style: pw.TextStyle(fontSize: 8, color: ink)),
                    pw.Text(PortfolioProfile.academicEmail,
                        style: pw.TextStyle(fontSize: 8, color: ink)),
                    pw.Text(PortfolioProfile.phoneDisplay,
                        style: pw.TextStyle(fontSize: 8, color: ink)),
                    pw.Text('Telegram: ${PortfolioProfile.telegramHandle}',
                        style: pw.TextStyle(fontSize: 8, color: teal)),
                  ],
                ),
              ],
            ),
          ),

          sectionHeader('Profile Summary'),
          pw.Text(
            PortfolioProfile.bio,
            style: pw.TextStyle(fontSize: 9, color: ink, lineSpacing: 2.5),
          ),
          pw.SizedBox(height: 8),
          pw.Row(
            children: impactMetrics
                .map(
                  (m) => pw.Expanded(
                    child: pw.Container(
                      margin: const pw.EdgeInsets.only(right: 6),
                      padding: const pw.EdgeInsets.all(6),
                      decoration: pw.BoxDecoration(
                        color: tint,
                        borderRadius: pw.BorderRadius.circular(4),
                        border: pw.Border.all(color: border, width: 0.6),
                      ),
                      child: pw.Column(
                        crossAxisAlignment: pw.CrossAxisAlignment.start,
                        children: [
                          pw.Text(
                            m.value,
                            style: pw.TextStyle(
                              fontSize: 9.5,
                              fontWeight: pw.FontWeight.bold,
                              color: ink,
                            ),
                          ),
                          pw.SizedBox(height: 2),
                          pw.Text(
                            m.label,
                            style: pw.TextStyle(fontSize: 6.5, color: muted),
                          ),
                        ],
                      ),
                    ),
                  ),
                )
                .toList(),
          ),

          sectionHeader('Experience'),
          ...experienceList.map(
            (e) => pw.Container(
              margin: const pw.EdgeInsets.only(bottom: 7),
              child: pw.Column(
                crossAxisAlignment: pw.CrossAxisAlignment.start,
                children: [
                  pw.Row(
                    mainAxisAlignment: pw.MainAxisAlignment.spaceBetween,
                    children: [
                      pw.Text(e.role,
                          style: pw.TextStyle(
                              fontSize: 9.5,
                              fontWeight: pw.FontWeight.bold,
                              color: ink)),
                      pw.Text(e.period,
                          style: pw.TextStyle(fontSize: 8, color: muted)),
                    ],
                  ),
                  pw.Text(
                    e.location == null ? e.org : '${e.org} · ${e.location}',
                    style: pw.TextStyle(fontSize: 8, color: teal),
                  ),
                  pw.SizedBox(height: 2),
                  pw.Text(e.description,
                      style: pw.TextStyle(fontSize: 8, color: ink)),
                ],
              ),
            ),
          ),

          sectionHeader('Education & Certifications'),
          ...educationList.map(
            (ed) => pw.Container(
              margin: const pw.EdgeInsets.only(bottom: 5),
              child: pw.Row(
                mainAxisAlignment: pw.MainAxisAlignment.spaceBetween,
                crossAxisAlignment: pw.CrossAxisAlignment.start,
                children: [
                  pw.Expanded(
                    child: pw.Column(
                      crossAxisAlignment: pw.CrossAxisAlignment.start,
                      children: [
                        pw.Text(ed.degree,
                            style: pw.TextStyle(
                                fontSize: 9,
                                fontWeight: pw.FontWeight.bold,
                                color: ink)),
                        pw.Text(ed.school,
                            style: pw.TextStyle(fontSize: 8, color: muted)),
                      ],
                    ),
                  ),
                  pw.Column(
                    crossAxisAlignment: pw.CrossAxisAlignment.end,
                    children: [
                      pw.Text(ed.period,
                          style: pw.TextStyle(fontSize: 8, color: muted)),
                      pw.Text(ed.result,
                          style: pw.TextStyle(fontSize: 8, color: teal)),
                    ],
                  ),
                ],
              ),
            ),
          ),

          sectionHeader('Fellowships, Awards & Global Collaborations'),
          ...fellowshipList.map(
            (f) => pw.Container(
              margin: const pw.EdgeInsets.only(bottom: 4),
              child: pw.Column(
                crossAxisAlignment: pw.CrossAxisAlignment.start,
                children: [
                  pw.Text('${f.title} (${f.meta})',
                      style: pw.TextStyle(
                          fontSize: 8.5,
                          fontWeight: pw.FontWeight.bold,
                          color: ink)),
                  pw.Text(f.description,
                      style: pw.TextStyle(fontSize: 7.8, color: muted)),
                ],
              ),
            ),
          ),

          sectionHeader('Selected Engineering Projects'),
          ...builtProjects.map(
            (p) => pw.Container(
              margin: const pw.EdgeInsets.only(bottom: 4),
              child: pw.Column(
                crossAxisAlignment: pw.CrossAxisAlignment.start,
                children: [
                  pw.Row(
                    mainAxisAlignment: pw.MainAxisAlignment.spaceBetween,
                    children: [
                      pw.Text('${p.index}. ${p.title}',
                          style: pw.TextStyle(
                              fontSize: 8.5,
                              fontWeight: pw.FontWeight.bold,
                              color: ink)),
                      pw.Text(p.keyMetric,
                          style: pw.TextStyle(fontSize: 7.5, color: teal)),
                    ],
                  ),
                  pw.Text(p.summary,
                      style: pw.TextStyle(fontSize: 7.8, color: muted)),
                ],
              ),
            ),
          ),

          sectionHeader('Multidisciplinary Toolkit'),
          ...toolkitDomains.map(
            (d) => pw.Padding(
              padding: const pw.EdgeInsets.only(bottom: 3),
              child: pw.RichText(
                text: pw.TextSpan(
                  children: [
                    pw.TextSpan(
                      text: '${d.title}: ',
                      style: pw.TextStyle(
                          fontSize: 8,
                          fontWeight: pw.FontWeight.bold,
                          color: ink),
                    ),
                    pw.TextSpan(
                      text: d.skills.join(' · '),
                      style: pw.TextStyle(fontSize: 8, color: muted),
                    ),
                  ],
                ),
              ),
            ),
          ),

          pw.SizedBox(height: 10),
          pw.Container(
            padding: const pw.EdgeInsets.only(top: 6),
            decoration: pw.BoxDecoration(
              border: pw.Border(top: pw.BorderSide(color: border, width: 0.8)),
            ),
            child: pw.Column(
              crossAxisAlignment: pw.CrossAxisAlignment.start,
              children: [
                pw.Text(
                  'Community: ${communityBadges.join(' · ')}',
                  style: pw.TextStyle(fontSize: 7.5, color: ink),
                ),
                pw.SizedBox(height: 3),
                pw.Text(
                  PortfolioProfile.referencesNote,
                  style: pw.TextStyle(fontSize: 7.5, color: muted),
                ),
              ],
            ),
          ),
        ],
      ),
    );

    return doc.save();
  }
}
