export const mockSchools: any[] = [];

let dynamicSchools: any[] = [];

export const getMockSchoolsWithImages = () => {
  return [...mockSchools, ...dynamicSchools];
};

export const addMockSchool = (school: any) => {
  const newSchool = {
    ...school,
    id: Date.now(),
    image: school.image || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  dynamicSchools.push(newSchool);
  return newSchool;
};
