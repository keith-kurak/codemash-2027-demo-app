import { Host } from '@expo/ui';
import {
  Column,
  DatePickerDialog,
  Icon,
  LazyColumn,
  ListItem,
  SegmentedButton,
  SingleChoiceSegmentedButtonRow,
  Slider,
  Switch,
  Text,
  TimePickerDialog,
  useMaterialColors,
} from '@expo/ui/jetpack-compose';
import { clickable, fillMaxWidth, padding } from '@expo/ui/jetpack-compose/modifiers';
import EventIcon from '@expo/material-symbols/event.xml';
import FlightIcon from '@expo/material-symbols/flight.xml';
import FormatSizeIcon from '@expo/material-symbols/format_size.xml';
import NotificationsIcon from '@expo/material-symbols/notifications.xml';
import ScheduleIcon from '@expo/material-symbols/schedule.xml';
import StarIcon from '@expo/material-symbols/star.xml';
import { Stack } from 'expo-router';
import { useState } from 'react';

import { REMINDER_MINUTES } from '@/data/sessions';
import { TEXT_SIZE, useAgenda } from '@/state/agenda';

const CONFERENCE_WEEK = {
  start: new Date(2027, 0, 10),
  end: new Date(2027, 0, 16),
};

export default function SettingsScreen() {
  const { settings, updateSettings } = useAgenda();
  const colors = useMaterialColors();
  const [dialog, setDialog] = useState<'digest' | 'arrival' | null>(null);

  const header = (title: string) => (
    <Text
      key={title}
      style={{ typography: 'titleSmall' }}
      color={colors.primary}
      modifiers={[padding(16, 20, 16, 4)]}>
      {title}
    </Text>
  );

  return (
    <>
      <Stack.Screen options={{ contentStyle: { backgroundColor: colors.surface } }} />
      <Host style={{ flex: 1 }}>
        <LazyColumn contentPadding={{ bottom: 32 }}>
          {header('Reminders')}
          <ListItem>
            <ListItem.LeadingContent>
              <Icon source={NotificationsIcon} size={24} />
            </ListItem.LeadingContent>
            <ListItem.HeadlineContent>
              <Text>Session reminders</Text>
            </ListItem.HeadlineContent>
            <ListItem.SupportingContent>
              <Text>Before each session in your agenda</Text>
            </ListItem.SupportingContent>
            <ListItem.TrailingContent>
              <Switch
                value={settings.reminders}
                onCheckedChange={(reminders) => updateSettings({ reminders })}
              />
            </ListItem.TrailingContent>
          </ListItem>
          <Column modifiers={[padding(16, 0, 16, 8)]}>
            <SingleChoiceSegmentedButtonRow modifiers={[fillMaxWidth()]}>
              {REMINDER_MINUTES.map((minutes) => (
                <SegmentedButton
                  key={minutes}
                  enabled={settings.reminders}
                  selected={settings.reminderMinutes === minutes}
                  onClick={() => updateSettings({ reminderMinutes: minutes })}>
                  <SegmentedButton.Label>
                    <Text>{`${minutes} min`}</Text>
                  </SegmentedButton.Label>
                </SegmentedButton>
              ))}
            </SingleChoiceSegmentedButtonRow>
          </Column>
          <ListItem modifiers={[clickable(() => setDialog('digest'))]}>
            <ListItem.LeadingContent>
              <Icon source={ScheduleIcon} size={24} />
            </ListItem.LeadingContent>
            <ListItem.HeadlineContent>
              <Text>Daily digest</Text>
            </ListItem.HeadlineContent>
            <ListItem.SupportingContent>
              <Text>
                {settings.digestTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
              </Text>
            </ListItem.SupportingContent>
          </ListItem>

          {header('Display')}
          <ListItem>
            <ListItem.LeadingContent>
              <Icon source={FormatSizeIcon} size={24} />
            </ListItem.LeadingContent>
            <ListItem.HeadlineContent>
              <Text>Text size</Text>
            </ListItem.HeadlineContent>
            <ListItem.SupportingContent>
              <Slider
                value={settings.textSize}
                min={TEXT_SIZE.min}
                max={TEXT_SIZE.max}
                steps={TEXT_SIZE.max - TEXT_SIZE.min - 1}
                onValueChange={(textSize) => updateSettings({ textSize: Math.round(textSize) })}
              />
            </ListItem.SupportingContent>
          </ListItem>
          <ListItem>
            <ListItem.LeadingContent>
              <Icon source={StarIcon} size={24} />
            </ListItem.LeadingContent>
            <ListItem.HeadlineContent>
              <Text>Show favorites only</Text>
            </ListItem.HeadlineContent>
            <ListItem.TrailingContent>
              <Switch
                value={settings.favoritesOnly}
                onCheckedChange={(favoritesOnly) => updateSettings({ favoritesOnly })}
              />
            </ListItem.TrailingContent>
          </ListItem>

          {header('Travel')}
          <ListItem modifiers={[clickable(() => setDialog('arrival'))]}>
            <ListItem.LeadingContent>
              <Icon source={FlightIcon} size={24} />
            </ListItem.LeadingContent>
            <ListItem.HeadlineContent>
              <Text>Arrival</Text>
            </ListItem.HeadlineContent>
            <ListItem.SupportingContent>
              <Text>
                {settings.arrival.toLocaleDateString([], {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </ListItem.SupportingContent>
            <ListItem.TrailingContent>
              <Icon source={EventIcon} size={24} />
            </ListItem.TrailingContent>
          </ListItem>
        </LazyColumn>

        {dialog === 'digest' ? (
          <TimePickerDialog
            initialDate={settings.digestTime.toISOString()}
            onDateSelected={(digestTime) => {
              updateSettings({ digestTime });
              setDialog(null);
            }}
            onDismissRequest={() => setDialog(null)}
          />
        ) : null}
        {dialog === 'arrival' ? (
          <DatePickerDialog
            initialDate={settings.arrival.toISOString()}
            selectableDates={CONFERENCE_WEEK}
            onDateSelected={(arrival) => {
              updateSettings({ arrival });
              setDialog(null);
            }}
            onDismissRequest={() => setDialog(null)}
          />
        ) : null}
      </Host>
    </>
  );
}
