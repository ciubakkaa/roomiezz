import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Colors from '../../constants/Colors';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export default function HousingScreen() {
    const router = useRouter();
    const { user, refreshProfile } = useAuth();
    const [housingStatus, setHousingStatus] = useState<'with_place' | 'without_place' | null>(null);
    const [budgetMin, setBudgetMin] = useState('');
    const [budgetMax, setBudgetMax] = useState('');
    const [loading, setLoading] = useState(false);

    const handleFinish = async () => {
        if (!housingStatus) {
            Alert.alert('Missing Info', 'Please select your housing status.');
            return;
        }

        if (!budgetMin || !budgetMax) {
            Alert.alert('Missing Info', 'Please enter your budget range.');
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.from('profiles').update({
                housing_status: housingStatus,
                budget_min: parseInt(budgetMin),
                budget_max: parseInt(budgetMax),
                currency: 'EUR', // Hardcoded for POC
            }).eq('id', user?.id);

            if (error) throw error;

            await refreshProfile();
            // Router redirect handled by _layout listener, but we can force push to be safe or wait for context update
            // The context update might take a split second.
            router.replace('/(tabs)/discover');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Housing & Budget</Text>

            <Text style={styles.label}>Current Status</Text>
            <View style={styles.statusContainer}>
                <TouchableOpacity
                    style={[
                        styles.statusButton,
                        housingStatus === 'with_place' && styles.statusSelected
                    ]}
                    onPress={() => setHousingStatus('with_place')}
                >
                    <Text style={[
                        styles.statusText,
                        housingStatus === 'with_place' && styles.statusTextSelected
                    ]}>I have a place</Text>
                    <Text style={styles.statusSubtext}>Looking for roommates</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[
                        styles.statusButton,
                        housingStatus === 'without_place' && styles.statusSelected
                    ]}
                    onPress={() => setHousingStatus('without_place')}
                >
                    <Text style={[
                        styles.statusText,
                        housingStatus === 'without_place' && styles.statusTextSelected
                    ]}>I need a place</Text>
                    <Text style={styles.statusSubtext}>Looking for a room or team-up</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.label}>Monthly Budget (EUR)</Text>
            <View style={styles.budgetRow}>
                <View style={{ flex: 1 }}>
                    <Input
                        placeholder="Min"
                        value={budgetMin}
                        onChangeText={setBudgetMin}
                        keyboardType="numeric"
                    />
                </View>
                <Text style={styles.dash}>-</Text>
                <View style={{ flex: 1 }}>
                    <Input
                        placeholder="Max"
                        value={budgetMax}
                        onChangeText={setBudgetMax}
                        keyboardType="numeric"
                    />
                </View>
            </View>

            <Button
                title="Finish Setup"
                onPress={handleFinish}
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
        marginBottom: 24,
        color: Colors.primary,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 12,
        marginTop: 12,
    },
    statusContainer: {
        gap: 12,
        marginBottom: 24,
    },
    statusButton: {
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#f9f9f9',
    },
    statusSelected: {
        borderColor: Colors.primary,
        backgroundColor: '#F0F0FF',
    },
    statusText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    statusTextSelected: {
        color: Colors.primary,
    },
    statusSubtext: {
        color: '#666',
    },
    budgetRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    dash: {
        fontSize: 24,
        color: '#666',
        marginBottom: 16,
    },
    button: {
        marginTop: 40,
    },
});
