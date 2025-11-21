import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ListingCard } from '../../../components/ListingCard';
import { PersonCard } from '../../../components/PersonCard';
import Colors from '../../../constants/Colors';
import { useAuth } from '../../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';
import { MatchingService } from '../../../services/MatchingService';

export default function DiscoverScreen() {
    const { user, profile } = useAuth();
    const [mode, setMode] = useState<'people' | 'places'>('people');
    const [candidates, setCandidates] = useState<any[]>([]);
    const [listings, setListings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadData();
    }, [user, profile, mode]);

    const loadData = async () => {
        if (!user || !profile) return;
        setLoading(true);
        if (mode === 'people') {
            const data = await MatchingService.getCandidates(profile);
            setCandidates(data);
        } else {
            const data = await MatchingService.getListings(profile);
            setListings(data);
        }
        setLoading(false);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const handleLike = (id: string) => {
        // Implement like logic
        console.log('Liked', id);
        setCandidates(prev => prev.filter(c => c.id !== id));
    };

    const handlePass = (id: string) => {
        // Implement pass logic
        console.log('Passed', id);
        setCandidates(prev => prev.filter(c => c.id !== id));
    };

    const handleApply = async (listingId: string) => {
        if (!user) return;

        try {
            const { error } = await supabase
                .from('applications')
                .insert({
                    listing_id: listingId,
                    applicant_id: user.id,
                    status: 'pending'
                });

            if (error) {
                if (error.code === '23505') { // Unique violation
                    Alert.alert('Already Applied', 'You have already applied to this listing.');
                } else {
                    throw error;
                }
            } else {
                Alert.alert('Success', 'Application sent! The owner will be notified.');
            }
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.toggleContainer}>
                    <TouchableOpacity
                        style={[styles.toggleBtn, mode === 'people' && styles.toggleBtnActive]}
                        onPress={() => setMode('people')}
                    >
                        <Text style={[styles.toggleText, mode === 'people' && styles.toggleTextActive]}>People</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.toggleBtn, mode === 'places' && styles.toggleBtnActive]}
                        onPress={() => setMode('places')}
                    >
                        <Text style={[styles.toggleText, mode === 'places' && styles.toggleTextActive]}>Places</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                {mode === 'people' ? (
                    candidates.length > 0 ? (
                        candidates.map((person) => (
                            <PersonCard
                                key={person.id}
                                profile={person}
                                onPass={() => handlePass(person.id)}
                                onLike={() => handleLike(person.id)}
                            />
                        ))
                    ) : (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyText}>No new people found.</Text>
                            <Text style={styles.emptySubtext}>Try adjusting your filters or check back later.</Text>
                        </View>
                    )
                ) : (
                    listings.length > 0 ? (
                        listings.map((listing) => (
                            <ListingCard
                                key={listing.id}
                                listing={listing}
                                onApply={() => handleApply(listing.id)}
                            />
                        ))
                    ) : (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyText}>No places found.</Text>
                            <Text style={styles.emptySubtext}>Check back later for new listings.</Text>
                        </View>
                    )
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        paddingTop: 60,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#e9ecef',
        borderRadius: 25,
        padding: 4,
    },
    toggleBtn: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 21,
    },
    toggleBtnActive: {
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    toggleText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#868e96',
    },
    toggleTextActive: {
        color: Colors.primary,
    },
    content: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 60,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#495057',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#868e96',
    },
});
