export interface IProducts {
    id: number,
    name: string,
    sku?: string
    description: string,
    price: number,
    disc_price: number,
    translationKey: string,
    images: Images[],
    quantity: number,
    type: string,
}

export interface Images {
    id: number,
    url: string,
}


export interface ProductsResponse {
    totalSize: number
    items: IProducts[]
}

export interface Item {
    id: number
    sku: string
    name: string
    description: any
    price: number
}

export interface SeasonsResponse {
    user_completed_seasons: number[]
    last_synced_at: any
    current_season: number
    seasons: Seasons
}
export interface Daily {
    season_stage: number
    battle_count: number
    win_count: number
    win_pct: number
}

export interface Seasons {
    "1": Valiant
    "2": Gladiators
    "3": Warheroes
    "4": FlamesofWar
    "5": N5
    "6": N6
}

export interface Valiant {
    name: string
    start_date: string
    end_date: string
    monthly_goals_date: string
    battles_count: any
    win_streak_count: any
    ast_dmg_1000_count: any
    win_count: any
    login_streak_count: any
    final: any
}

export interface Gladiators {
    name: string
    start_date: string
    end_date: string
    monthly_goals_date: string
    battles_count: any
    win_streak_count: any
    ast_dmg_1000_count: any
    win_count: any
    login_streak_count: any
    final: any
}

export interface Warheroes {
    name: string
    start_date: string
    end_date: string
    monthly_goals_date: string
    battles_count: any
    win_streak_count: any
    ast_dmg_1000_count: any
    win_count: any
    login_streak_count: any
    final: any
}

export interface FlamesofWar {
    name: string
    start_date: string
    end_date: string
    monthly_goals_date: string
    battles_count: any
    win_streak_count: any
    ast_dmg_1000_count: any
    win_count: any
    login_streak_count: any
    final: any
}

export interface N5 {
    name: string
    start_date: string
    end_date: string
    monthly_goals_date: string
    battles_count: string
    win_count: any
    ast_dmg_1000_count: any
    win_streak_count: any
    login_streak_count: any
}

export interface N6 {
    name: string
    start_date: string
    end_date: string
    monthly_goals_date: string
    battles_count: string
    win_count: any
    ast_dmg_1000_count: any
    win_streak_count: any
    login_streak_count: any
}

export interface Seasonal {
    "1": Season
    "2": Season
    "3": Season
}


export interface Season {
    season_level: string
    battle_count_in_season: string
    win_count_in_season: string
    win_rate_in_season: number
    ww2_battles: string
    ww2_wins: string
    ww2_favorite_tier: string
    ww2_light_tanks: string
    ww2_medium_tanks: string
    ww2_heavy_tanks: string
    ww2_tank_destroyers: string
    ww2_artillery: string
    cold_war_battles: string
    cold_war_wins: string
    cold_war_favorite_era: string
    cold_war_light_tanks: string
    cold_war_medium_tanks: string
    cold_war_heavy_tanks: string
    cold_war_tank_destroyers: string
}
