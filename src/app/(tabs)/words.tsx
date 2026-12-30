import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton, PillButton } from '@/components/buttons';
import { Icon } from '@/components/icon';
import { ScreenBackground, useNavInset } from '@/components/screen';
import { SettingsButton } from '@/components/settings-button';
import { ThemedText } from '@/components/themed-text';
import { WordRow } from '@/components/word-row';
import { FontFamily, Radius, ScreenPadding, Spacing } from '@/constants/theme';
import { useProgress } from '@/context/progress-context';
import { getWordById, wordId, type Word } from '@/data/words';
import { useTheme } from '@/hooks/use-theme';

type Tab = 'saved' | 'known';
type Sort = 'recent' | 'az';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function WordsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const navInset = useNavInset();
  const { saved, known, removeSaved, unmarkKnown } = useProgress();

  const [tab, setTab] = useState<Tab>('saved');
  const [query, setQuery] = useState('');
  const [letter, setLetter] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>('recent');

  // id listesini kelime nesnelerine çevir (veri setinden silinmiş id'leri atla).
  const toWords = (ids: string[]) => ids.map(getWordById).filter((w): w is Word => !!w);
  const savedWords = toWords(saved);
  const knownWords = toWords(known);
  const source = tab === 'saved' ? savedWords : knownWords;

  // Harf ızgarasında hangi harflerde kelime var? (Olmayanlar soluk ve basılamaz.)
  const lettersInUse = new Set(source.map((w) => w.word.charAt(0).toUpperCase()));

  // Filtre: arama (kelime ya da Türkçe anlam) + seçili harf. Angular'daki pipe zinciri gibi.
  const q = query.trim().toLocaleLowerCase('tr');
  let visible = source.filter((w) => {
    if (letter && w.word.charAt(0).toUpperCase() !== letter) return false;
    if (!q) return true;
    return w.word.toLowerCase().includes(q) || w.meaning.toLocaleLowerCase('tr').includes(q);
  });
  visible = sort === 'az' ? [...visible].sort((a, b) => a.word.localeCompare(b.word, 'en')) : [...visible].reverse();

  const changeTab = (next: Tab) => {
    setTab(next);
    setLetter(null);
  };

  const sectionTitle = q ? 'Arama sonuçları' : letter ? `${letter} harfi` : tab === 'saved' ? 'Listem' : 'Bildiklerim';

  const header = (
    <View style={[styles.headerWrap, { paddingTop: insets.top + 12 }]}>
      {/* Lacivert başlık kartı (tasarım: sade sürüm, Kelimeler) */}
      <View style={[styles.headerCard, { backgroundColor: theme.header }]}>
        <View style={styles.headerTop}>
          <View style={styles.flex}>
            <ThemedText type="title" style={[styles.headerTitle, { color: theme.headerText }]}>
              Kelimeler
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.headerTextSecondary }}>
              Her yeni kelime bir adım daha ileri!
            </ThemedText>
          </View>
          <SettingsButton variant="header" />
        </View>

        <View style={[styles.search, { backgroundColor: theme.headerInput }]}>
          <Icon name="search" size={21} color={theme.headerInputText} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Kelime ara"
            placeholderTextColor={theme.headerInputPlaceholder}
            accessibilityLabel="Kelime ara"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            style={[styles.searchInput, { color: theme.headerInputText }]}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityLabel="Aramayı temizle">
              <Icon name="close" size={18} color={theme.headerInputText} />
            </Pressable>
          )}
        </View>

        <View style={styles.letters}>
          {LETTERS.map((l) => {
            const selected = l === letter;
            const enabled = lettersInUse.has(l);
            return (
              <Pressable
                key={l}
                disabled={!enabled}
                onPress={() => setLetter(selected ? null : l)}
                accessibilityRole="button"
                accessibilityState={{ selected, disabled: !enabled }}
                accessibilityLabel={`${l} harfi`}
                style={[
                  styles.letter,
                  selected && { backgroundColor: theme.accent },
                  !enabled && styles.letterDisabled,
                ]}>
                <ThemedText style={[styles.letterText, { color: selected ? theme.onAccent : theme.headerText }]}>
                  {l}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.segments}>
        <Segment label="Listem" count={savedWords.length} active={tab === 'saved'} onPress={() => changeTab('saved')} />
        <Segment
          label="Bildiklerim"
          count={knownWords.length}
          active={tab === 'known'}
          onPress={() => changeTab('known')}
        />
      </View>

      {tab === 'saved' && savedWords.length > 0 && (
        <PillButton
          title={`Listeni tekrar et (${savedWords.length})`}
          icon="repeat"
          onPress={() => router.push('/review')}
        />
      )}

      <View style={styles.sectionHead}>
        <ThemedText type="subtitle" style={styles.flex}>
          {sectionTitle}
        </ThemedText>
        <Pressable
          onPress={() => setSort(sort === 'recent' ? 'az' : 'recent')}
          accessibilityRole="button"
          accessibilityLabel={`Sıralama: ${sort === 'recent' ? 'son eklenen' : 'A-Z'}. Değiştir`}
          hitSlop={8}
          style={styles.sortButton}>
          <ThemedText type="smallBold" style={{ color: theme.icon }}>
            {sort === 'recent' ? 'Son eklenen' : 'A-Z'}
          </ThemedText>
          <Icon name="chevronDown" size={18} color={theme.icon} />
        </Pressable>
      </View>
    </View>
  );

  return (
    <ScreenBackground>
      {/* FlatList: sadece ekranda görünen satırları çizer (Angular CDK virtual scroll gibi). */}
      <FlatList
        data={visible}
        keyExtractor={wordId}
        ListHeaderComponent={header}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        renderItem={({ item }) => {
          const id = wordId(item);
          return (
            <View style={styles.rowWrap}>
              <WordRow
                word={item}
                action={
                  tab === 'saved' ? (
                    <IconButton
                      icon="close"
                      variant="ghost"
                      accessibilityLabel={`${item.word} kelimesini listeden çıkar`}
                      onPress={() => removeSaved(id)}
                    />
                  ) : (
                    <IconButton
                      icon="undo"
                      variant="ghost"
                      accessibilityLabel={`${item.word} kelimesini bilmediklerime geri al`}
                      onPress={() => unmarkKnown(id)}
                    />
                  )
                }
              />
            </View>
          );
        }}
        ListEmptyComponent={<EmptyText tab={tab} filtered={!!q || !!letter} />}
        contentContainerStyle={{ paddingBottom: navInset }}
      />

      {/* Altta, menünün arkasında içerik yumuşakça kaybolsun */}
      <View
        pointerEvents="none"
        style={[
          styles.fade,
          {
            height: navInset,
            experimental_backgroundImage: `linear-gradient(180deg, ${theme.backgroundBottom}00, ${theme.backgroundBottom})`,
          },
        ]}
      />
    </ScreenBackground>
  );
}

function Segment({
  label,
  count,
  active,
  onPress,
}: {
  label: string;
  count: number;
  active: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      style={[styles.segment, { backgroundColor: active ? theme.accent : theme.surface }]}>
      <ThemedText type="smallBold" style={{ color: active ? theme.onAccent : theme.text }}>
        {label}
      </ThemedText>
      <View style={[styles.count, { backgroundColor: active ? theme.onAccent : theme.surfaceSoft }]}>
        <ThemedText type="label" style={{ color: active ? theme.accent : theme.textSecondary }}>
          {count}
        </ThemedText>
      </View>
    </Pressable>
  );
}

function EmptyText({ tab, filtered }: { tab: Tab; filtered: boolean }) {
  let text = '';
  if (filtered) {
    text = 'Bu aramaya uyan kelime yok.';
  } else if (tab === 'saved') {
    text = 'Listen boş. Ana sayfada “Listeme ekle” ile unutmak istemediğin kelimeleri buraya ekle.';
  } else {
    text = '“Biliyorum” dediğin kelimeler burada görünür. Her 10 kelimede bir yeni seviye açılır.';
  }

  return (
    <ThemedText type="small" themeColor="textSecondary" style={styles.emptyText}>
      {text}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  headerWrap: {
    paddingHorizontal: 12,
    gap: 12,
    paddingBottom: 6,
  },
  headerCard: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderRadius: Radius.header,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    gap: Spacing.three,
  },
  headerTitle: {
    fontSize: 28,
    lineHeight: 32,
  },
  search: {
    marginTop: 14,
    height: 50,
    paddingHorizontal: 16,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    height: 46,
    fontFamily: FontFamily.body,
    fontSize: 17,
  },
  letters: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 2,
  },
  letter: {
    width: `${100 / 7}%`,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterDisabled: {
    opacity: 0.3,
  },
  letterText: {
    fontFamily: FontFamily.heading,
    fontSize: 18,
    lineHeight: 22,
  },
  segments: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 8,
  },
  segment: {
    flex: 1,
    height: 48,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  count: {
    minWidth: 24,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
    alignItems: 'center',
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 2,
  },
  sortButton: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowWrap: {
    paddingHorizontal: ScreenPadding,
    paddingBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.four,
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
});
