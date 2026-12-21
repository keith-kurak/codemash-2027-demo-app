import { Host } from '@expo/ui';
import {
  Button,
  Form,
  HStack,
  Image,
  Label,
  LabeledContent,
  Picker,
  Section,
  Spacer,
  Text,
  TextField,
  Toggle,
  useNativeState,
  VStack,
} from '@expo/ui/swift-ui';
import {
  buttonStyle,
  contentTransition,
  controlSize,
  disabled,
  font,
  foregroundStyle,
  frame,
  lineLimit,
  listRowBackground,
  listRowInsets,
  pickerStyle,
  scrollDismissesKeyboard,
  tag,
} from '@expo/ui/swift-ui/modifiers';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import {
  dayLabel,
  formatTime,
  getSession,
  HIGHLIGHTS,
  TRACK_COLORS,
  type Highlight,
} from '@/data/sessions';
import { TRACK_SYMBOLS } from '@/data/track-symbols';
import { EMPTY_FEEDBACK, useAgenda } from '@/state/agenda';

const secondary = foregroundStyle({ type: 'hierarchical', style: 'secondary' });

export default function SessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = getSession(id);
  const { favorites, toggleFavorite, feedback, saveFeedback } = useAgenda();
  const [draft, setDraft] = useState(feedback[id] ?? EMPTY_FEEDBACK);
  const comment = useNativeState(draft.comment);

  if (!session) {
    return null;
  }

  const isFavorite = favorites.has(session.id);

  const submit = () => {
    saveFeedback(session.id, { ...draft, submitted: true });
    setDraft({ ...draft, submitted: true });
  };

  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          icon={isFavorite ? 'star.fill' : 'star'}
          onPress={() => toggleFavorite(session.id)}
        />
      </Stack.Toolbar>

      <Host style={{ flex: 1 }}>
        <Form modifiers={[scrollDismissesKeyboard('interactively')]}>
          <Section>
            <VStack alignment="leading" spacing={6}>
              <Label
                title={session.track}
                systemImage={TRACK_SYMBOLS[session.track]}
                modifiers={[
                  font({ textStyle: 'subheadline', weight: 'semibold' }),
                  foregroundStyle(TRACK_COLORS[session.track]),
                ]}
              />
              <Text modifiers={[font({ textStyle: 'title2', weight: 'bold' })]}>
                {session.title}
              </Text>
              <Text modifiers={[secondary]}>{session.speaker}</Text>
            </VStack>
          </Section>

          <Section title="Details">
            <LabeledContent label="When">
              <Text>{`${dayLabel(session.day)} ${formatTime(session.start)}`}</Text>
            </LabeledContent>
            <LabeledContent label="Length">
              <Text>{`${session.minutes} min`}</Text>
            </LabeledContent>
            <LabeledContent label="Room">
              <Text>{session.room}</Text>
            </LabeledContent>
            <LabeledContent label="Level">
              <Text>{session.level}</Text>
            </LabeledContent>
          </Section>

          <Section title="About">
            <Text>{session.abstract}</Text>
          </Section>

          <Section
            title="Rate this session"
            footer={
              draft.submitted ? (
                <Label
                  title="Thanks! Your feedback was sent to the speaker."
                  systemImage="checkmark.circle.fill"
                  modifiers={[foregroundStyle('green')]}
                />
              ) : undefined
            }>
            <HStack spacing={10}>
              <Spacer />
              {[1, 2, 3, 4, 5].map((value) => (
                <Image
                  key={value}
                  systemName={value <= draft.rating ? 'star.fill' : 'star'}
                  color="#FFCC00"
                  size={30}
                  onPress={() => setDraft({ ...draft, rating: value })}
                  modifiers={[contentTransition('symbolEffect')]}
                />
              ))}
              <Spacer />
            </HStack>
            <Toggle
              label="Would recommend"
              systemImage="hand.thumbsup"
              isOn={draft.recommend}
              onIsOnChange={(recommend) => setDraft({ ...draft, recommend })}
            />
            <Picker
              label="Best part"
              systemImage="sparkles"
              selection={draft.highlight}
              onSelectionChange={(highlight: Highlight) => setDraft({ ...draft, highlight })}
              modifiers={[pickerStyle('menu')]}>
              {HIGHLIGHTS.map((highlight) => (
                <Text key={highlight} modifiers={[tag(highlight)]}>
                  {highlight}
                </Text>
              ))}
            </Picker>
            <TextField
              text={comment}
              placeholder="Comments for the speaker"
              axis="vertical"
              onTextChange={(text) => setDraft((current) => ({ ...current, comment: text }))}
              modifiers={[lineLimit({ min: 3, max: 6 })]}
            />
          </Section>

          <Section>
            <Button
              onPress={submit}
              modifiers={[
                buttonStyle('borderedProminent'),
                controlSize('large'),
                disabled(draft.rating === 0),
                listRowBackground('clear'),
                listRowInsets({ top: 0, leading: 0, bottom: 0, trailing: 0 }),
              ]}>
              <Text modifiers={[frame({ maxWidth: Infinity })]}>
                {draft.submitted ? 'Update Feedback' : 'Submit Feedback'}
              </Text>
            </Button>
          </Section>
        </Form>
      </Host>
    </>
  );
}
