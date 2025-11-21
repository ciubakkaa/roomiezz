import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import Colors from '../../constants/Colors';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export default function BasicInfoScreen() {
    const router = useRouter();
    const { user, refreshProfile } = useAuth();
    const [fullName, setFullName] = useState('');
    const [age, setAge] = useState('');
    const [isStudent, setIsStudent] = useState(false);
    const [university, setUniversity] = useState('');
    const [faculty, setFaculty] = useState('');
    const [city, setCity] = useState('');
    const [loading, setLoading] = useState(false);

    const handleNext = async () => {
        if (!fullName || !age || !city) {
            Alert.alert('Missing Info', 'Please fill in all required fields.');
            return;
        }

        if (isStudent && (!university || !faculty)) {
            Alert.alert('Missing Info', 'Please fill in university details.');
            return;
        }

        setLoading(true);
        try {
            const updates = {
                id: user?.id,
                full_name: fullName,
                age: parseInt(age),
                is_student: isStudent,
                university: isStudent ? university : null,
                faculty: isStudent ? faculty : null,
                city,
                updated_at: new Date(),
            };

            const { error } = await supabase.from('profiles').upsert(updates);

            if (error) throw error;

            await refreshProfile();
            router.push('/(onboarding)/lifestyle');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Let's get to know you</Text>

            <Input
                label="Full Name"
                value={fullName}
                onChangeText={setFullName}
                placeholder="e.g. Alex Popescu"
            />

            <Input
                label="Age"
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
                placeholder="e.g. 22"
            />

            <Input
                label="City"
                value={city}
                onChangeText={setCity}
                placeholder="e.g. Bucharest"
            />

            <View style={styles.switchContainer}>
                <Text style={styles.switchLabel}>Are you a student?</Text>
                <Switch
                    value={isStudent}
                    onValueChange={setIsStudent}
                    trackColor={{ false: '#767577', true: Colors.primary }}
                />
            </View>

            {isStudent && (
                <>
                    <Input
                        label="University"
                        value={university}
                        onChangeText={setUniversity}
                        placeholder="e.g. University of Bucharest"
                    />
                    <Input
                        label="Faculty"
                        value={faculty}
                        onChangeText={setFaculty}
                        placeholder="e.g. Mathematics"
                    />
                </>
            )}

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
        marginBottom: 24,
        color: Colors.primary,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        paddingVertical: 8,
    },
    switchLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    button: {
        marginTop: 24,
    },
});
