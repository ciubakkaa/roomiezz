import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { LifestyleItem } from '../../components/LifestyleItem';
import { Button } from '../../components/ui/Button';
import Colors from '../../constants/Colors';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export default function LifestyleScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);

    const [preferences, setPreferences] = useState({
        smoking: { value: 'non_smoker', importance: 'nice_to_have' },
        pets: { value: 'no_pets', importance: 'nice_to_have' },
        noise: { value: 'moderate', importance: 'nice_to_have' },
        guests: { value: 'sometimes', importance: 'nice_to_have' },
        cleanliness: { value: 'medium', importance: 'nice_to_have' },
        party: { value: 'sometimes', importance: 'nice_to_have' },
    });

    const updatePref = (key: string, field: 'value' | 'importance', val: string) => {
        setPreferences(prev => ({
            ...prev,
            [key]: { ...prev[key as keyof typeof prev], [field]: val }
        }));
    };

    const handleNext = async () => {
        setLoading(true);
        try {
            // Construct dealbreakers array
            const dealbreakers = Object.entries(preferences)
                .filter(([_, pref]) => pref.importance === 'dealbreaker')
                .map(([key]) => key);

            const updates = {
                user_id: user?.id,
                smoking: preferences.smoking.value,
                pets: preferences.pets.value,
                noise: preferences.noise.value,
                guests: preferences.guests.value,
                cleanliness: preferences.cleanliness.value,
                party: preferences.party.value,
                dealbreakers,
            };

            const { error } = await supabase.from('lifestyle_preferences').upsert(updates);
            if (error) throw error;

            router.push('/(onboarding)/interests');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Lifestyle & Habits</Text>
            <Text style={styles.subtitle}>Be honest! This helps us find your perfect match.</Text>

            <LifestyleItem
                label="Smoking"
                options={[
                    { label: "I smoke", value: "smoker" },
                    { label: "I don't smoke", value: "non_smoker" }
                ]}
                value={preferences.smoking.value}
                onValueChange={(v) => updatePref('smoking', 'value', v)}
                importance={preferences.smoking.importance}
                onImportanceChange={(v) => updatePref('smoking', 'importance', v)}
            />

            <LifestyleItem
                label="Pets"
                options={[
                    { label: "I have pets", value: "has_pets" },
                    { label: "No pets", value: "no_pets" }
                ]}
                value={preferences.pets.value}
                onValueChange={(v) => updatePref('pets', 'value', v)}
                importance={preferences.pets.importance}
                onImportanceChange={(v) => updatePref('pets', 'importance', v)}
            />

            <LifestyleItem
                label="Noise Tolerance"
                options={[
                    { label: "Quiet", value: "quiet" },
                    { label: "Moderate", value: "moderate" },
                    { label: "Loud OK", value: "loud" }
                ]}
                value={preferences.noise.value}
                onValueChange={(v) => updatePref('noise', 'value', v)}
                importance={preferences.noise.importance}
                onImportanceChange={(v) => updatePref('noise', 'importance', v)}
            />

            <LifestyleItem
                label="Cleanliness"
                options={[
                    { label: "Low", value: "low" },
                    { label: "Medium", value: "medium" },
                    { label: "High", value: "high" }
                ]}
                value={preferences.cleanliness.value}
                onValueChange={(v) => updatePref('cleanliness', 'value', v)}
                importance={preferences.cleanliness.importance}
                onImportanceChange={(v) => updatePref('cleanliness', 'importance', v)}
            />

            <LifestyleItem
                label="Guests"
                options={[
                    { label: "Rarely", value: "rarely" },
                    { label: "Sometimes", value: "sometimes" },
                    { label: "Often", value: "often" }
                ]}
                value={preferences.guests.value}
                onValueChange={(v) => updatePref('guests', 'value', v)}
                importance={preferences.guests.importance}
                onImportanceChange={(v) => updatePref('guests', 'importance', v)}
            />

            <LifestyleItem
                label="Partying"
                options={[
                    { label: "Never", value: "never" },
                    { label: "Sometimes", value: "sometimes" },
                    { label: "Often", value: "often" }
                ]}
                value={preferences.party.value}
                onValueChange={(v) => updatePref('party', 'value', v)}
                importance={preferences.party.importance}
                onImportanceChange={(v) => updatePref('party', 'importance', v)}
            />

            <Button
                title="Next"
                onPress={handleNext}
                loading={loading}
                style={styles.button}
            />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 24,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
        color: Colors.primary,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 24,
    },
    button: {
        marginTop: 24,
        marginBottom: 40,
    },
});
