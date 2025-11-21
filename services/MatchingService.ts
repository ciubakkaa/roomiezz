import { supabase } from '../lib/supabase';
import { Database } from '../types/database.types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type Lifestyle = Database['public']['Tables']['lifestyle_preferences']['Row'];

export const MatchingService = {
    async getCandidates(userProfile: Profile) {
        // 1. Get current user's lifestyle preferences
        const { data: myLifestyle } = await supabase
            .from('lifestyle_preferences')
            .select('*')
            .eq('user_id', userProfile.id)
            .single();

        // 2. Get candidates in the same city (excluding self)
        // We also join lifestyle_preferences to score them
        const { data: candidates, error } = await supabase
            .from('profiles')
            .select('*, lifestyle_preferences(*)')
            .neq('id', userProfile.id)
            .eq('city', userProfile.city);

        if (error || !candidates) {
            console.error('Error fetching candidates:', error);
            return [];
        }

        // 3. Score candidates
        const scoredCandidates = candidates.map((candidate: any) => {
            // Handle the joined data (it might be an array or object)
            const candidateLifestyle = Array.isArray(candidate.lifestyle_preferences)
                ? candidate.lifestyle_preferences[0]
                : candidate.lifestyle_preferences;

            const scoreResult = calculateScore(userProfile, myLifestyle, candidate, candidateLifestyle);

            return {
                ...candidate,
                match_score: scoreResult.matchScore,
                match_reasons: scoreResult.matchReasons,
                is_dealbreaker: scoreResult.isDealbreaker,
            };
        });

        // 4. Filter and Sort
        return scoredCandidates
            .filter((c) => !c.is_dealbreaker)
            .sort((a, b) => b.match_score - a.match_score);
    },

    async getListings(userProfile: Profile) {
        const { data: listings, error } = await supabase
            .from('listings')
            .select('*, owner:profiles(*)')
            .eq('city', userProfile.city)
            .neq('owner_id', userProfile.id); // Don't show my own listings

        if (error) {
            console.error('Error fetching listings:', error);
            return [];
        }

        return listings || [];
    },
};

function calculateScore(
    me: Profile,
    myLife: Lifestyle | null,
    them: Profile,
    theirLife: Lifestyle | null
) {
    // Default score if no lifestyle data
    if (!myLife || !theirLife) {
        return { matchScore: 50, matchReasons: ['New user'], isDealbreaker: false };
    }

    let score = 50; // Base score
    let reasons: string[] = [];
    let isDealbreaker = false;

    // Helper to check compatibility
    const check = (
        myVal: string | null,
        theirVal: string | null,
        importance: string, // my importance
        label: string
    ) => {
        if (!myVal || !theirVal) return;

        const match = myVal === theirVal; // Simple exact match for POC

        if (importance === 'dealbreaker' && !match) {
            isDealbreaker = true;
        } else if (match) {
            if (importance === 'important') score += 15;
            if (importance === 'nice_to_have') score += 5;
            reasons.push(`Similar ${label}`);
        }
    };

    // Check dealbreakers from my side
    const myDealbreakers = myLife.dealbreakers || [];

    // Check dimensions
    check(
        myLife.smoking,
        theirLife.smoking,
        myDealbreakers.includes('smoking') ? 'dealbreaker' : 'nice_to_have',
        'smoking habits'
    );
    check(
        myLife.pets,
        theirLife.pets,
        myDealbreakers.includes('pets') ? 'dealbreaker' : 'nice_to_have',
        'pet preference'
    );
    check(
        myLife.noise,
        theirLife.noise,
        myDealbreakers.includes('noise') ? 'dealbreaker' : 'nice_to_have',
        'noise level'
    );
    check(
        myLife.cleanliness,
        theirLife.cleanliness,
        myDealbreakers.includes('cleanliness') ? 'dealbreaker' : 'nice_to_have',
        'cleanliness'
    );

    // Student bonus
    if (me.is_student && them.is_student) {
        score += 10;
        reasons.push('Both students');
    }

    return {
        matchScore: Math.min(100, score),
        matchReasons: reasons,
        isDealbreaker,
    };
}
