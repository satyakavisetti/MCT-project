const mockUsers = [
  {
    id: 'student-001',
    name: 'Aditi Sharma',
    email: 'student@example.com',
    password: 'password123',
    role: 'student',
    profileCompletion: 88,
    college: 'Global Institute of Technology',
    field: 'Computer Science',
  },
];

function createToken() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const authService = {
  login(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find((entry) => entry.email === email && entry.password === password);
        if (!user) {
          return reject(new Error('Email or password is incorrect.'));
        }
        resolve({ token: createToken(), user: { ...user, password: undefined } });
      }, 500);
    });
  },
  signup(name, email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mockUsers.some((entry) => entry.email === email)) {
          return reject(new Error('Email already registered.'));
        }
        const newUser = {
          id: `student-${Date.now()}`,
          name,
          email,
          password,
          role: 'student',
          profileCompletion: 55,
          college: 'New Horizon University',
          field: 'Information Technology',
        };
        mockUsers.push(newUser);
        resolve({ token: createToken(), user: { ...newUser, password: undefined } });
      }, 500);
    });
  },
};
