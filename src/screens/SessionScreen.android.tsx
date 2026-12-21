import { Host } from '@expo/ui';
import {
  AssistChip,
  Button,
  Column,
  ElevatedCard,
  HorizontalDivider,
  Icon,
  IconButton,
  LazyColumn,
  ListItem,
  OutlinedTextField,
  Row,
  SegmentedButton,
  SingleChoiceSegmentedButtonRow,
  Switch,
  Text,
  useMaterialColors,
  useNativeState,
} from '@expo/ui/jetpack-compose';
import { fillMaxWidth, padding, paddingAll } from '@expo/ui/jetpack-compose/modifiers';
import BarChartIcon from '@expo/material-symbols/bar_chart.xml';
import CheckCircleIcon from '@expo/material-symbols/check_circle.xml';
import EventIcon from '@expo/material-symbols/event.xml';
import MeetingRoomIcon from '@expo/material-symbols/meeting_room.xml';
import StarIcon from '@expo/material-symbols/star.xml';
import TimerIcon from '@expo/material-symbols/timer.xml';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import StarFillIcon from '@/assets/icons/star_fill.xml';
import { TRACK_ICONS } from '@/components/track-icons';
import { dayLabel, formatTime, getSession, HIGHLIGHTS } from '@/data/sessions';
import { EMPTY_FEEDBACK, useAgenda } from '@/state/agenda';

export default function SessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = getSession(id);
  const { favorites, toggleFavorite, feedback, saveFeedback } = useAgenda();
  const colors = useMaterialColors();
  const [draft, setDraft] = useState(feedback[id] ?? EMPTY_FEEDBACK);
  const comment = useNativeState(draft.comment);

  if (!session) {
    return null;
  }

  const isFavorite = favorites.has(session.id);

  const details = [
    {
      icon: EventIcon,
      label: 'When',
      value: `${dayLabel(session.day)} ${formatTime(session.start)}`,
    },
    { icon: TimerIcon, label: 'Length', value: `${session.minutes} min` },
    { icon: MeetingRoomIcon, label: 'Room', value: session.room },
    { icon: BarChartIcon, label: 'Level', value: session.level },
  ];

  const submit = () => {
    saveFeedback(session.id, { ...draft, submitted: true });
    setDraft({ ...draft, submitted: true });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: '',
          headerStyle: { backgroundColor: colors.surface },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.surface },
        }}
      />
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          icon={isFavorite ? StarFillIcon : StarIcon}
          onPress={() => toggleFavorite(session.id)}
        />
      </Stack.Toolbar>

      <Host style={{ flex: 1 }}>
        <LazyColumn verticalArrangement={{ spacedBy: 16 }} contentPadding={{ bottom: 48 }}>
          <Column verticalArrangement={{ spacedBy: 8 }} modifiers={[padding(16, 8, 16, 0)]}>
            <AssistChip>
              <AssistChip.LeadingIcon>
                <Icon source={TRACK_ICONS[session.track]} size={18} />
              </AssistChip.LeadingIcon>
              <AssistChip.Label>
                <Text>{session.track}</Text>
              </AssistChip.Label>
            </AssistChip>
            <Text style={{ typography: 'headlineSmall' }}>{session.title}</Text>
            <Text style={{ typography: 'bodyLarge' }} color={colors.onSurfaceVariant}>
              {session.speaker}
            </Text>
          </Column>

          <ElevatedCard modifiers={[padding(16, 0, 16, 0)]}>
            {details.map((detail) => (
              <ListItem key={detail.label} colors={{ containerColor: 'transparent' }}>
                <ListItem.LeadingContent>
                  <Icon source={detail.icon} size={24} />
                </ListItem.LeadingContent>
                <ListItem.HeadlineContent>
                  <Text>{detail.label}</Text>
                </ListItem.HeadlineContent>
                <ListItem.TrailingContent>
                  <Text style={{ typography: 'bodyLarge' }}>{detail.value}</Text>
                </ListItem.TrailingContent>
              </ListItem>
            ))}
          </ElevatedCard>

          <Text style={{ typography: 'bodyLarge' }} modifiers={[padding(16, 0, 16, 0)]}>
            {session.abstract}
          </Text>

          <ElevatedCard modifiers={[padding(16, 0, 16, 0)]}>
            <Column verticalArrangement={{ spacedBy: 12 }} modifiers={[paddingAll(16)]}>
              <Text style={{ typography: 'titleMedium' }}>Rate this session</Text>
              <Row horizontalArrangement="center" modifiers={[fillMaxWidth()]}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <IconButton key={value} onClick={() => setDraft({ ...draft, rating: value })}>
                    <Icon
                      source={value <= draft.rating ? StarFillIcon : StarIcon}
                      tint={value <= draft.rating ? '#F5B301' : colors.onSurfaceVariant}
                      size={32}
                    />
                  </IconButton>
                ))}
              </Row>
              <HorizontalDivider />
              <Row verticalAlignment="center" modifiers={[fillMaxWidth()]}>
                <Text style={{ typography: 'bodyLarge' }} modifiers={[fillMaxWidth(0.8)]}>
                  Would recommend
                </Text>
                <Switch
                  value={draft.recommend}
                  onCheckedChange={(recommend) => setDraft({ ...draft, recommend })}
                />
              </Row>
              <Text style={{ typography: 'labelLarge' }} color={colors.onSurfaceVariant}>
                Best part
              </Text>
              <SingleChoiceSegmentedButtonRow modifiers={[fillMaxWidth()]}>
                {HIGHLIGHTS.map((highlight) => (
                  <SegmentedButton
                    key={highlight}
                    selected={draft.highlight === highlight}
                    onClick={() => setDraft({ ...draft, highlight })}>
                    <SegmentedButton.Label>
                      <Text>{highlight}</Text>
                    </SegmentedButton.Label>
                  </SegmentedButton>
                ))}
              </SingleChoiceSegmentedButtonRow>
              <OutlinedTextField
                value={comment}
                minLines={3}
                onValueChange={(text) => setDraft((current) => ({ ...current, comment: text }))}
                modifiers={[fillMaxWidth()]}>
                <OutlinedTextField.Label>
                  <Text>Comments for the speaker</Text>
                </OutlinedTextField.Label>
              </OutlinedTextField>
              <Button enabled={draft.rating > 0} onClick={submit} modifiers={[fillMaxWidth()]}>
                <Text>{draft.submitted ? 'Update Feedback' : 'Submit Feedback'}</Text>
              </Button>
              {draft.submitted ? (
                <Row horizontalArrangement={{ spacedBy: 8 }} verticalAlignment="center">
                  <Icon source={CheckCircleIcon} size={20} tint={colors.primary} />
                  <Text style={{ typography: 'bodyMedium' }} color={colors.primary}>
                    Thanks! Your feedback was sent to the speaker.
                  </Text>
                </Row>
              ) : null}
            </Column>
          </ElevatedCard>
        </LazyColumn>
      </Host>
    </>
  );
}
