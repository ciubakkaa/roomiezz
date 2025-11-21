import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';

export default function ChatsLayout() {
    const { t } = useTranslation();
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: t('tabs.chats') }} />
            <Stack.Screen name="[id]" options={{ title: t('chat.room_title') }} />
        </Stack>
    );
}
