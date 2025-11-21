import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../constants/Colors';

interface Option {
    label: string;
    value: string;
}

interface LifestyleItemProps {
    label: string;
    options: Option[];
    value: string;
    onValueChange: (val: string) => void;
    importance: string; // 'dealbreaker' | 'important' | 'nice_to_have' | 'none'
    onImportanceChange: (val: string) => void;
}

export const LifestyleItem = ({ label, options, value, onValueChange, importance, onImportanceChange }: LifestyleItemProps) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <View style={styles.optionsRow}>
                {options.map((opt) => (
                    <TouchableOpacity
                        key={opt.value}
                        style={[
                            styles.optionButton,
                            value === opt.value && styles.optionSelected
                        ]}
                        onPress={() => onValueChange(opt.value)}
                    >
                        <Text style={[
                            styles.optionText,
                            value === opt.value && styles.optionTextSelected
                        ]}>{opt.label}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.subLabel}>Importance:</Text>
            <View style={styles.importanceRow}>
                {['nice_to_have', 'important', 'dealbreaker'].map((level) => (
                    <TouchableOpacity
                        key={level}
                        style={[
                            styles.importanceButton,
                            importance === level && getImportanceStyle(level)
                        ]}
                        onPress={() => onImportanceChange(level)}
                    >
                        <Text style={[
                            styles.importanceText,
                            importance === level && styles.importanceTextSelected
                        ]}>
                            {level.replace(/_/g, ' ')}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
        padding: 16,
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    subLabel: {
        fontSize: 14,
        color: '#666',
        marginTop: 12,
        marginBottom: 8,
    },
    optionsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    optionButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    optionSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    optionText: {
        color: '#333',
    },
    optionTextSelected: {
        color: '#fff',
        fontWeight: '600',
    },
    importanceRow: {
        flexDirection: 'row',
        gap: 8,
    },
    importanceButton: {
        flex: 1,
        paddingVertical: 6,
        alignItems: 'center',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    importanceText: {
        fontSize: 12,
        textTransform: 'capitalize',
        color: '#333',
    },
    importanceTextSelected: {
        color: '#fff',
        fontWeight: '600',
    },
});

const getImportanceStyle = (level: string) => {
    switch (level) {
        case 'dealbreaker': return { backgroundColor: '#FF4B4B', borderColor: '#FF4B4B' };
        case 'important': return { backgroundColor: '#FFB020', borderColor: '#FFB020' };
        case 'nice_to_have': return { backgroundColor: '#4CAF50', borderColor: '#4CAF50' };
        default: return {};
    }
};
