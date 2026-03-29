import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const register = createAsyncThunk(
  "user/register",
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("/api/user/register", userData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Registration failed",
      );
    }
  },
);

// Login

export const login = createAsyncThunk(
  "user/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const config = {
        Headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.post(
        "/api/user/login",
        { email, password },
        config,
      );
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Login faild");
    }
  },
);

// get UserProfile

export const loadUser = createAsyncThunk(
  "user/loaduser",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/user/profile");
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "could not load User ",
      );
    }
  },
);

// Logout USer

export const logoutuser = createAsyncThunk(
  "user/logout",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/api/user/logout", {
        withCredentials: true,
      });
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "could not logout User ",
      );
    }
  },
);

// Update Profile
export const UpdatetUserProfile = createAsyncThunk(
  "user/updateProfile",
  async (userData, { rejectWithValue }) => {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const { data } = await axios.put(
        "/api/user/profile/update",
        userData,
        config,
      );

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Could not update profile",
      );
    }
  },
);

// Update password

export const UpdatetUserPassword = createAsyncThunk(
  "user/updatePassword",
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await axios.put("/api/user/password/update", userData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Could not update password",
      );
    }
  },
);
// Forgot Password

export const forgotPassword = createAsyncThunk(
  "user/forgotPassword",
  async ({email}, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("/api/user/password/forgot", email, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || {message:"Could not Forgot password"},
      );
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    loading: false,
    error: null,
    success: false,
    isAuthenticated: false,
    message: null,
  },
  reducers: {
    removeErrors: (state) => {
      state.error = null;
    },
    removeSuccess: (state) => {
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(register.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.success = action.payload.success),
          (state.user = action.payload?.user || null),
          (state.isAuthenticated = Boolean(action.payload?.user)));
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Registarton Faild. Pleae Try again Later";
        state.user = null;
      });

    // Login Cases
    builder
      .addCase(login.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(login.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.success = action.payload.success),
          (state.user = action.payload?.user || null),
          (state.isAuthenticated = Boolean(action.payload?.user)));
        console.log(state.user);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Login Faild. Pleae Try again Later";
        state.user = null;
      });

    // Loading  Cases

    builder
      .addCase(loadUser.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.user = action.payload?.user || null),
          (state.isAuthenticated = Boolean(action.payload?.user)));
      })
      .addCase(loadUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          "Loading User Faild. Pleae Try again Later";
        state.user = null;
        state.isAuthenticated = false;
      });

    // Logout  Cases

    builder
      .addCase(logoutuser.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(logoutuser.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.user = action.payload?.user || null),
          (state.isAuthenticated = false));
      })
      .addCase(logoutuser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || "Logout User Faild. Pleae Try again Later";
      });

    // Updaet UserProfile  Cases

    builder
      .addCase(UpdatetUserProfile.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(UpdatetUserProfile.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.user = action.payload?.user || null),
          (state.success = action.payload?.success),
          (state.message = action.payload?.message));
      })
      .addCase(UpdatetUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message ||
          "Profile  User Faild to Update. Pleae Try again Later";
      });

    // Updaet User Password  Cases

    builder
      .addCase(UpdatetUserPassword.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(UpdatetUserPassword.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.success = action.payload?.success));
      })
      .addCase(UpdatetUserPassword.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Password Failed to Update. Please Try again Later";
      });

    // Forgot User Password  Cases

    builder
      .addCase(forgotPassword.pending, (state) => {
        ((state.loading = true), (state.error = null));
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        ((state.loading = false),
          (state.error = null),
          (state.success = action.payload?.success));
          state.message=action.payload?.message
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Email Send Faild";
      });
  },
});

export const { removeErrors, removeSuccess } = userSlice.actions;
export default userSlice.reducer;
