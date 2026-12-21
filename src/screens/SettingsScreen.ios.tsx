import { Host } from '@expo/ui';
import {
  DatePicker,
  Form,
  Image,
  Label,
  Picker,
  Section,
  Slider,
  Text,
  Toggle,
} from '@expo/ui/swift-ui';
import { disabled, pickerStyle, tag } from '@expo/ui/swift-ui/modifiers';
import { router, Stack } from 'expo-router';

import { REMINDER_MINUTES } from '@/data/sessions';
import { TEXT_SIZE, useAgenda } from '@/state/agenda';

const CONFERENCE_WEEK = {
  start: new Date(2027, 0, 10),
  end: new Date(2027, 0, 16),
};

export default function SettingsScreen() {
  const { settings, updateSettings } = useAgenda();

  return (
    <>
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button icon="checkmark" onPress={() => router.back()} />
      </Stack.Toolbar>
      <Host style={{ flex: 1 }}>
        <Form>
          <Section
            title="Reminders"
            footer={<Text>We remind you before each session in your agenda.</Text>}>
            <Toggle
              label="Session reminders"
              systemImage="bell.badge"
              isOn={settings.reminders}
              onIsOnChange={(reminders) => updateSettings({ reminders })}
            />
            <Picker
              label="Remind me"
              systemImage="clock"
              selection={settings.reminderMinutes}
              onSelectionChange={(reminderMinutes: number) => updateSettings({ reminderMinutes })}
              modifiers={[pickerStyle('menu'), disabled(!settings.reminders)]}>
              {REMINDER_MINUTES.map((minutes) => (
                <Text key={minutes} modifiers={[tag(minutes)]}>
                  {`${minutes} minutes before`}
                </Text>
              ))}
            </Picker>
            <DatePicker
              selection={settings.digestTime}
              displayedComponents={['hourAndMinute']}
              onDateChange={(digestTime) => updateSettings({ digestTime })}>
              <Label title="Daily digest" systemImage="sun.horizon" />
            </DatePicker>
          </Section>

          <Section title="Display">
            <Slider
              value={settings.textSize}
              min={TEXT_SIZE.min}
              max={TEXT_SIZE.max}
              step={1}
              minimumValueLabel={<Image systemName="textformat.size.smaller" />}
              maximumValueLabel={<Image systemName="textformat.size.larger" />}
              onValueChange={(textSize) => updateSettings({ textSize })}
            />
            <Toggle
              label="Show favorites only"
              systemImage="star"
              isOn={settings.favoritesOnly}
              onIsOnChange={(favoritesOnly) => updateSettings({ favoritesOnly })}
            />
          </Section>

          <Section title="Travel">
            <DatePicker
              selection={settings.arrival}
              range={CONFERENCE_WEEK}
              displayedComponents={['date']}
              onDateChange={(arrival) => updateSettings({ arrival })}>
              <Label title="Arrival" systemImage="airplane" />
            </DatePicker>
          </Section>
        </Form>
      </Host>
    </>
  );
}
