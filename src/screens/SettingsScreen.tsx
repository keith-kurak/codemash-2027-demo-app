import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

import { Card, Chip, colors, Row } from '@/components/core';
import { REMINDER_MINUTES } from '@/data/sessions';
import { TEXT_SIZE, useAgenda } from '@/state/agenda';

const pad = (n: number) => String(n).padStart(2, '0');

export default function SettingsScreen() {
  const { settings, updateSettings } = useAgenda();
  // React Native core has no date or time picker, so people type them in
  const [digestText, setDigestText] = useState(
    `${pad(settings.digestTime.getHours())}:${pad(settings.digestTime.getMinutes())}`,
  );
  const [arrivalText, setArrivalText] = useState(
    `${settings.arrival.getFullYear()}-${pad(settings.arrival.getMonth() + 1)}-${pad(settings.arrival.getDate())}`,
  );

  const saveDigest = () => {
    const match = digestText.match(/^(\d{1,2}):(\d{2})$/);
    if (match) {
      const next = new Date(settings.digestTime);
      next.setHours(Number(match[1]), Number(match[2]));
      updateSettings({ digestTime: next });
    }
  };

  const saveArrival = () => {
    const match = arrivalText.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) {
      updateSettings({
        arrival: new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
      });
    }
  };

  const changeTextSize = (delta: number) =>
    updateSettings({
      textSize: Math.min(TEXT_SIZE.max, Math.max(TEXT_SIZE.min, settings.textSize + delta)),
    });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic">
      <Card title="Reminders">
        <Row label="Session reminders">
          <Switch
            value={settings.reminders}
            onValueChange={(reminders) => updateSettings({ reminders })}
          />
        </Row>
        <Text style={[styles.label, !settings.reminders && styles.disabled]}>
          Remind me before a session
        </Text>
        <View style={[styles.chips, !settings.reminders && styles.disabled]}>
          {REMINDER_MINUTES.map((minutes) => (
            <Chip
              key={minutes}
              label={`${minutes} min`}
              selected={settings.reminderMinutes === minutes}
              onPress={() => settings.reminders && updateSettings({ reminderMinutes: minutes })}
            />
          ))}
        </View>
        <Row label="Daily digest (HH:MM)">
          <TextInput
            value={digestText}
            onChangeText={setDigestText}
            onBlur={saveDigest}
            keyboardType="numbers-and-punctuation"
            style={styles.input}
          />
        </Row>
      </Card>

      <Card title="Display">
        <Row label="Text size">
          <View style={styles.stepper}>
            <Pressable onPress={() => changeTextSize(-1)} style={styles.stepperButton}>
              <Text style={styles.stepperText}>−</Text>
            </Pressable>
            <Text style={styles.stepperValue}>{settings.textSize}</Text>
            <Pressable onPress={() => changeTextSize(1)} style={styles.stepperButton}>
              <Text style={styles.stepperText}>+</Text>
            </Pressable>
          </View>
        </Row>
        <Row label="Show favorites only">
          <Switch
            value={settings.favoritesOnly}
            onValueChange={(favoritesOnly) => updateSettings({ favoritesOnly })}
          />
        </Row>
      </Card>

      <Card title="Travel">
        <Row label="Arrival (YYYY-MM-DD)">
          <TextInput
            value={arrivalText}
            onChangeText={setArrivalText}
            onBlur={saveArrival}
            keyboardType="numbers-and-punctuation"
            style={styles.input}
          />
        </Row>
      </Card>

      <Text style={styles.footer}>Agenda demo app · React Native core components</Text>
    </ScrollView>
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
  label: {
    fontSize: 16,
    color: colors.text,
    marginTop: 8,
  },
  disabled: {
    opacity: 0.4,
  },
  chips: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    minWidth: 110,
    fontSize: 16,
    textAlign: 'right',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepperButton: {
    width: 36,
    height: 32,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperText: {
    fontSize: 20,
    color: colors.primary,
  },
  stepperValue: {
    width: 40,
    textAlign: 'center',
    fontSize: 16,
  },
  footer: {
    textAlign: 'center',
    color: colors.muted,
    marginTop: 24,
  },
});
