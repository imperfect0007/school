interface School {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  contact: number;
  image?: string | null;
  email_id: string;
  created_at?: string;
  updated_at?: string;
}

export const mockSchools: School[] = [];

const dynamicSchools: School[] = [];

export const getMockSchoolsWithImages = (): School[] => {
  return [...mockSchools, ...dynamicSchools];
};

export const addMockSchool = (school: Omit<School, 'id' | 'created_at' | 'updated_at'>): School => {
  const newSchool: School = {
    ...school,
    id: Date.now(),
    image: school.image || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  dynamicSchools.push(newSchool);
  return newSchool;
};
