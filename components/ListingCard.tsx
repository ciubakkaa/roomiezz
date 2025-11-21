import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Button } from './ui/Button';

interface ListingCardProps {
    listing: any;
    onApply: () => void;
}

export const ListingCard = ({ listing, onApply }: ListingCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: listing.photos?.[0] || 'https://via.placeholder.com/400x300' }}
                    style={styles.image}
                />
                <View style={styles.priceBadge}>
                    <Text style={styles.priceText}>{listing.rent} {listing.currency}</Text>
                </View>
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{listing.neighbourhood || listing.city}</Text>
                    <View style={styles.spots}>
                        <Ionicons name="people" size={16} color="#666" />
                        <Text style={styles.spotsText}>{listing.spots_available} spot(s)</Text>
                    </View>
                </View>

                <Text style={styles.description} numberOfLines={2}>{listing.description}</Text>

                <View style={styles.amenities}>
                    {listing.amenities?.slice(0, 3).map((amenity: string, index: number) => (
                        <View key={index} style={styles.amenityTag}>
                            <Text style={styles.amenityText}>{amenity}</Text>
                        </View>
                    ))}
                </View>

                <Button
                    title="View & Apply"
                    onPress={onApply}
                    style={styles.button}
                />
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
        height: 200,
        width: '100%',
        backgroundColor: '#eee',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    priceBadge: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        backgroundColor: 'rgba(0,0,0,0.8)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    priceText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    content: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    spots: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    spotsText: {
        color: '#666',
    },
    description: {
        fontSize: 14,
        color: '#444',
        marginBottom: 12,
    },
    amenities: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    amenityTag: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    amenityText: {
        color: '#666',
        fontSize: 12,
    },
    button: {
        marginTop: 8,
    },
});
