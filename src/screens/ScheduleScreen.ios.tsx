import { Host } from '@expo/ui';
import {
  Button,
  ContentUnavailableView,
  ContextMenu,
  HStack,
  Image,
  List,
  Picker,
  Section,
  Spacer,
  SwipeActions,
  Text,
  VStack,
} from '@expo/ui/swift-ui';
import {
  background,
  buttonStyle,
  clipShape,
  font,
  foregroundStyle,
  frame,
  listRowBackground,
  listRowInsets,
  pickerStyle,
  tag,
  tint,
} from '@expo/ui/swift-ui/modifiers';
import { router, Stack } from 'expo-router';
import { useState } from 'react';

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
import { TRACK_SYMBOLS } from '@/data/track-symbols';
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

  const renderRow = (session: Session) => {
    const isFavorite = favorites.has(session.id);
    const favoriteLabel = isFavorite ? 'Remove from My Agenda' : 'Add to My Agenda';

    return (
      <SwipeActions key={session.id}>
        <ContextMenu>
          <ContextMenu.Trigger>
            <Button
              modifiers={[buttonStyle('plain')]}
              onPress={() => router.push(`/session/${session.id}`)}>
              <HStack spacing={12}>
                <Image
                  systemName={TRACK_SYMBOLS[session.track]}
                  color="white"
                  size={16}
                  modifiers={[
                    frame({ width: 34, height: 34 }),
                    background(TRACK_COLORS[session.track]),
                    clipShape('roundedRectangle', 8),
                  ]}
                />
                <VStack alignment="leading" spacing={3}>
                  <Text modifiers={[font({ size: settings.textSize, weight: 'semibold' })]}>
                    {session.title}
                  </Text>
                  <Text
                    modifiers={[
                      font({ textStyle: 'subheadline' }),
                      foregroundStyle({ type: 'hierarchical', style: 'secondary' }),
                    ]}>
                    {`${session.speaker} · ${session.room}`}
                  </Text>
                </VStack>
                <Spacer />
                {isFavorite ? <Image systemName="star.fill" color="#FFCC00" size={16} /> : null}
              </HStack>
            </Button>
          </ContextMenu.Trigger>
          <ContextMenu.Items>
            <Button
              label={favoriteLabel}
              systemImage={isFavorite ? 'star.slash' : 'star'}
              onPress={() => toggleFavorite(session.id)}
            />
            <Button
              label="Rate Session"
              systemImage="hand.thumbsup"
              onPress={() => router.push(`/session/${session.id}`)}
            />
          </ContextMenu.Items>
        </ContextMenu>
        <SwipeActions.Actions edge="leading">
          <Button
            label={isFavorite ? 'Remove' : 'Favorite'}
            systemImage={isFavorite ? 'star.slash.fill' : 'star.fill'}
            onPress={() => toggleFavorite(session.id)}
            modifiers={[tint('#FFCC00')]}
          />
        </SwipeActions.Actions>
      </SwipeActions>
    );
  };

  return (
    <>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Menu
          icon={
            track === null
              ? 'line.3.horizontal.decrease.circle'
              : 'line.3.horizontal.decrease.circle.fill'
          }>
          <Stack.Toolbar.MenuAction isOn={track === null} onPress={() => setTrack(null)}>
            All Tracks
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.Menu inline title="Track">
            {TRACKS.map((t) => (
              <Stack.Toolbar.MenuAction
                key={t}
                icon={TRACK_SYMBOLS[t]}
                isOn={track === t}
                onPress={() => setTrack(track === t ? null : t)}>
                {t}
              </Stack.Toolbar.MenuAction>
            ))}
          </Stack.Toolbar.Menu>
        </Stack.Toolbar.Menu>
        <Stack.Toolbar.Button icon="gearshape" onPress={() => router.push('/settings')} />
      </Stack.Toolbar>

      <Host style={{ flex: 1 }}>
        <List>
          <Section>
            <Picker
              selection={day}
              onSelectionChange={setDay}
              modifiers={[
                pickerStyle('segmented'),
                listRowBackground('clear'),
                listRowInsets({ top: 0, leading: 0, bottom: 0, trailing: 0 }),
              ]}>
              {DAYS.map((d) => (
                <Text key={d.key} modifiers={[tag(d.key)]}>
                  {d.label}
                </Text>
              ))}
            </Picker>
          </Section>

          {sessions.length === 0 ? (
            <ContentUnavailableView
              title="No Favorites Yet"
              systemImage="star"
              description="Swipe right on a session to add it to your agenda."
            />
          ) : (
            groupByStart(sessions).map((group) => (
              <Section key={group.start} title={formatTime(group.start)}>
                {group.data.map(renderRow)}
              </Section>
            ))
          )}
        </List>
      </Host>
    </>
  );
}
