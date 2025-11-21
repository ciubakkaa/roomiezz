import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../../constants/Colors';
import { useAuth } from '../../../contexts/AuthContext';
import { supabase } from '../../../lib/supabase';

type Match = {
    id: string;
    user1_id: string;
    user2_id: string;
    status: string;
    created_at: string;
    other_user: {
        full_name: string;
        avatar_url: string | null;
    };
};

export default function ChatsScreen() {
    const { user } = useAuth();
    const router = useRouter();
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchMatches();
    }, [user]);

    const fetchMatches = async () => {
        if (!user) return;

        // Fetch matches where current user is either user1 or user2
        const { data, error } = await supabase
            .from('matches')
            .select(`
        *,
        user1:profiles!user1_id(full_name, avatar_url),
        user2:profiles!user2_id(full_name, avatar_url)
      `)
            .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
            .eq('status', 'matched')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching matches:', error);
        } else {
            // Transform data to easily access "other user" details
            const formattedMatches = data.map((match: any) => {
                const isUser1 = match.user1_id === user.id;
                return {
                    ...match,
                    other_user: isUser1 ? match.user2 : match.user1,
                };
            });
            setMatches(formattedMatches);
        }
        setLoading(false);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchMatches();
        setRefreshing(false);
    };

    const renderItem = ({ item }: { item: Match }) => (
        <TouchableOpacity
            style={styles.chatItem}
            onPress={() => router.push(`/chats/${item.id}`)}
        >
            <Image
                source={{ uri: item.other_user.avatar_url || 'https://via.placeholder.com/50' }}
                style={styles.avatar}
            />
            <View style={styles.chatInfo}>
                <Text style={styles.name}>{item.other_user.full_name}</Text>
                <Text style={styles.lastMessage} numberOfLines={1}>
                    Start chatting...
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Chats</Text>
            <FlatList
                data={matches}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No matches yet.</Text>
                        <Text style={styles.emptySubtext}>Go to Discover to find roommates!</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 60,
    },
    header: {
        fontSize: 32,
        fontWeight: 'bold',
        paddingHorizontal: 24,
        marginBottom: 16,
        color: Colors.primary,
    },
    list: {
        paddingHorizontal: 24,
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#eee',
    },
    chatInfo: {
        marginLeft: 16,
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 4,
    },
    lastMessage: {
        fontSize: 14,
        color: '#888',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 16,
        color: '#888',
    },
});
