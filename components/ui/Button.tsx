import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import Colors from '../../constants/Colors';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'outline';
}

export const Button = ({ title, loading, variant = 'primary', style, ...props }: ButtonProps) => {
    const getBackgroundColor = () => {
        if (variant === 'outline') return 'transparent';
        if (variant === 'secondary') return Colors.secondary;
        return Colors.primary;
    };

    const getTextColor = () => {
        if (variant === 'outline') return Colors.primary;
        return '#fff';
    };

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: getBackgroundColor(), borderColor: Colors.primary, borderWidth: variant === 'outline' ? 1 : 0 },
                style,
            ]}
            disabled={loading}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    text: {
        fontSize: 16,
        fontWeight: '600',
    },
});
