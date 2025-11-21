import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/Colors';
import { Button } from './ui/Button';

const { width } = Dimensions.get('window');

interface PersonCardProps {
    profile: any;
    onLike: () => void;
    onPass: () => void;
}

export const PersonCard = ({ profile, onLike, onPass }: PersonCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: profile.avatar_url || 'https://via.placeholder.com/400' }}
                    style={styles.image}
                />
                <View style={styles.matchBadge}>
                    <Text style={styles.matchText}>{profile.matchScore}% Match</Text>
                </View>
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.name}>{profile.full_name}, {profile.age}</Text>
                    {profile.is_student && <Ionicons name="school" size={20} color={Colors.primary} />}
                </View>

                <Text style={styles.location}>{profile.city}</Text>

                <View style={styles.reasons}>
                    {profile.matchReasons?.map((reason: string, index: number) => (
                        <View key={index} style={styles.reasonTag}>
                            <Text style={styles.reasonText}>{reason}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.bio} numberOfLines={2}>{profile.bio}</Text>

                <View style={styles.actions}>
                    <Button
                        title="Pass"
                        variant="outline"
                        onPress={onPass}
                        style={styles.actionButton}
                    />
                    <Button
                        title="Like"
                        onPress={onLike}
                        style={styles.actionButton}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 20,
        overflow: 'hidden',
    },
    imageContainer: {
        height: 300,
        width: '100%',
        backgroundColor: '#eee',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    matchBadge: {
        position: 'absolute',
        top: 16,
        right: 16,
        backgroundColor: Colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    matchText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    content: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    location: {
        fontSize: 16,
        color: '#666',
        marginBottom: 12,
    },
    reasons: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 12,
    },
    reasonTag: {
        backgroundColor: '#F0F0FF',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    reasonText: {
        color: Colors.primary,
        fontSize: 12,
    },
    bio: {
        fontSize: 14,
        color: '#444',
        marginBottom: 16,
    },
    actions: {
        flexDirection: 'row',
        gap: 16,
    },
    actionButton: {
        flex: 1,
    },
});
