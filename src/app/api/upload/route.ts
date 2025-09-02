import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
    }

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Invalid file type. Only images are allowed.' },
        { status: 400 }
      );
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: 'File size too large. Maximum 5MB allowed.' },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured() || !supabase) {
      return NextResponse.json(
        { success: false, error: 'Supabase not configured. Please check environment variables.' },
        { status: 500 }
      );
    }
    try {

      const timestamp = Date.now();
      const fileExtension = file.name.split('.').pop();
      const filename = `school_${timestamp}.${fileExtension}`;


      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);


      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('project')
        .upload(filename, buffer, {
          contentType: file.type,
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) {
        console.error('Supabase upload error:', uploadError);
        throw uploadError;
      }


      const { data: urlData } = supabase.storage
        .from('project')
        .getPublicUrl(filename);

      const imageUrl = urlData.publicUrl;

      return NextResponse.json({
        success: true,
        data: { imageUrl, filename },
        message: 'File uploaded successfully to Supabase storage'
      });
    } catch (supabaseError) {
      console.warn('Supabase upload failed, using local storage:', supabaseError);
      

      const { writeFile, mkdir } = await import('fs/promises');
      const { join } = await import('path');
      const { existsSync } = await import('fs');

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);


      const uploadDir = join(process.cwd(), 'public', 'schoolImages');
      if (!existsSync(uploadDir)) {
        await mkdir(uploadDir, { recursive: true });
      }


      const timestamp = Date.now();
      const fileExtension = file.name.split('.').pop();
      const filename = `school_${timestamp}.${fileExtension}`;
      const path = join(uploadDir, filename);

      await writeFile(path, buffer);

      const imageUrl = `/schoolImages/${filename}`;

      return NextResponse.json({
        success: true,
        data: { imageUrl, filename },
        message: 'File uploaded successfully to local storage (Supabase bucket policies need configuration)'
      });
    }
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to upload file' },
      { status: 500 }
    );
  }
}
