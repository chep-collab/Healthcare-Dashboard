import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ifjiltjsjhcuvkpnlduh.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmamlsdGpzamhjdXZrcG5sZHVoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMyMjI1NDYsImV4cCI6MjA3ODc5ODU0Nn0.zrP8AbqJiJUwS72T6Q_ejvzXC9so5vx7TFvMJqgaYVQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
