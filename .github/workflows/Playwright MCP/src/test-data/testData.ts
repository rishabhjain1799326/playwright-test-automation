/**
 * Test Data Sets for Data-Driven Testing
 * Contains all test cases and scenarios
 */

export interface TestUserData {
  name: string;
  email: string;
  phone: string;
  gender: 'male' | 'female';
  expectedResult?: string;
  description?: string;
}

export const TEST_DATA: TestUserData[] = [
  {
    name: 'Rishabh Jain',
    email: 'rishabh@gmail.com',
    phone: '9999999999',
    gender: 'male',
    description: 'Valid user with correct data',
  },
  {
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '1234567890',
    gender: 'male',
    description: 'Second valid user',
  },
  {
    name: 'Jane Smith',
    email: 'jane.smith@test.com',
    phone: '5555555555',
    gender: 'female',
    description: 'Female user with valid data',
  },
  {
    name: 'Alice Johnson',
    email: 'alice@company.com',
    phone: '8888888888',
    gender: 'female',
    description: 'Another female user',
  },
  {
    name: 'Bob Wilson',
    email: 'bob.wilson@domain.org',
    phone: '7777777777',
    gender: 'male',
    description: 'User with org email domain',
  },
  {
    name: 'Test User',
    email: 'test@automation.com',
    phone: '9876543210',
    gender: 'male',
    description: 'Test automation user',
  },
];

export const EDGE_CASE_DATA: TestUserData[] = [
  {
    name: 'User@123',
    email: 'special.chars@test.com',
    phone: '9999999999',
    gender: 'male',
    description: 'Name with special characters',
  },
  {
    name: 'User With Long Name That Goes Beyond Normal',
    email: 'long@email.com',
    phone: '1234567890',
    gender: 'female',
    description: 'User with very long name',
  },
  {
    name: 'User',
    email: 'u@u.co',
    phone: '1111111111',
    gender: 'male',
    description: 'Minimal data',
  },
];

export const NEGATIVE_TEST_DATA: TestUserData[] = [
  {
    name: '',
    email: 'test@test.com',
    phone: '9999999999',
    gender: 'male',
    description: 'Empty name',
  },
  {
    name: 'Test User',
    email: 'invalid-email',
    phone: '1234567890',
    gender: 'female',
    description: 'Invalid email format',
  },
  {
    name: 'Test User',
    email: 'test@test.com',
    phone: 'abc',
    gender: 'male',
    description: 'Invalid phone format',
  },
];
