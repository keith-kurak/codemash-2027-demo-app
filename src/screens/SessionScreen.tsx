import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Card, colors, PrimaryButton, Row } from '@/components/core';
import {
  dayLabel,
  formatTime,
  getSession,
  HIGHLIGHTS,
  TRACK_COLORS,
  type Highlight,
} from '@/data/sessions';
import { EMPTY_FEEDBACK, useAgenda } from '@/state/agenda';

export default function SessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = getSession(id);
  const { favorites, toggleFavorite, feedback, saveFeedback } = useAgenda();
  const [draft, setDraft] = useState(feedback[id] ?? EMPTY_FEEDBACK);
  const [pickerOpen, setPickerOpen] = useState(false);

  if (!session) {
    return <Text style={styles.missing}>Session not found.</Text>;
  }

  const isFavorite = favorites.has(session.id);

  const submit = () => {
    if (draft.rating === 0) {
      Alert.alert('Add a rating', 'Tap a star to rate this session.');
      return;
    }
    saveFeedback(session.id, { ...draft, submitted: true });
    setDraft({ ...draft, submitted: true });
    Alert.alert('Thanks!', 'Your feedback was sent to the speaker.');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? undefined : 'padding'}
      style={styles.container}>
      <Stack.Screen options={{ title: session.track }} />
      <ScrollView
        contentContainerStyle={styles.content}
        contentInsetAdjustmentBehavior="automatic"
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={[styles.badge, { backgroundColor: TRACK_COLORS[session.track] }]}>
            <Text style={styles.badgeText}>{session.track}</Text>
          </View>
          <Text style={styles.title}>{session.title}</Text>
          <Text style={styles.speaker}>{session.speaker}</Text>
        </View>

        <Card title="Details">
          <Row label="When">
            <Text style={styles.value}>
              {dayLabel(session.day)} {formatTime(session.start)}
            </Text>
          </Row>
          <Row label="Length">
            <Text style={styles.value}>{session.minutes} min</Text>
          </Row>
          <Row label="Room">
            <Text style={styles.value}>{session.room}</Text>
          </Row>
          <Row label="Level">
            <Text style={styles.value}>{session.level}</Text>
          </Row>
        </Card>

        <Card title="About">
          <Text style={styles.abstract}>{session.abstract}</Text>
          <PrimaryButton
            title={isFavorite ? '★ In My Agenda' : '☆ Add to My Agenda'}
            onPress={() => toggleFavorite(session.id)}
          />
        </Card>

        <Card title="Rate this session">
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((value) => (
              <Pressable key={value} onPress={() => setDraft({ ...draft, rating: value })}>
                <Text style={styles.star}>{value <= draft.rating ? '★' : '☆'}</Text>
              </Pressable>
            ))}
          </View>
          <Row label="Would recommend">
            <Switch
              value={draft.recommend}
              onValueChange={(recommend) => setDraft({ ...draft, recommend })}
            />
          </Row>
          <Row label="Best part">
            <Pressable onPress={() => setPickerOpen(true)} style={styles.pickerButton}>
              <Text style={styles.pickerText}>{draft.highlight} ▾</Text>
            </Pressable>
          </Row>
          <TextInput
            value={draft.comment}
            onChangeText={(comment) => setDraft({ ...draft, comment })}
            placeholder="Comments for the speaker"
            multiline
            style={styles.input}
          />
          <PrimaryButton
            title={draft.submitted ? 'Update Feedback' : 'Submit Feedback'}
            onPress={submit}
          />
        </Card>
      </ScrollView>

      <Modal visible={pickerOpen} transparent animationType="fade">
        <Pressable style={styles.backdrop} onPress={() => setPickerOpen(false)}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Best part</Text>
            {HIGHLIGHTS.map((highlight: Highlight) => (
              <Pressable
                key={highlight}
                onPress={() => {
                  setDraft({ ...draft, highlight });
                  setPickerOpen(false);
                }}
                style={styles.option}>
                <Text style={styles.optionText}>
                  {highlight === draft.highlight ? '✓ ' : '   '}
                  {highlight}
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  missing: {
    padding: 24,
  },
  header: {
    padding: 16,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginTop: 10,
  },
  speaker: {
    fontSize: 16,
    color: colors.muted,
    marginTop: 4,
  },
  value: {
    fontSize: 16,
    color: colors.muted,
  },
  abstract: {
    fontSize: 16,
    lineHeight: 22,
    color: colors.text,
  },
  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  star: {
    fontSize: 36,
    color: colors.star,
    paddingHorizontal: 6,
  },
  pickerButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pickerText: {
    fontSize: 16,
    color: colors.text,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    padding: 10,
    minHeight: 80,
    fontSize: 16,
    marginTop: 8,
    textAlignVertical: 'top',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 32,
  },
  sheet: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 16,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  option: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  optionText: {
    fontSize: 16,
    color: colors.text,
  },
});
