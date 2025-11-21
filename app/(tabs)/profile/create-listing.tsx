import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { Button } from '../../../components/ui/Button';
import { ImageUpload } from '../../../components/ui/ImageUpload';
import { Input } from '../../../components/ui/Input';
import Colors from '../../../constants/Colors';
import { useAuth } from '../../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';

export default function CreateListingScreen() {
    const router = useRouter();
    const { user } = useAuth();
    const [rent, setRent] = useState('');
    const [neighbourhood, setNeighbourhood] = useState('');
    const [description, setDescription] = useState('');
    const [spots, setSpots] = useState('1');
    const [photos, setPhotos] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchListing();
    }, [user]);

    const fetchListing = async () => {
        if (!user) return;
        const { data, error } = await supabase
            .from('listings')
            .select('*')
            .eq('owner_id', user.id)
            .single();

        if (data) {
            setRent(data.rent.toString());
            setNeighbourhood(data.neighbourhood);
            setDescription(data.description || '');
            setSpots(data.spots_available.toString());
            setPhotos(data.photos || []);
        }
    };

    const handleImageUpload = (url: string) => {
        setPhotos([url]);
    };

    const handleSave = async () => {
        if (!rent || !neighbourhood) {
            Alert.alert('Error', 'Please fill in required fields');
            return;
        }

        setLoading(true);
        try {
            const listingData = {
                owner_id: user?.id,
                city: 'Bucharest',
                neighbourhood,
                rent: parseInt(rent),
                currency: 'EUR',
                spots_available: parseInt(spots),
                description,
                photos,
            };

            const { data: existing } = await supabase
                .from('listings')
                .select('id')
                .eq('owner_id', user?.id)
                .single();

            let error;
            if (existing) {
                const { error: updateError } = await supabase
                    .from('listings')
                    .update(listingData)
                    .eq('id', existing.id);
                error = updateError;
            } else {
                const { error: insertError } = await supabase
                    .from('listings')
                    .insert(listingData);
                error = insertError;
            }

            if (error) throw error;

            Alert.alert('Success', 'Listing saved!');
            router.back();
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>My Listing</Text>

            <ImageUpload
                onUpload={handleImageUpload}
                initialImage={photos[0]}
                bucketName="listing_images"
                folderPath={`${user?.id}/`}
            />

            <Input
                label="Neighbourhood"
                value={neighbourhood}
                onChangeText={setNeighbourhood}
                placeholder="e.g. Grozavesti"
            />

            <Input
                label="Monthly Rent (EUR)"
                value={rent}
                onChangeText={setRent}
                keyboardType="numeric"
                placeholder="e.g. 300"
            />

            <Input
                label="Available Spots"
                value={spots}
                onChangeText={setSpots}
                keyboardType="numeric"
            />

            <Input
                label="Description"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
                style={{ minHeight: 100, textAlignVertical: 'top' }}
                placeholder="Describe the place and roommates..."
            />

            <Button
                title="Save Listing"
                onPress={handleSave}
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
    button: {
        marginTop: 24,
    },
});
