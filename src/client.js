import { createClient } from '@supabase/supabase-js'

const URL = 'https://ynbhhyqybzqcinoyqkcm.supabase.co'
const API_KEY = 'sb_publishable_JDdnj76B5_oxOIcGev5lwg_KdxqzDhQ'

export const supabase = createClient(URL, API_KEY)