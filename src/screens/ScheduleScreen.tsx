import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, SectionList, StyleSheet, Text, View } from 'react-native';

import { Chip, colors, SegmentedControl } from '@/components/core';
import {
  DAYS,
  formatTime,
  groupByStart,
  SESSIONS,
  TRACK_COLORS,
  TRACKS,
  type Day,
  type Session,
  type Track,
} from '@/data/sessions';
import { useAgenda } from '@/state/agenda';

export default function ScheduleScreen() {
  const { favorites, toggleFavorite, settings } = useAgenda();
  const [day, setDay] = useState<Day>('thu');
  const [track, setTrack] = useState<Track | null>(null);

  const sessions = SESSIONS.filter(
    (session) =>
      session.day === day &&
      (track === null || session.track === track) &&
      (!settings.favoritesOnly || favorites.has(session.id)),
  );

  const showActions = (session: Session) => {
    const isFavorite = favorites.has(session.id);
    Alert.alert(session.title, undefined, [
      {
        text: isFavorite ? 'Remove from My Agenda' : 'Add to My Agenda',
        onPress: () => toggleFavorite(session.id),
      },
      { text: 'Rate Session', onPress: () => router.push(`/session/${session.id}`) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => router.push('/settings')} hitSlop={8}>
              <Text style={styles.headerButton}>Settings</Text>
            </Pressable>
          ),
        }}
      />

      <SectionList
        sections={groupByStart(sessions)}
        keyExtractor={(session) => session.id}
        contentContainerStyle={styles.list}
        contentInsetAdjustmentBehavior="automatic"
        ListHeaderComponent={
          <View style={styles.filters}>
            <SegmentedControl
              options={DAYS.map((d) => ({ value: d.key, label: d.label }))}
              value={day}
              onChange={setDay}
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
              <Chip label="All" selected={track === null} onPress={() => setTrack(null)} />
              {TRACKS.map((t) => (
                <Chip
                  key={t}
                  label={t}
                  color={TRACK_COLORS[t]}
                  selected={track === t}
                  onPress={() => setTrack(track === t ? null : t)}
                />
              ))}
            </ScrollView>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{formatTime(section.start)}</Text>
        )}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/session/${item.id}`)}
            onLongPress={() => showActions(item)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
            <View style={[styles.trackBar, { backgroundColor: TRACK_COLORS[item.track] }]} />
            <View style={styles.rowText}>
              <Text style={[styles.title, { fontSize: settings.textSize }]}>{item.title}</Text>
              <Text style={styles.subtitle}>
                {item.speaker} · {item.room}
              </Text>
            </View>
            <Pressable onPress={() => toggleFavorite(item.id)} hitSlop={10}>
              <Text style={styles.star}>{favorites.has(item.id) ? '★' : '☆'}</Text>
            </Pressable>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No sessions here yet. Tap ☆ on a session to add it to your agenda.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerButton: {
    color: colors.primary,
    fontSize: 16,
  },
  filters: {
    padding: 12,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  chips: {
    marginTop: 10,
  },
  list: {
    paddingBottom: 40,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.muted,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    marginHorizontal: 12,
    marginBottom: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  rowPressed: {
    opacity: 0.6,
  },
  trackBar: {
    width: 5,
    alignSelf: 'stretch',
  },
  rowText: {
    flex: 1,
    padding: 12,
  },
  title: {
    fontWeight: '600',
    color: colors.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: colors.muted,
  },
  star: {
    fontSize: 24,
    color: colors.star,
    paddingHorizontal: 14,
  },
  empty: {
    textAlign: 'center',
    color: colors.muted,
    padding: 32,
  },
});
