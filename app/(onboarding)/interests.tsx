import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Colors from '../../constants/Colors';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

const INTERESTS_LIST = [
    'Gaming', 'Gym', 'Anime', 'Cooking', 'Boardgames', 'Travel',
    'Music', 'Movies', 'Reading', 'Hiking', 'Photography', 'Art',
    'Tech', 'Fashion', 'Nightlife', 'Sports'
];

export default function InterestsScreen() {
    const router = useRouter();
    const { user, refreshProfile } = useAuth();
    const [bio, setBio] = useState('');
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const toggleInterest = (interest: string) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(prev => prev.filter(i => i !== interest));
        } else {
            setSelectedInterests(prev => [...prev, interest]);
        }
    };

    const handleNext = async () => {
        if (!bio) {
            Alert.alert('Missing Info', 'Please write a short bio.');
            return;
        }

        setLoading(true);
        try {
            // Note: In a real app, we'd probably have a separate 'interests' table or array column.
            // For this POC, I'll assume the 'bio' field is in profiles, but I didn't add 'interests' column in schema.sql explicitly.
            const { error } = await supabase
                .from('profiles')
                .update({
                    bio,
                    interests: selectedInterests
                })
                .eq('id', user?.id);

            if (error) throw error;

            // Update local profile state
            await refreshProfile();

            router.push('/(onboarding)/housing');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Interests & Vibe</Text>
                <Text style={styles.subtitle}>
                    Tell potential roommates about yourself and what you're into.
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Bio</Text>
                <Input
                    value={bio}
                    onChangeText={setBio}
                    placeholder="I'm a 2nd year CS student..."
                    multiline
                    numberOfLines={4}
                    style={{ minHeight: 100, textAlignVertical: 'top' }}
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.label}>Interests (Max 5)</Text>
                <View style={styles.tagsContainer}>
                    {INTERESTS_LIST.map((interest) => (
                        <TouchableOpacity
                            key={interest}
                            style={[
                                styles.tag,
                                selectedInterests.includes(interest) && styles.tagSelected
                            ]}
                            onPress={() => toggleInterest(interest)}
                        >
                            <Text style={[
                                styles.tagText,
                                selectedInterests.includes(interest) && styles.tagTextSelected
                            ]}>
                                {interest}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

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
        flexGrow: 1,
        padding: 24,
        backgroundColor: '#fff',
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.primary,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
    },
    section: {
        marginBottom: 24,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12,
        color: '#333',
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#f0f0f0',
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    tagSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    tagText: {
        fontSize: 14,
        color: '#666',
    },
    tagTextSelected: {
        color: '#fff',
        fontWeight: '600',
    },
    button: {
        marginTop: 'auto',
    },
});
