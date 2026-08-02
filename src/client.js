import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  'https://fkybmqgoyyfemtewbtis.supabase.co'

const supabaseKey =
  'sb_publishable_j1jJf8rbSjAu37u35UxBxw_4xZC2XU-'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)