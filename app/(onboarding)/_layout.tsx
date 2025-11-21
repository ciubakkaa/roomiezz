import { Stack } from 'expo-router';

export default function OnboardingLayout() {
    return (
        <Stack screenOptions={{
            headerShown: true,
            headerBackTitle: 'Back',
            title: 'Setup Profile'
        }}>
            <Stack.Screen name="index" options={{ title: 'Basic Info' }} />
            <Stack.Screen name="lifestyle" options={{ title: 'Lifestyle' }} />
            <Stack.Screen name="interests" options={{ title: 'Interests & Bio' }} />
            <Stack.Screen name="housing" options={{ title: 'Housing & Budget' }} />
        </Stack>
    );
}
