import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';

type Tab = 'For You' | 'Discover' | 'Nearby' | 'Assistant' | 'Profile';
type ThemeChoice = 'system' | 'light' | 'dark';

const tabs: { key: Tab; symbol: string; label: string }[] = [
  { key: 'For You', symbol: '✦', label: 'Sana özel' },
  { key: 'Discover', symbol: '⌕', label: 'Keşfet' },
  { key: 'Nearby', symbol: '◎', label: 'Yakınımda' },
  { key: 'Assistant', symbol: '◈', label: 'Asistan' },
  { key: 'Profile', symbol: '○', label: 'Profil' },
];

const palette = {
  dark: {
    background: '#0D1020',
    surface: '#171B30',
    surfaceRaised: '#202640',
    text: '#F5F6FF',
    muted: '#A1A8C2',
    line: '#2B3150',
    turquoise: '#55D1C8',
    violet: '#9A83FF',
    input: '#171B30',
    nav: '#12162A',
    chip: '#202640',
  },
  light: {
    background: '#F6F7FC',
    surface: '#FFFFFF',
    surfaceRaised: '#F0F0FC',
    text: '#20243A',
    muted: '#737B96',
    line: '#E4E6F0',
    turquoise: '#168F8B',
    violet: '#7058D8',
    input: '#FFFFFF',
    nav: '#FFFFFF',
    chip: '#ECEEFA',
  },
};

export default function App() {
  const systemScheme = useColorScheme();
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>('system');
  const [activeTab, setActiveTab] = useState<Tab>('For You');
  const [request, setRequest] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState('');

  const isDark = themeChoice === 'system' ? systemScheme !== 'light' : themeChoice === 'dark';
  const colors = isDark ? palette.dark : palette.light;
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const submitRequest = () => {
    const value = request.trim();
    if (value.length > 0) {
      setSubmittedRequest(value);
      setActiveTab('Assistant');
      setRequest('');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={styles.app}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <OrbitalLogo size={42} styles={styles} />
            <View>
              <Text style={styles.brand}>ORVIA</Text>
              <Text style={styles.tagline}>A BETTER WAY TO DISCOVER</Text>
            </View>
          </View>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Tema ayarları"
            onPress={() => setActiveTab('Profile')}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>O</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentInner}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {activeTab === 'For You' && (
            <>
              <View style={styles.hero}>
                <View style={styles.heroTopline}>
                  <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={styles.liveBadgeText}>SANA ÖZEL • HAZIR</Text></View>
                  <Text style={styles.heroDate}>KEŞFETMEYE AÇIK BİR GÜN</Text>
                </View>
                <View style={styles.heroOrbital}><OrbitalLogo size={118} styles={styles} /></View>
                <Text style={styles.eyebrow}>MERHABA, DÜNYA</Text>
                <Text style={styles.heroTitle}>Bugün hayatına{ '\n' }ne katalım?</Text>
                <Text style={styles.heroBody}>Aklındaki fikri söyle. Sana gerçekten uyan seçenekleri birlikte keşfedelim.</Text>
                <View style={styles.searchBox}>
                  <Text style={styles.searchSymbol}>⌕</Text>
                  <TextInput
                    value={request}
                    onChangeText={setRequest}
                    onSubmitEditing={submitRequest}
                    returnKeyType="search"
                    placeholder="Bir şey ara, sor veya keşfet..."
                    placeholderTextColor={colors.muted}
                    style={styles.searchInput}
                  />
                  <TouchableOpacity onPress={submitRequest} style={styles.sendButton} accessibilityRole="button" accessibilityLabel="İsteği gönder">
                    <Text style={styles.sendText}>↑</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.promptRow}>
                  {['Bana bir film öner', 'Telefon karşılaştır', 'Yakınımda keşfet'].map((item) => (
                    <TouchableOpacity key={item} onPress={() => { setRequest(item); }} style={styles.promptChip}>
                      <Text style={styles.promptText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.sectionHeader}>
                <View>
                  <Text style={styles.sectionTitle}>Senin dünyan, senin keşfin</Text>
                  <Text style={styles.sectionSub}>İlgi alanlarına açılan kapılar</Text>
                </View>
                <Text style={styles.sectionAccent}>TÜMÜ ↗</Text>
              </View>
              <View style={styles.categoryGrid}>
                <CategoryCard icon="▣" title="Teknoloji" detail="Ürünler ve karşılaştırmalar" accent={colors.turquoise} styles={styles} onPress={() => setActiveTab('Discover')} />
                <CategoryCard icon="▤" title="Kitaplar" detail="Yeni fikirler ve hikâyeler" accent={colors.violet} styles={styles} onPress={() => setActiveTab('Discover')} />
                <CategoryCard icon="▷" title="Film & Dizi" detail="İzlemeye değer keşifler" accent={colors.violet} styles={styles} onPress={() => setActiveTab('Discover')} />
                <CategoryCard icon="◎" title="Yakınında" detail="Yerler ve deneyimler" accent={colors.turquoise} styles={styles} onPress={() => setActiveTab('Discover')} />
              </View>

              <View style={styles.featureCard}>
                <View style={styles.featureGlow} />
                <View style={styles.featureTop}><Text style={styles.featureKicker}>ORVIA'NIN YAKLAŞIMI</Text><Text style={styles.featureSpark}>✧</Text></View>
                <Text style={styles.featureTitle}>Sana göre şekillenen{ '\n' }bir keşif deneyimi.</Text>
                <Text style={styles.featureBody}>Her seçiminde seni biraz daha iyi tanır; önerilerini ihtiyaçlarına göre geliştirir.</Text>
                <View style={styles.featureBottom}><Text style={styles.featureLink}>Kişisel profilini oluştur</Text><Text style={styles.featureArrow}>↗</Text></View>
              </View>
              <View style={styles.infoCard}>
                <View style={styles.orbit}><Text style={styles.orbitGlyph}>✧</Text></View>
                <View style={styles.infoCopy}>
                  <Text style={styles.infoTitle}>Seni tanıdıkça gelişir</Text>
                  <Text style={styles.infoBody}>Tercihlerini paylaşarak önerilerini zamanla daha anlamlı hale getirebilirsin.</Text>
                </View>
              </View>
            </>
          )}

          {activeTab === 'Discover' && (
            <PageIntro title="Keşfet" subtitle="Merak ettiğin alanlarda yeni seçenekler bul." styles={styles}>
              <View style={styles.searchBox}>
                <Text style={styles.searchSymbol}>⌕</Text>
                <TextInput value={request} onChangeText={setRequest} onSubmitEditing={submitRequest} placeholder="Ne keşfetmek istersin?" placeholderTextColor={colors.muted} style={styles.searchInput} />
                <TouchableOpacity onPress={submitRequest} style={styles.sendButton}><Text style={styles.sendText}>↑</Text></TouchableOpacity>
              </View>
              <View style={styles.categoryGrid}>
                <CategoryCard icon="▣" title="Teknoloji" detail="Cihazlar, özellikler, seçimler" accent={colors.turquoise} styles={styles} onPress={() => setActiveTab('Discover')} />
                <CategoryCard icon="▤" title="Kitaplar" detail="Okuma listeni oluştur" accent={colors.violet} styles={styles} onPress={() => setActiveTab('Discover')} />
                <CategoryCard icon="▷" title="Film & Dizi" detail="Sonraki favorini bul" accent={colors.violet} styles={styles} onPress={() => setActiveTab('Discover')} />
                <CategoryCard icon="✧" title="Yaşam" detail="Yeni fikirler ve hobiler" accent={colors.turquoise} styles={styles} onPress={() => setActiveTab('Discover')} />
              </View>
            </PageIntro>
          )}

          {activeTab === 'Nearby' && (
            <PageIntro title="Yakınında" subtitle="Çevrendeki yerleri ve deneyimleri keşfet." styles={styles}>
              <View style={styles.permissionCard}>
                <Text style={styles.permissionIcon}>◎</Text>
                <Text style={styles.infoTitle}>Keşif alanını sen belirle</Text>
                <Text style={styles.infoBody}>Yakınındaki öneriler için konumunu paylaşabilir veya bir şehir ya da bölgeyi kendin yazabilirsin.</Text>
                <TextInput placeholder="Şehir veya semt gir..." placeholderTextColor={colors.muted} style={styles.locationInput} />
                <Text style={styles.smallNote}>Konum izni bu ilk arayüz sürümünde henüz bağlanmadı.</Text>
              </View>
            </PageIntro>
          )}

          {activeTab === 'Assistant' && (
            <PageIntro title="ORVIA Asistan" subtitle="İhtiyacını doğal bir dille anlat. Birlikte netleştirelim." styles={styles}>
              <View style={styles.assistantOrb}><OrbitalLogo size={112} styles={styles} /></View>
              <Text style={styles.assistantCaption}>MERAKININ PEŞİNDEN GİT</Text>
              {submittedRequest ? (
                <View style={styles.requestCard}>
                  <Text style={styles.requestLabel}>İSTEĞİN</Text>
                  <Text style={styles.requestText}>{submittedRequest}</Text>
                  <Text style={styles.smallNote}>Asistan servis bağlantısı sonraki geliştirme aşamasında eklenecek.</Text>
                </View>
              ) : (
                <Text style={styles.assistantHint}>“Bana uygun bir şey bul” diyerek başlayabilirsin.</Text>
              )}
              <View style={styles.searchBox}>
                <TextInput value={request} onChangeText={setRequest} onSubmitEditing={submitRequest} placeholder="ORVIA'ya bir şey sor..." placeholderTextColor={colors.muted} style={styles.searchInput} />
                <TouchableOpacity onPress={submitRequest} style={styles.sendButton}><Text style={styles.sendText}>↑</Text></TouchableOpacity>
              </View>
            </PageIntro>
          )}

          {activeTab === 'Profile' && (
            <PageIntro title="Profilin" subtitle="ORVIA deneyimini ve tercihlerini yönet." styles={styles}>
              <View style={styles.profileCard}>
                <View style={styles.profileAvatar}><Text style={styles.profileAvatarText}>O</Text></View>
                <Text style={styles.infoTitle}>Kişisel alanın</Text>
                <Text style={styles.infoBody}>Profil ve ilgi alanları düzenleme ekranları sonraki aşamada eklenecek.</Text>
              </View>
              <Text style={styles.sectionTitle}>Görünüm</Text>
              <Text style={styles.sectionSub}>Tema tercihini istediğin zaman değiştirebilirsin.</Text>
              {([
                ['system', 'Sistem ayarını izle'],
                ['light', 'Açık tema'],
                ['dark', 'Koyu tema'],
              ] as [ThemeChoice, string][]).map(([value, label]) => (
                <TouchableOpacity key={value} onPress={() => setThemeChoice(value)} style={styles.settingRow}>
                  <Text style={styles.settingText}>{label}</Text>
                  <Text style={[styles.radio, themeChoice === value && styles.radioSelected]}>{themeChoice === value ? '●' : '○'}</Text>
                </TouchableOpacity>
              ))}
            </PageIntro>
          )}
        </ScrollView>

        <View style={styles.bottomNav}>
          {tabs.map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={styles.navItem}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={tab.label}
              >
                <Text style={[styles.navSymbol, selected && styles.navSymbolActive]}>{tab.symbol}</Text>
                <Text style={[styles.navLabel, selected && styles.navLabelActive]}>{tab.label}</Text>
                {selected && <View style={styles.navIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

function OrbitalLogo({ size, styles }: { size: number; styles: ReturnType<typeof makeStyles> }) {
  return (
    <View style={[styles.logoCanvas, { width: size, height: size, borderRadius: size / 2 }]}>
      <View style={[styles.logoHalo, { width: size * 0.88, height: size * 0.88, borderRadius: size, borderColor: styles.logoHalo.borderColor }]} />
      <View style={[styles.logoOrbit, { width: size * 0.78, height: size * 0.38, borderRadius: size, transform: [{ rotate: '-42deg' }] }]} />
      <View style={[styles.logoOrbitSecondary, { width: size * 0.78, height: size * 0.38, borderRadius: size, transform: [{ rotate: '42deg' }] }]} />
      <View style={[styles.logoCore, { width: size * 0.28, height: size * 0.28, borderRadius: size }]}><View style={styles.logoCoreDot} /></View>
      <View style={[styles.logoSatellite, { top: size * 0.17, right: size * 0.18 }]} />
    </View>
  );
}

function PageIntro({ title, subtitle, children, styles }: { title: string; subtitle: string; children: React.ReactNode; styles: ReturnType<typeof makeStyles> }) {
  return (
    <View style={styles.page}>
      <Text style={styles.eyebrow}>ORVIA EXPERIENCE</Text>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.pageSubtitle}>{subtitle}</Text>
      <View style={styles.pageContent}>{children}</View>
    </View>
  );
}

function CategoryCard({ icon, title, detail, accent, styles, onPress }: { icon: string; title: string; detail: string; accent: string; styles: ReturnType<typeof makeStyles>; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.categoryCard} activeOpacity={0.82} accessibilityRole="button" accessibilityLabel={`${title} keşfet`}>
      <Text style={[styles.categoryIcon, { color: accent }]}>{icon}</Text>
      <Text style={styles.categoryTitle}>{title}</Text>
      <Text style={styles.categoryDetail}>{detail}</Text>
      <Text style={[styles.cardArrow, { color: accent }]}>↗</Text>
    </TouchableOpacity>
  );
}

function makeStyles(c: Record<keyof typeof palette.dark, string>) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: c.background },
    app: { flex: 1, backgroundColor: c.background },
    header: { height: 66, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    logoCanvas: { alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent', shadowColor: c.turquoise, shadowOpacity: 0.24, shadowRadius: 18, shadowOffset: { width: 0, height: 0 }, elevation: 5 },
    logoHalo: { position: 'absolute', borderWidth: 1, borderColor: c.line, backgroundColor: c.surfaceRaised, opacity: 0.9 },
    logoOrbit: { position: 'absolute', borderWidth: 2, borderColor: c.turquoise, opacity: 0.95 },
    logoOrbitSecondary: { position: 'absolute', borderWidth: 1.5, borderColor: c.violet, opacity: 0.95 },
    logoCore: { alignItems: 'center', justifyContent: 'center', backgroundColor: c.surfaceRaised, borderWidth: 1.5, borderColor: c.turquoise, shadowColor: c.turquoise, shadowOpacity: 0.8, shadowRadius: 12, elevation: 6 },
    logoCoreDot: { width: '32%', height: '32%', borderRadius: 20, backgroundColor: c.turquoise },
    logoSatellite: { position: 'absolute', width: 7, height: 7, borderRadius: 4, backgroundColor: c.violet, shadowColor: c.violet, shadowOpacity: 0.9, shadowRadius: 7, elevation: 4 },
    brand: { color: c.text, fontSize: 17, fontWeight: '800', letterSpacing: 3 },
    tagline: { color: c.muted, fontSize: 7, letterSpacing: 1.4, marginTop: 2 },
    avatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: c.surfaceRaised, borderWidth: 1, borderColor: c.line, alignItems: 'center', justifyContent: 'center' },
    avatarText: { color: c.violet, fontWeight: '700' },
    content: { flex: 1 },
    contentInner: { paddingHorizontal: 20, paddingBottom: 26 },
    hero: { paddingTop: 10, paddingBottom: 27 },
    heroTopline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 },
    liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 20, backgroundColor: c.surfaceRaised, borderWidth: 1, borderColor: c.line },
    liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: c.turquoise },
    liveBadgeText: { color: c.turquoise, fontSize: 8, fontWeight: '800', letterSpacing: 1 },
    heroDate: { color: c.muted, fontSize: 7, letterSpacing: 1 },
    heroOrbital: { height: 135, alignItems: 'center', justifyContent: 'center', marginBottom: 7 },
    eyebrow: { color: c.turquoise, fontSize: 10, fontWeight: '800', letterSpacing: 2.2, marginBottom: 12 },
    heroTitle: { color: c.text, fontSize: 35, lineHeight: 41, fontWeight: '800', letterSpacing: -1.25 },
    heroBody: { color: c.muted, fontSize: 14, lineHeight: 21, marginTop: 12, maxWidth: 310 },
    searchBox: { minHeight: 56, marginTop: 22, paddingLeft: 15, paddingRight: 7, borderRadius: 18, borderWidth: 1, borderColor: c.line, backgroundColor: c.input, flexDirection: 'row', alignItems: 'center' },
    searchSymbol: { color: c.turquoise, fontSize: 25, marginRight: 8 },
    searchInput: { flex: 1, color: c.text, fontSize: 13, paddingVertical: 13 },
    sendButton: { width: 40, height: 40, borderRadius: 13, backgroundColor: c.violet, alignItems: 'center', justifyContent: 'center' },
    sendText: { color: '#FFFFFF', fontSize: 22, fontWeight: '600', marginTop: -2 },
    promptRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
    promptChip: { borderRadius: 20, paddingVertical: 8, paddingHorizontal: 11, backgroundColor: c.chip },
    promptText: { color: c.muted, fontSize: 10 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, marginTop: 5 },
    sectionTitle: { color: c.text, fontSize: 19, fontWeight: '700' },
    sectionSub: { color: c.muted, fontSize: 11, marginTop: 4 },
    sectionAccent: { color: c.violet, fontSize: 9, fontWeight: '700', letterSpacing: 1 },
    categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 11 },
    categoryCard: { width: '48%', minHeight: 145, flexGrow: 1, padding: 16, borderRadius: 22, backgroundColor: c.surface, borderWidth: 1, borderColor: c.line, overflow: 'hidden' },
    categoryIcon: { fontSize: 22, marginBottom: 17, width: 42, height: 42, textAlign: 'center', textAlignVertical: 'center', borderRadius: 14, backgroundColor: c.surfaceRaised, overflow: 'hidden' },
    categoryTitle: { color: c.text, fontSize: 14, fontWeight: '700' },
    categoryDetail: { color: c.muted, fontSize: 10, lineHeight: 15, marginTop: 5, maxWidth: 130 },
    cardArrow: { position: 'absolute', right: 14, top: 13, fontSize: 15 },
    featureCard: { marginTop: 20, padding: 20, borderRadius: 24, backgroundColor: c.surfaceRaised, borderWidth: 1, borderColor: c.line, overflow: 'hidden' },
    featureGlow: { position: 'absolute', width: 150, height: 150, borderRadius: 75, right: -55, top: -70, backgroundColor: c.violet, opacity: 0.10 },
    featureTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    featureKicker: { color: c.turquoise, fontSize: 8, letterSpacing: 1.7, fontWeight: '800' },
    featureSpark: { color: c.violet, fontSize: 22 },
    featureTitle: { color: c.text, fontSize: 21, lineHeight: 27, fontWeight: '750', marginTop: 13 },
    featureBody: { color: c.muted, fontSize: 11, lineHeight: 18, marginTop: 8, maxWidth: 270 },
    featureBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, paddingTop: 13, borderTopWidth: 1, borderTopColor: c.line },
    featureLink: { color: c.turquoise, fontSize: 11, fontWeight: '700' },
    featureArrow: { color: c.violet, fontSize: 18 },
    infoCard: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 18, padding: 16, borderRadius: 19, backgroundColor: c.surfaceRaised, borderWidth: 1, borderColor: c.line },
    orbit: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: c.violet, alignItems: 'center', justifyContent: 'center' },
    orbitGlyph: { color: c.turquoise, fontSize: 25 },
    infoCopy: { flex: 1 },
    infoTitle: { color: c.text, fontSize: 14, fontWeight: '700', textAlign: 'left' },
    infoBody: { color: c.muted, fontSize: 11, lineHeight: 17, marginTop: 5, textAlign: 'left' },
    bottomNav: { minHeight: 68, paddingBottom: 5, paddingTop: 8, paddingHorizontal: 5, borderTopWidth: 1, borderTopColor: c.line, backgroundColor: c.nav, flexDirection: 'row', justifyContent: 'space-around' },
    navItem: { minWidth: 57, alignItems: 'center', justifyContent: 'center', gap: 3 },
    navSymbol: { color: c.muted, fontSize: 19 },
    navSymbolActive: { color: c.turquoise, fontSize: 21 },
    navLabel: { color: c.muted, fontSize: 9 },
    navLabelActive: { color: c.text, fontWeight: '700' },
    navIndicator: { width: 14, height: 2, borderRadius: 2, backgroundColor: c.violet, marginTop: 1 },
    page: { paddingTop: 25, paddingBottom: 24 },
    pageTitle: { color: c.text, fontSize: 31, fontWeight: '700', letterSpacing: -0.7 },
    pageSubtitle: { color: c.muted, fontSize: 13, lineHeight: 20, marginTop: 8, maxWidth: 320 },
    pageContent: { marginTop: 25, gap: 16 },
    permissionCard: { padding: 22, borderRadius: 22, backgroundColor: c.surface, borderWidth: 1, borderColor: c.line, alignItems: 'center' },
    permissionIcon: { color: c.turquoise, fontSize: 43, marginBottom: 12 },
    locationInput: { alignSelf: 'stretch', marginTop: 18, borderWidth: 1, borderColor: c.line, borderRadius: 13, padding: 14, color: c.text, backgroundColor: c.input },
    smallNote: { color: c.muted, fontSize: 10, lineHeight: 15, marginTop: 12, textAlign: 'center' },
    assistantOrb: { width: 150, height: 150, alignSelf: 'center', borderRadius: 75, borderWidth: 1, borderColor: c.violet, backgroundColor: c.surfaceRaised, alignItems: 'center', justifyContent: 'center', shadowColor: c.turquoise, shadowOpacity: 0.24, shadowRadius: 24, shadowOffset: { width: 0, height: 0 }, elevation: 7 },
    assistantOrbText: { color: c.turquoise, fontSize: 54 },
    assistantCaption: { color: c.violet, fontSize: 9, letterSpacing: 2, fontWeight: '800', textAlign: 'center', marginTop: 3 },
    assistantHint: { color: c.muted, fontSize: 13, textAlign: 'center', lineHeight: 20, marginVertical: 12 },
    requestCard: { padding: 17, backgroundColor: c.surface, borderRadius: 17, borderWidth: 1, borderColor: c.line },
    requestLabel: { color: c.turquoise, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' },
    requestText: { color: c.text, fontSize: 15, marginTop: 8 },
    profileCard: { alignItems: 'center', padding: 22, borderRadius: 20, backgroundColor: c.surface, borderWidth: 1, borderColor: c.line },
    profileAvatar: { width: 62, height: 62, borderRadius: 31, backgroundColor: c.surfaceRaised, borderWidth: 1, borderColor: c.violet, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    profileAvatarText: { color: c.turquoise, fontSize: 26, fontWeight: '700' },
    settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: c.line },
    settingText: { color: c.text, fontSize: 13 },
    radio: { color: c.muted, fontSize: 18 },
    radioSelected: { color: c.turquoise },
  });
}
