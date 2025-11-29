import { loginWithToken } from './authSlice';

// Very light unit-style test of the thunk shape; relies on global fetch mock (e.g., jest-fetch-mock).

describe('loginWithToken thunk', () => {
  it('dispatches fulfilled when backend returns user', async () => {
    const fakeUser = { id: '1', name: 'Test User', email: 'test@example.com' };
    (global as any).fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => fakeUser,
    });

    const dispatch = jest.fn();
    const getState = jest.fn();

    // @ts-expect-error partial thunk args for test
    await loginWithToken({ token: 'abc', method: 'google' })(dispatch, getState, undefined);

    const fulfilled = dispatch.mock.calls.find((c) => c[0].type.endsWith('/fulfilled'));
    expect(fulfilled).toBeTruthy();
  });
});
