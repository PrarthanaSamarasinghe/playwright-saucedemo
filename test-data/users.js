// All test users in one place
export const users = {
  standard: {
    username: process.env.TEST_USERNAME,   // from .env (or CI secrets)
    password: process.env.TEST_PASSWORD,   // from .env (or CI secrets)
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  wrongPassword: {
    username: 'standard_user',
    password: 'wrong_password',
  },
};

// Bad logins: each row = one negative test
export const invalidLogins = [
  {
    name: 'wrong password',
    username: users.wrongPassword.username,
    password: users.wrongPassword.password,
    error: 'Username and password do not match',
  },
  {
    name: 'empty username',
    username: '',
    password: users.standard.password,
    error: 'Username is required',
  },
  {
    name: 'empty password',
    username: users.standard.username,
    password: '',
    error: 'Password is required',
  },
  {
    name: 'locked out user',
    username: users.locked.username,
    password: users.locked.password,
    error: 'Sorry, this user has been locked out',
  },
];

export const customer = {
  firstName: 'John',
  lastName: 'Smith',
  postalCode: '12345',
};