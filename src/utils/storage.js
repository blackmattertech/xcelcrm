// Storage utility for Supabase storage buckets
// Note: You need to create these buckets in Supabase Storage:
// - company-assets (for company logos)
// - user-assets (for user avatars)

import { supabase } from '../services/supabase'

export const STORAGE_BUCKETS = {
  COMPANY_ASSETS: 'company-assets',
  USER_ASSETS: 'user-assets',
}

// Helper function to upload file to Supabase Storage
export const uploadFile = async (bucket, path, file) => {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false
    })

  if (error) {
    throw error
  }

  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(path)

  return urlData.publicUrl
}
