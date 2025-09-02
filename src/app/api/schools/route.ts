import { NextRequest, NextResponse } from 'next/server';
import { supabase, initDatabase, isSupabaseConfigured, SCHOOLS_TABLE } from '@/lib/supabase';
import { getMockSchoolsWithImages, addMockSchool } from '@/lib/mockData';

export async function GET() {
  try {
    if (isSupabaseConfigured() && supabase) {
      await initDatabase();
      
      const { data, error } = await supabase
        .from(SCHOOLS_TABLE)
        .select('*');
      
      if (error) {
        console.warn('Supabase error, using mock data:', error);
        throw error;
      }
      
      return NextResponse.json({ success: true, data: data || [] });
    }
  } catch (error) {
    console.warn('Supabase not available, using mock data:', error);
  }

  try {
    const mockSchools = getMockSchoolsWithImages();
    return NextResponse.json({ 
      success: true, 
      data: mockSchools,
      message: 'Using mock data - Supabase not configured'
    });
  } catch (error) {
    console.error('Error fetching mock schools:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch schools' },
      { status: 500 }
    );
  }
}


export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, address, city, state, contact, image, email_id } = body;
  
  try {
    

    if (!name || !address || !city || !state || !contact || !email_id) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }
    

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email_id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }
    

    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!phoneRegex.test(contact.toString())) {
      return NextResponse.json(
        { success: false, error: 'Invalid phone number format' },
        { status: 400 }
      );
    }


    if (isSupabaseConfigured() && supabase) {
      await initDatabase();
      
      const { data, error } = await supabase
        .from(SCHOOLS_TABLE)
        .insert([
          {
            name,
            address,
            city,
            state,
            contact: parseInt(contact),
            image: image || null,
            email_id
          }
        ])
        .select()
        .single();
      
      if (error) {
        console.warn('Supabase error, simulating school creation:', error);
        throw error;
      }
      
      return NextResponse.json({ 
        success: true, 
        data: data,
        message: 'School added successfully' 
      });
    }
  } catch (error) {
    console.warn('Supabase not available, simulating school creation:', error);
  }


  const newSchool = addMockSchool({
    name: body.name,
    address: body.address,
    city: body.city,
    state: body.state,
    contact: parseInt(body.contact),
    image: body.image || null,
    email_id: body.email_id
  });

  return NextResponse.json({ 
    success: true, 
    data: newSchool,
    message: 'School added successfully (mock mode - Supabase not configured)' 
  });
}
