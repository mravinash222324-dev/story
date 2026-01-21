import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://brxbbxymvvlqpiiukauv.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyeGJieHltdnZscXBpaXVrYXV2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg3MzU3MzcsImV4cCI6MjA4NDMxMTczN30.f2q8JchMUZOEMoCMoKUpkC8nxT1wr4scNC8F1akDCn4'

console.log("Testing connection to:", supabaseUrl);

const supabase = createClient(supabaseUrl, supabaseKey)

async function test() {
  try {
    const { data, error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
    if (error) {
        console.error("Supabase Error:", error.message);
        console.error("Details:", error);
    } else {
        console.log("Connection Successful! Profiles table check executed.");
    }
  } catch (err) {
    console.error("Network/Client Error:", err);
  }
}

test();
