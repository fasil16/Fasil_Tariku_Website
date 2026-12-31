import 'package:flutter_test/flutter_test.dart';
import 'package:fasil_portfolio_app/data/portfolio_data.dart';

void main() {
  test('portfolio data contains updated SiT role, Addis Ababa and contacts', () {
    expect(PortfolioProfile.currentRole, contains('SiT'));
    expect(PortfolioProfile.location, contains('Addis Ababa'));
    expect(PortfolioProfile.telegramHandle, '@FA16AD');
    expect(builtProjects.length, 6);
    expect(defaultCurrentProjects.length, 3);
    expect(futurePathway.length, 4);
    expect(flagshipPrototypes.length, 5);
  });
}
