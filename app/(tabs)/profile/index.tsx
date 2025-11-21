import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../../components/ui/Button';
import { ImageUpload } from '../../../components/ui/ImageUpload';
import Colors from '../../../constants/Colors';
import { useAuth } from '../../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';

export default function ProfileScreen() {
    const { user, profile, signOut, refreshProfile } = useAuth();
    const router = useRouter();
    const [refreshing, setRefreshing] = useState(false);
    const [listing, setListing] = useState<any>(null);

    useEffect(() => {
        fetchListing();
    }, [user]);

    const fetchListing = async () => {
        if (!user) return;
        const { data } = await supabase
            .from('listings')
            .select('*')
            .eq('owner_id', user.id)
            .single();
        setListing(data);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await refreshProfile();
        await fetchListing();
        setRefreshing(false);
    };

    const handleAvatarUpload = async (url: string) => {
        if (!user) return;
        const { error } = await supabase
            .from('profiles')
            .update({ avatar_url: url })
            .eq('id', user.id);

        if (error) {
            Alert.alert('Error', 'Failed to update avatar');
        } else {
            refreshProfile();
        }
    };

    if (!profile) return null;

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
            <View style={styles.header}>
                <ImageUpload
                    onUpload={handleAvatarUpload}
                    initialImage={profile.avatar_url}
                    bucketName="avatars"
                    folderPath={`${user?.id}/`}
                />
                <Text style={styles.name}>{profile.full_name}, {profile.age}</Text>
                <Text style={styles.subtitle}>{profile.city}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Housing Status</Text>
                <Text style={styles.text}>
                    {profile.housing_status === 'with_place' ? 'I have a place' : 'I need a place'}
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Bio</Text>
                <Text style={styles.text}>{profile.bio || 'No bio yet.'}</Text>
            </View>

            <View style={styles.actions}>
                {profile.housing_status === 'with_place' && (
                    <Button
                        title={listing ? "Manage Listing" : "Create Listing"}
                        onPress={() => router.push('/(tabs)/profile/create-listing')}
                        style={styles.button}
                    />
                )}

                <Button
                    title="Edit Profile"
                    variant="secondary"
                    onPress={() => { }} // Placeholder
                    style={styles.button}
                />

                <Button
                    title="Sign Out"
                    variant="outline"
                    onPress={signOut}
                    style={styles.button}
                />
            </View>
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
        alignItems: 'center',
        marginBottom: 32,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 16,
        backgroundColor: '#eee',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 8,
        color: Colors.primary,
    },
    text: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
    },
    actions: {
        marginTop: 24,
        gap: 16,
    },
    button: {
        marginBottom: 0,
    },
});
