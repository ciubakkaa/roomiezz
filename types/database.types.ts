export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    updated_at: string | null
                    full_name: string | null
                    avatar_url: string | null
                    age: number | null
                    is_student: boolean | null
                    university: string | null
                    faculty: string | null
                    bio: string | null
                    housing_status: 'with_place' | 'without_place' | null
                    city: string | null
                    search_radius: number | null
                    budget_min: number | null
                    budget_max: number | null
                    currency: string | null
                    interests: string[] | null
                }
                Insert: {
                    id: string
                    updated_at?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    age?: number | null
                    is_student?: boolean | null
                    university?: string | null
                    faculty?: string | null
                    bio?: string | null
                    housing_status?: 'with_place' | 'without_place' | null
                    city?: string | null
                    search_radius?: number | null
                    budget_min?: number | null
                    budget_max?: number | null
                    currency?: string | null
                    interests?: string[] | null
                }
                Update: {
                    id?: string
                    updated_at?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    age?: number | null
                    is_student?: boolean | null
                    university?: string | null
                    faculty?: string | null
                    bio?: string | null
                    housing_status?: 'with_place' | 'without_place' | null
                    city?: string | null
                    search_radius?: number | null
                    budget_min?: number | null
                    budget_max?: number | null
                    currency?: string | null
                    interests?: string[] | null
                }
            }
            lifestyle_preferences: {
                Row: {
                    user_id: string
                    smoking: string | null
                    smoking_preference: string | null
                    pets: string | null
                    pets_preference: string | null
                    noise: string | null
                    guests: string | null
                    cleanliness: string | null
                    party: string | null
                    dealbreakers: string[] | null
                }
                Insert: {
                    user_id: string
                    smoking?: string | null
                    smoking_preference?: string | null
                    pets?: string | null
                    pets_preference?: string | null
                    noise?: string | null
                    guests?: string | null
                    cleanliness?: string | null
                    party?: string | null
                    dealbreakers?: string[] | null
                }
                Update: {
                    user_id?: string
                    smoking?: string | null
                    smoking_preference?: string | null
                    pets?: string | null
                    pets_preference?: string | null
                    noise?: string | null
                    guests?: string | null
                    cleanliness?: string | null
                    party?: string | null
                    dealbreakers?: string[] | null
                }
            }
            listings: {
                Row: {
                    id: string
                    owner_id: string
                    created_at: string
                    city: string
                    neighbourhood: string | null
                    rent: number
                    currency: string | null
                    spots_total: number | null
                    spots_available: number | null
                    description: string | null
                    amenities: string[] | null
                    rules: Json | null
                    photos: string[] | null
                }
                Insert: {
                    id?: string
                    owner_id: string
                    created_at?: string
                    city: string
                    neighbourhood?: string | null
                    rent: number
                    currency?: string | null
                    spots_total?: number | null
                    spots_available?: number | null
                    description?: string | null
                    amenities?: string[] | null
                    rules?: Json | null
                    photos?: string[] | null
                }
                Update: {
                    id?: string
                    owner_id?: string
                    created_at?: string
                    city?: string
                    neighbourhood?: string | null
                    rent?: number
                    currency?: string | null
                    spots_total?: number | null
                    spots_available?: number | null
                    description?: string | null
                    amenities?: string[] | null
                    rules?: Json | null
                    photos?: string[] | null
                }
            }
        }
    }
}
