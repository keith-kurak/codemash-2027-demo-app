import { Host } from '@expo/ui';
import {
  Box,
  Column,
  FilterChip,
  Icon,
  IconButton,
  LazyColumn,
  ListItem,
  Row,
  SegmentedButton,
  SingleChoiceSegmentedButtonRow,
  Text,
  useMaterialColors,
} from '@expo/ui/jetpack-compose';
import {
  background,
  clickable,
  clip,
  fillMaxWidth,
  horizontalScroll,
  padding,
  paddingAll,
  Shapes,
  size,
} from '@expo/ui/jetpack-compose/modifiers';
import FilterIcon from '@expo/material-symbols/filter_list.xml';
import SettingsIcon from '@expo/material-symbols/settings.xml';
import StarIcon from '@expo/material-symbols/star.xml';
import { router, Stack } from 'expo-router';
import { useState } from 'react';

import StarFillIcon from '@/assets/icons/star_fill.xml';
import { TRACK_ICONS } from '@/components/track-icons';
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
  const colors = useMaterialColors();
  const [day, setDay] = useState<Day>('thu');
  const [track, setTrack] = useState<Track | null>(null);

  const sessions = SESSIONS.filter(
    (session) =>
      session.day === day &&
      (track === null || session.track === track) &&
      (!settings.favoritesOnly || favorites.has(session.id)),
  );

  const renderRow = (session: Session) => {
    const isFavorite = favorites.has(session.id);
    return (
      <ListItem
        key={session.id}
        modifiers={[clickable(() => router.push(`/session/${session.id}`))]}>
        <ListItem.LeadingContent>
          <Box
            contentAlignment="center"
            modifiers={[
              size(44, 44),
              clip(Shapes.Material.Cookie9Sided),
              background(TRACK_COLORS[session.track]),
            ]}>
            <Icon source={TRACK_ICONS[session.track]} tint="#FFFFFF" size={22} />
          </Box>
        </ListItem.LeadingContent>
        <ListItem.HeadlineContent>
          <Text style={{ fontSize: settings.textSize, fontWeight: '600' }}>{session.title}</Text>
        </ListItem.HeadlineContent>
        <ListItem.SupportingContent>
          <Text>{`${session.speaker} · ${session.room}`}</Text>
        </ListItem.SupportingContent>
        <ListItem.TrailingContent>
          <IconButton onClick={() => toggleFavorite(session.id)}>
            <Icon
              source={isFavorite ? StarFillIcon : StarIcon}
              tint={isFavorite ? '#F5B301' : colors.onSurfaceVariant}
              size={24}
            />
          </IconButton>
        </ListItem.TrailingContent>
      </ListItem>
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerStyle: { backgroundColor: colors.surface },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.surface },
        }}
      />
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Menu icon={FilterIcon}>
          <Stack.Toolbar.MenuAction isOn={track === null} onPress={() => setTrack(null)}>
            All Tracks
          </Stack.Toolbar.MenuAction>
          {TRACKS.map((t) => (
            <Stack.Toolbar.MenuAction
              key={t}
              isOn={track === t}
              onPress={() => setTrack(track === t ? null : t)}>
              {t}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>
        <Stack.Toolbar.Button icon={SettingsIcon} onPress={() => router.push('/settings')} />
      </Stack.Toolbar>

      <Host style={{ flex: 1 }}>
        <LazyColumn contentPadding={{ bottom: 32 }}>
          <SingleChoiceSegmentedButtonRow modifiers={[fillMaxWidth(), padding(16, 8, 16, 4)]}>
            {DAYS.map((d) => (
              <SegmentedButton key={d.key} selected={day === d.key} onClick={() => setDay(d.key)}>
                <SegmentedButton.Label>
                  <Text>{d.label}</Text>
                </SegmentedButton.Label>
              </SegmentedButton>
            ))}
          </SingleChoiceSegmentedButtonRow>

          <Row
            horizontalArrangement={{ spacedBy: 8 }}
            modifiers={[horizontalScroll(), padding(16, 4, 16, 4)]}>
            <FilterChip selected={track === null} onClick={() => setTrack(null)}>
              <FilterChip.Label>
                <Text>All</Text>
              </FilterChip.Label>
            </FilterChip>
            {TRACKS.map((t) => (
              <FilterChip
                key={t}
                selected={track === t}
                onClick={() => setTrack(track === t ? null : t)}>
                <FilterChip.LeadingIcon>
                  <Icon source={TRACK_ICONS[t]} size={18} />
                </FilterChip.LeadingIcon>
                <FilterChip.Label>
                  <Text>{t}</Text>
                </FilterChip.Label>
              </FilterChip>
            ))}
          </Row>

          {sessions.length === 0 ? (
            <Column horizontalAlignment="center" modifiers={[fillMaxWidth(), paddingAll(48)]}>
              <Icon source={StarIcon} size={48} tint={colors.onSurfaceVariant} />
              <Text style={{ typography: 'titleMedium' }} modifiers={[paddingAll(8)]}>
                No favorites yet
              </Text>
              <Text style={{ typography: 'bodyMedium' }} color={colors.onSurfaceVariant}>
                Tap the star on a session to add it to your agenda.
              </Text>
            </Column>
          ) : (
            groupByStart(sessions).flatMap((group) => [
              <Text
                key={`header-${group.start}`}
                style={{ typography: 'titleSmall' }}
                color={colors.primary}
                modifiers={[padding(16, 16, 16, 4)]}>
                {formatTime(group.start)}
              </Text>,
              ...group.data.map(renderRow),
            ])
          )}
        </LazyColumn>
      </Host>
    </>
  );
}
